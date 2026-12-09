import type { GoodsType } from "@/domain/constants";

/** Bản nháp báo giá dùng chung giữa máy tính báo giá và form lead (qua sessionStorage, có try/catch). */
export type QuoteDraft = {
  destination?: string;
  weightKg?: number;
  dimensions?: string;
  goodsType?: GoodsType;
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
