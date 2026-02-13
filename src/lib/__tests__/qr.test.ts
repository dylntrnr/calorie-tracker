import { parseQRData } from "../qr";

describe("qr", () => {
  it("parses recipe QR payload", () => {
    const payload = JSON.stringify({ name: "Bowl", cal: 500, p: 40, c: 50, f: 15 });
    const parsed = parseQRData(payload);
    expect(parsed.type).toBe("recipe");
    if (parsed.type === "recipe") {
      expect(parsed.name).toBe("Bowl");
      expect(parsed.calories).toBe(500);
    }
  });

  it("parses barcode", () => {
    const parsed = parseQRData("0123456789012");
    expect(parsed.type).toBe("barcode");
  });

  it("returns unknown for garbage", () => {
    const parsed = parseQRData("not-a-code");
    expect(parsed.type).toBe("unknown");
  });
});
