import type { GoodsType } from "@/domain/constants";

/** Bản nháp báo giá dùng chung giữa máy tính báo giá và form lead (qua sessionStorage, có try/catch). */
export type QuoteDraft = {
  /** Mảng dịch vụ khớp ô "Dịch vụ" của form lead */
  service?: "international" | "domestic";
  destination?: string;
  weightKg?: number;
  dimensions?: string;
  goodsType?: GoodsType;
  /** Tóm tắt yêu cầu (vd. tuyến nội địa) điền sẵn vào ô Ghi chú */
  note?: string;
};

const KEY = "pe-quote-draft";
export const QUOTE_DRAFT_CHANGED = "pe-quote-draft-changed";

export function saveQuoteDraft(draft: QuoteDraft) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(draft));
    window.dispatchEvent(new Event(QUOTE_DRAFT_CHANGED));
  } catch {
    /* bỏ qua */
  }
}

export function readQuoteDraft(): QuoteDraft | undefined {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as QuoteDraft) : undefined;
  } catch {
    return undefined;
  }
}
