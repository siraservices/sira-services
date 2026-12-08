import { buildMessage, validate } from "@/app/ai-receptionist/form-logic";


const good = {
  name: "Dana Smith",
  business: "Smith Plumbing",
  businessType: "Plumbing",
  email: "dana@example.com",
  phone: "(704) 555-0100",
};

describe("AI receptionist lead form", () => {
  it("accepts a complete form", () => {
    expect(validate(good)).toEqual({});
  });

  it("flags missing and malformed fields", () => {
    const e = validate({ name: "", business: "", businessType: "", email: "nope", phone: "555" });
    expect(Object.keys(e).sort()).toEqual(["business", "businessType", "email", "name", "phone"]);
  });

  it("accepts a phone with a leading 1", () => {
    expect(validate({ ...good, phone: "+1 704 555 0100" }).phone).toBeUndefined();
  });

  it("packs business, type and phone into the message", () => {
    const m = buildMessage(good);
    expect(m).toContain("Smith Plumbing");
    expect(m).toContain("Plumbing");
    expect(m).toContain("(704) 555-0100");
  });
});
