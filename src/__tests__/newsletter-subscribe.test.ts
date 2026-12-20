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
    process.env.GHL_API_TOKEN = "test-token";
    process.env.GHL_LOCATION_ID = "loc123";
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterAll(() => {
    global.fetch = realFetch;
  });

  it("rejects a bad email without calling GoHighLevel", async () => {
    const res = await POST(req({ email: "nope" }));
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("drops honeypot submissions quietly", async () => {
    const res = await POST(req({ email: "a@b.com", company: "Spam Inc" }));
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("upserts the contact, then adds the newsletter tag", async () => {
    fetchMock
      .mockResolvedValueOnce(new Response(JSON.stringify({ contact: { id: "c1" } }), { status: 200 }))
      .mockResolvedValueOnce(new Response("{}", { status: 201 }));

    const res = await POST(req({ email: " Alex@Example.com ", firstName: "Alex" }));
    expect(res.status).toBe(200);

    const [upsertUrl, upsertInit] = fetchMock.mock.calls[0];
    expect(upsertUrl).toBe("https://services.leadconnectorhq.com/contacts/upsert");
    const upsertBody = JSON.parse(upsertInit.body);
    expect(upsertBody).toMatchObject({ locationId: "loc123", email: "alex@example.com", firstName: "Alex" });
    expect(upsertBody.tags).toBeUndefined();
    expect(upsertInit.headers.Authorization).toBe("Bearer test-token");

    const [tagUrl, tagInit] = fetchMock.mock.calls[1];
    expect(tagUrl).toBe("https://services.leadconnectorhq.com/contacts/c1/tags");
    expect(JSON.parse(tagInit.body)).toEqual({ tags: ["newsletter"] });
  });

  it("reports a GoHighLevel failure", async () => {
    fetchMock.mockResolvedValueOnce(new Response("{}", { status: 500 }));
    const res = await POST(req({ email: "a@b.com" }));
    expect(res.status).toBe(502);
  });

  it("says so when the site is not configured", async () => {
    delete process.env.GHL_API_TOKEN;
    const res = await POST(req({ email: "a@b.com" }));
    expect(res.status).toBe(503);
  });
});
