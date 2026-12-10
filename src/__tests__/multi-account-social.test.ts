import { buildMessage, monthlyPrice, validate } from "@/app/multi-account-social/form-logic";

const good = {
  name: "Dana Smith",
  business: "Coastal Fitness",
  accounts: "4 to 6",
  email: "dana@example.com",
  phone: "(704) 555-0100",
};

describe("multi-account social pricing", () => {
  it("charges $250 per account-platform below 20", () => {
    expect(monthlyPrice(5, 2)).toMatchObject({ seats: 10, per: 250, total: 2500 });
  });

  it("drops to $200 each from 20 account-platforms", () => {
    expect(monthlyPrice(10, 4)).toMatchObject({ seats: 40, per: 200, total: 8000 });
    expect(monthlyPrice(5, 4)).toMatchObject({ seats: 20, per: 200, total: 4000 });
  });

  it("applies the 4 account-platform minimum", () => {
    expect(monthlyPrice(1, 1)).toMatchObject({ seats: 4, total: 1000, minApplied: true });
  });
});

describe("multi-account social lead form", () => {
  it("accepts a complete form", () => {
    expect(validate(good)).toEqual({});
  });

  it("flags missing and malformed fields", () => {
    const e = validate({ name: "", business: "", accounts: "", email: "nope", phone: "555" });
    expect(Object.keys(e).sort()).toEqual(["accounts", "business", "email", "name", "phone"]);
  });

  it("packs brand, accounts and platforms into the message", () => {
    const m = buildMessage(good, ["TikTok", "Instagram"]);
    expect(m).toContain("Coastal Fitness");
    expect(m).toContain("4 to 6");
    expect(m).toContain("TikTok, Instagram");
  });
});
