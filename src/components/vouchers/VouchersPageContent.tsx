"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, Clock3, Ticket, Truck } from "lucide-react";
import { apiClient, getApiErrorMessage } from "@/lib/apiClient";
import { useTranslation } from "@/hooks/useTranslation";
import { resolveLocalized, type LocalizedField } from "@/lib/localizedField";
import { useStore } from "@/stores/translationStore";
import VouchersSkeleton from "./VouchersSkeleton";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatEuro } from "@/lib/currency";
import { cardVariants } from "@/components/ui/card";
import { useWelcomeOfferUsage } from "@/hooks/queries/useOrders";
import { isUsedWelcomeOffer } from "@/lib/firstOrderOffer";
import type { OfferEligibility } from "@/types/offer";

type Offer = {
  _id: string;
  // This endpoint ignores the Accept-Language header and returns the raw
  // bilingual document, so these must go through `resolveLocalized` before
  // they reach JSX.
  title: LocalizedField;
  description: LocalizedField;
  /** Empty or missing on an offer that needs no code (e.g. the 2×1 ones). */
  code?: string | null;
  /** Applied by itself at checkout, without the customer doing anything. */
  isAutoApply?: boolean;
  expiresAt: string;
  offerType: string;
  discountValue: number;
  /** For free delivery: the order total it starts from. */
  minOrderAmount?: number;
  isActive: boolean;
  isDeleted: boolean;
  /** A store's own offer carries its store; a platform-wide one doesn't. */
  vendorId?: string | { _id?: string } | null;
  /** `type: "FIRST_ORDER"` on a welcome offer. */
  eligibility?: OfferEligibility | null;
};

type OffersResponse = {
  success: boolean;
  message: string;
  data: Offer[];
};

