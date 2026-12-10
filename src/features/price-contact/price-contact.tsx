import { getTranslations } from "next-intl/server";
import { MessageCircle, Phone, Send } from "lucide-react";
import { TrackedAnchor } from "@/features/analytics";
import { buttonClass } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";

/**
 * Lời mời liên hệ ngay dưới bảng giá: khách xem giá xong bấm Zalo hoặc Messenger để hỏi giá chính xác.
 * Zalo là kênh chính (nút cam), Messenger là kênh phụ.
 */
export async function PriceContact({
  zaloUrl,
  messengerUrl,
  whatsappUrl,
  title,
  body,
  location,
  className,
}: {
  zaloUrl: string;
  messengerUrl: string;
  /** Có → thêm nút WhatsApp */
  whatsappUrl?: string;
  /** Ghi đè tiêu đề / mô tả mặc định (dùng cho trang không phải bảng giá) */
  title?: string;
  body?: string;
  /** Vị trí đặt nút, gửi kèm sự kiện đo lường */
  location: string;
  className?: string;
}) {
  const t = await getTranslations("priceContact");
  return (
    <div
      className={cn(
        "mt-6 flex flex-col gap-4 border-2 border-dashed border-border-strong p-5",
        // 3 nút → xếp chữ trên, nút dưới để không bị chật; 2 nút → cùng hàng từ sm
        !whatsappUrl && "sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div>
        <p className="font-sub text-lg font-semibold">{title ?? t("title")}</p>
        <p className="mt-1 text-sm text-muted">{body ?? t("body")}</p>
      </div>
      <div className={cn("flex flex-col gap-2 sm:flex-row", whatsappUrl ? "sm:flex-wrap" : "sm:shrink-0")}>
        <TrackedAnchor
          event="zalo_click"
          data-location={location}
          href={zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass("primary", "md")}
        >
          <MessageCircle aria-hidden className="size-4" />
          {t("zalo")}
          <span className="sr-only">{t("newTab")}</span>
        </TrackedAnchor>
        <TrackedAnchor
          event="messenger_click"
          data-location={location}
          href={messengerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass("secondary", "md")}
        >
          <Send aria-hidden className="size-4" />
          {t("messenger")}
          <span className="sr-only">{t("newTab")}</span>
        </TrackedAnchor>
        {whatsappUrl && (
          <TrackedAnchor
            event="whatsapp_click"
            data-location={location}
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("secondary", "md")}
          >
            <Phone aria-hidden className="size-4" />
            {t("whatsapp")}
            <span className="sr-only">{t("newTab")}</span>
          </TrackedAnchor>
        )}
      </div>
    </div>
  );
}
