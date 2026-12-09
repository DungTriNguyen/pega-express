/**
 * Hỏa tốc nội địa bằng đường bay: 5 thành phố Pega Express phục vụ
 * (nguồn: dịch vụ "domestic" trong src/content/services.json).
 * Tên hiển thị nằm trong i18n (`domestic.cities.<id>`), ở đây chỉ giữ mã.
 */
export const domesticCities = ["hcm", "han", "dad", "hph", "vca"] as const;
export type DomesticCity = (typeof domesticCities)[number];

/** Loại hàng nhận chở hỏa tốc nội địa (theo mô tả dịch vụ). */
export const domesticServices = ["documents", "general", "valuable", "frozen"] as const;
export type DomesticService = (typeof domesticServices)[number];

export const DEFAULT_DOMESTIC_ORIGIN: DomesticCity = "hcm";

export function isDomesticCity(v: string): v is DomesticCity {
  return (domesticCities as readonly string[]).includes(v);
}

/** Danh sách điểm đến hợp lệ: không cho chọn trùng điểm đi. */
export function domesticDestinations(from: DomesticCity): DomesticCity[] {
  return domesticCities.filter((c) => c !== from);
}

export type DomesticRequestError = "missing_route" | "same_city" | "invalid_weight";

export function validateDomesticRequest(input: {
  from: string;
  to: string;
  weightKg: number;
}): DomesticRequestError | undefined {
  if (!isDomesticCity(input.from) || !isDomesticCity(input.to)) return "missing_route";
  if (input.from === input.to) return "same_city";
  if (!Number.isFinite(input.weightKg) || input.weightKg <= 0) return "invalid_weight";
  return undefined;
}