export default function VouchersPageContent() {
  const { t, langVersion } = useTranslation();
  const lang = useStore((s) => s.lang);
  const prevLangVersionRef = useRef(langVersion);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copiedCode, setCopiedCode] = useState("");
  const [activeTab, setActiveTab] = useState<"available" | "expired">(
    "available",
  );
  // `/offers` lists a welcome offer as open to everyone, including a customer
  // who has already used it; that one is left out of both tabs.
  const { usage, ready: usageReady } = useWelcomeOfferUsage();

  useEffect(() => {
    const isLangChange = prevLangVersionRef.current !== langVersion;
    prevLangVersionRef.current = langVersion;

    const fetchOffers = async () => {
      try {
        // Keep the current offers visible while re-fetching for a language switch.
        if (!isLangChange) setLoading(true);
        setError("");

        const response = await apiClient.get<OffersResponse>("/offers");

        // The list is filtered during render, where a try/catch can't reach —
        // so a non-array payload has to be rejected here, not there.
        const payload = response.data?.data;
        setOffers(Array.isArray(payload) ? payload : []);
      } catch (err) {
        setError(getApiErrorMessage(err, "Failed to load offers"));
      } finally {
        setLoading(false);
      }
    };

    fetchOffers();
  }, [langVersion]);

  const availableOffers = useMemo(() => {
    return offers.filter(
      (offer) =>
        offer.isActive === true &&
        offer.isDeleted === false &&
        !isUsedWelcomeOffer(offer, usage),
    );
  }, [offers, usage]);

  const expiredOffers = useMemo(() => {
    return offers.filter(
      (offer) =>
        (offer.isActive === false || offer.isDeleted === true) &&
        !isUsedWelcomeOffer(offer, usage),
    );
  }, [offers, usage]);

  const displayedOffers =
    activeTab === "available" ? availableOffers : expiredOffers;

  const getRemainingDays = (expiresAt: string): string => {
    const today = new Date();
    const expiry = new Date(expiresAt);

    const diff = expiry.getTime() - today.getTime();

    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

    if (days <= 0) {
      return "Expired";
    }

    if (days === 1) {
      return "Expires in 1 day";
    }

    return `Expires in ${days} days`;
  };

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);

      setCopiedCode(code);

      toast.success(`Copied: ${code}`);

      setTimeout(() => {
        setCopiedCode("");
      }, 2000);
    } catch {
      toast.error(t("failedToCopyCode"));
    }
  };

  if (loading || !usageReady) {
    return <VouchersSkeleton />;
  }

  return (
    <section className="w-full bg-[#f8f9fa] dark:bg-neutral-950 px-8 py-12 min-h-screen transition-colors duration-200">
      {/* Header */}
      <div className="mb-8">
        <h1 className="mb-2 text-2xl lg:text-display font-bold text-foreground dark:text-neutral-50">
          {t("vouchers")}
        </h1>

        <p className="text-muted-foreground dark:text-neutral-400">{t("vouchersDescription")}</p>
      </div>

      {/* Tabs */}
      <div className="mb-8 flex gap-8 border-b border-border">
        <button
          onClick={() => setActiveTab("available")}
          className={`focus-ring relative pb-4 text-sm font-semibold transition-colors duration-150 ${
            activeTab === "available"
              ? "text-primary dark:text-pink-500"
              : "text-muted-foreground dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
          }`}
        >
          {t("available")}
          {activeTab === "available" && (
            <span className="absolute bottom-0 left-0 h-0.5 w-full bg-primary dark:bg-pink-500" />
          )}
        </button>

        <button
          onClick={() => setActiveTab("expired")}
          className={`focus-ring relative pb-4 text-sm font-semibold transition-colors duration-150 ${
            activeTab === "expired"
              ? "text-primary dark:text-pink-500"
              : "text-muted-foreground dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
          }`}
        >
          {t("expired")}
          {activeTab === "expired" && (
            <span className="absolute bottom-0 left-0 h-0.5 w-full bg-primary dark:bg-pink-500" />
          )}
        </button>
      </div>

      {/* Error */}
      {!loading && error && (
        <div className="rounded-xl border border-red-200 dark:border-red-950/30 bg-red-50 dark:bg-red-950/15 p-4 text-red-600 dark:text-red-400">
          {t("failedToLoadOffers")}
        </div>
      )}

      {/* Empty Expired State */}
      {!loading &&
        !error &&
        activeTab === "expired" &&
        expiredOffers.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center motion-fade">
            <div className="mb-6 flex h-32 w-32 items-center justify-center rounded-full bg-[#e7e8e9] dark:bg-neutral-800">
              <Ticket size={60} className="text-gray-400 dark:text-neutral-500" />
            </div>

            <h2 className="mb-2 text-xl font-semibold text-foreground dark:text-neutral-50">
              {t("noExpiredVouchers")}
            </h2>

            <p className="max-w-sm text-muted-foreground dark:text-neutral-400">
              {t("noExpiredVouchersDescription")}
            </p>
          </div>
        )}

      {/* Empty Available State */}
      {!loading &&
        !error &&
        activeTab === "available" &&
        availableOffers.length === 0 && (
          <div
            className={cn(
              cardVariants(),
              "motion-fade p-8 text-center text-gray-900 dark:text-neutral-100",
            )}
          >
            {t("noAvailableVouchers")}
          </div>
        )}

      {/* Cards */}
      {!loading && !error && displayedOffers.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 motion-fade">
          {displayedOffers.map((offer) => (
            <div
              key={offer._id}
              /* Phase 8. A sixth shell, with its own radius, its own hex
                 border and two hand-mixed shadows — one of them a pink-tinted
                 hover that no other card in the app has.

                 Phase 12 took the `interactive` variant off it. That variant
                 means "the whole card is the control — it navigates, or it
                 selects", and this card does neither: the only thing clickable
                 in it is the copy-code button below. It lifted 4px and took a
                 shadow when a pointer crossed it, promising a press that did
                 not exist. The phase set out to find where motion was missing
                 and this is the other half of the same question — a surface
                 that moved without being a control. */
              className={cn(cardVariants({ padding: "card" }))}
            >
              <div className="mb-4 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary dark:bg-pink-600">
                  {offer.offerType === "FREE_DELIVERY" ? (
                    <Truck size={18} className="text-white" aria-hidden />
                  ) : (
                    <Ticket size={18} className="text-white" />
                  )}
                </div>

                <div>
                  <h3 className="mb-1 text-xl font-semibold text-foreground dark:text-neutral-50">
                    {resolveLocalized(offer.title, lang)}
                  </h3>

                  <p className="text-sm text-muted-foreground dark:text-neutral-400">
                    {resolveLocalized(offer.description, lang)}
                  </p>
                  {/* What a free delivery offer does, which the admin's title may not say */}
                  {offer.offerType === "FREE_DELIVERY" && (
                    <p className="mt-1 text-sm font-semibold text-primary dark:text-pink-400">
                      {(offer.minOrderAmount ?? 0) > 0
                        ? t("freeDeliveryOver").replace("{amount}", formatEuro(offer.minOrderAmount ?? 0))
                        : t("freeDeliveryOffer")}
                    </p>
                  )}
                </div>
              </div>

              {/* No code (5 Dec 2026): the 2×1 offers come without one, and
                  the card showed an empty code box and a Copy that copied
                  nothing. Now it says no code is needed instead. */}
              {offer.code?.trim() ? (
                <div className="mt-6 flex items-center justify-between">
                  <div className="rounded-lg border-2 border-dashed border-primary/30 dark:border-pink-500/30 bg-primary/5 dark:bg-pink-500/10 px-4 py-2">
                    <span className="text-sm font-semibold tracking-widest text-primary dark:text-pink-400">
                      {offer.code}
                    </span>
                  </div>

                  <Button
                    size="sm"
                    onClick={() => handleCopy(offer.code!.trim())}
                    className="font-semibold"
                  >
                    {copiedCode === offer.code.trim() ? t("copied") : t("copy")}
                  </Button>
                </div>
              ) : (
                <div className="mt-6 flex items-start gap-2.5 rounded-lg bg-emerald-50 px-3 py-2.5 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400">
                  <CheckCircle2 size={18} aria-hidden className="mt-px shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{t("voucherNoCodeNeeded")}</p>
                    {offer.isAutoApply && (
                      <p className="text-xs text-emerald-700/80 dark:text-emerald-400/80">
                        {t("voucherAppliedAutomatically")}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
                <div className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground dark:text-neutral-400">
                  <Clock3 size={12} />
                  <span>{getRemainingDays(offer.expiresAt)}</span>
                </div>

                {/* Wraps (23 Oct 2026): as a one-line button the sentence was
                    355 px wide and pushed the page past every phone screen. */}
                <Button variant="link" size="sm" className="h-auto min-w-0 shrink whitespace-normal px-0 text-right text-xs">
                  {t("termsAndConditions")}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
