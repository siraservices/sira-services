/**
 * @jest-environment node
 */
import { POST } from "@/app/api/newsletter/subscribe/route";

const req = (body: unknown) =>
  new Request("http://localhost/api/newsletter/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

describe("POST /api/newsletter/subscribe", () => {
  const fetchMock = jest.fn();
  const realFetch = global.fetch;

  beforeEach(() => {
    fetchMock.mockReset();
    global.fetch = fetchMock as unknown as typeof fetch;
    process.env.MAILCHIMP_API_KEY = "abc123-us21";
    process.env.MAILCHIMP_AUDIENCE_ID = "list123";
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterAll(() => {
    global.fetch = realFetch;
  });

  it("rejects a bad email without calling Mailchimp", async () => {
    const res = await POST(req({ email: "nope" }));
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("drops honeypot submissions quietly", async () => {
    const res = await POST(req({ email: "a@b.com", company: "Spam Inc" }));
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("adds the member, then tags them newsletter", async () => {
    fetchMock
      .mockResolvedValueOnce(new Response("{}", { status: 200 }))
      .mockResolvedValueOnce(new Response(null, { status: 204 }));

    const res = await POST(req({ email: " Alex@Example.com ", firstName: "Alex" }));
    expect(res.status).toBe(200);

    // Mailchimp addresses a member by the md5 of their lowercased email.
    const memberUrl =
      "https://us21.api.mailchimp.com/3.0/lists/list123/members/fa028cdc19589078e49959d1f9b9b7b6";
    const [upsertUrl, upsertInit] = fetchMock.mock.calls[0];
    expect(upsertUrl).toBe(memberUrl);
    expect(upsertInit.method).toBe("PUT");
    expect(JSON.parse(upsertInit.body)).toEqual({
      email_address: "alex@example.com",
      status_if_new: "subscribed",
      merge_fields: { FNAME: "Alex" },
    });
    expect(upsertInit.headers.Authorization).toBe(
      `Basic ${Buffer.from("sira:abc123-us21").toString("base64")}`,
    );

    const [tagUrl, tagInit] = fetchMock.mock.calls[1];
    expect(tagUrl).toBe(`${memberUrl}/tags`);
    expect(JSON.parse(tagInit.body)).toEqual({ tags: [{ name: "newsletter", status: "active" }] });
  });

  it("reports a Mailchimp failure", async () => {
    fetchMock.mockResolvedValueOnce(new Response("{}", { status: 500 }));
    const res = await POST(req({ email: "a@b.com" }));
    expect(res.status).toBe(502);
  });

  it("says so when the site is not configured", async () => {
    delete process.env.MAILCHIMP_API_KEY;
    const res = await POST(req({ email: "a@b.com" }));
    expect(res.status).toBe(503);
  });
});
