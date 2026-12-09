/**
 * Điểm tích hợp tra cứu (plan mục 7.2). GĐ1 dùng RedirectTrackingProvider:
 * tự nhận mã nội địa Pega hay mã quốc tế; quốc tế → link trang tra cứu chính thức của hãng,
 * nội địa → nhờ Pega tra qua Zalo (chưa có trang tra cứu công khai). Khi có API: viết ApiTrackingProvider
 * gọi /api/track (giấu API key, có cache) — giao diện không đổi.
 */
import { detectCarriers, detectShipmentScope, normalizeTrackingCode, type CarrierId } from "@/domain/carriers";

export type TrackingResult =
  | { kind: "redirect"; code: string; options: { carrier: CarrierId; name: string; url: string }[] }
  | { kind: "domestic"; code: string }
  | { kind: "unrecognized"; code: string }
  | { kind: "events"; code: string; events: { at: string; status: string; location?: string }[] };

export interface TrackingProvider {
  track(rawCode: string, locale: "vi" | "en"): Promise<TrackingResult>;
}

export const redirectTrackingProvider: TrackingProvider = {
  async track(rawCode, locale) {
    const code = normalizeTrackingCode(rawCode);
    const scope = detectShipmentScope(code);
    if (scope === "domestic") return { kind: "domestic", code };
    const carriers = detectCarriers(code);
    if (!carriers.length) return { kind: "unrecognized", code };
    return {
      kind: "redirect",
      code,
      options: carriers.map((c) => ({ carrier: c.id, name: c.name, url: c.trackingUrl(code, locale) })),
    };
  },
};
