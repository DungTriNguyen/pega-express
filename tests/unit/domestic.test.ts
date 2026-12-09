import { describe, expect, it } from "vitest";
import { domesticCities, domesticDestinations, validateDomesticRequest } from "@/domain/domestic";
import { detectShipmentScope } from "@/domain/carriers";
import vi from "@/i18n/messages/vi.json";
import en from "@/i18n/messages/en.json";

describe("hỏa tốc nội địa", () => {
  it("có đúng 5 thành phố, mỗi thành phố có tên VI/EN", () => {
    expect(domesticCities).toHaveLength(5);
    for (const c of domesticCities) {
      expect(vi.domestic.cities[c].name).toBeTruthy();
      expect(en.domestic.cities[c].label).toBeTruthy();
    }
  });
  it("không cho chọn trùng điểm đi", () => {
    expect(domesticDestinations("hcm")).not.toContain("hcm");
    expect(domesticDestinations("hcm")).toHaveLength(4);
    expect(validateDomesticRequest({ from: "han", to: "han", weightKg: 1 })).toBe("same_city");
  });
  it("kiểm tra tuyến và cân nặng", () => {
    expect(validateDomesticRequest({ from: "hcm", to: "", weightKg: 1 })).toBe("missing_route");
    expect(validateDomesticRequest({ from: "hcm", to: "han", weightKg: 0 })).toBe("invalid_weight");
    expect(validateDomesticRequest({ from: "hcm", to: "han", weightKg: 2.5 })).toBeUndefined();
  });
});

describe("tự nhận loại mã vận đơn", () => {
  it("mã hãng quốc tế → international", () => {
    expect(detectShipmentScope("1Z999AA10123456784")).toBe("international");
    expect(detectShipmentScope("1234567890")).toBe("international");
  });
  it("mã lạ → unknown (chưa có mẫu mã nội địa)", () => {
    expect(detectShipmentScope("ABCDEFGHIJ")).toBe("unknown");
  });
});
