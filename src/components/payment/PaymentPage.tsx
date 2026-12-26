/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { getAvailability, type Availability } from "@/lib/availability";
import type { WeeklyDaySchedule } from "@/lib/weeklySchedule";
import { formatMinutes } from "@/lib/deliveryEstimate";
import {
  Home,
  Store,
  MapPinned,
  Ticket,
  CreditCard,
  Smartphone,
  Wallet,
  ArrowRight,
  Lock,
  AlertCircle,
  Star,
  X,
  CheckCircle,
  Tag,
  ChevronRight,
  Percent,
  UtensilsCrossed,
  Briefcase,
  MapPin,
  Loader2,
  Plus,
  Navigation,
  Zap,
  Clock,
  Gift,
  Truck,
} from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { apiClient, getApiErrorKey, getApiErrorMessage } from "@/lib/apiClient";
import { isVendorObjectId, vendorHref, vendorRouteId } from "@/lib/vendorId";
import { useVendorCardTitle } from "@/hooks/useVendorCardTitle";
import { vendorCoords, withCoords } from "@/lib/customerCoords";
import SafeImage from "@/components/shared/SafeImage";
import ProductImage from "@/components/shared/ProductImage";
import Loader from "@/components/shared/Loader";
import { useTranslation } from "@/hooks/useTranslation";
import { useEscapeToClose } from "@/hooks/useEscapeToClose";
import { useStore } from "@/stores/translationStore";
import { resolveAddonName } from "@/lib/cart";
import { resolveLocalized, type LocalizedField } from "@/lib/localizedField";
import {
  getDeliveryVat,
  getServiceChargeGross,
  getServiceChargeVat,
} from "@/lib/vat";
import { addressTypeLabel, normalizeAddressType } from "@/lib/addressType";
import {
  formatAddressFull,
  formatAddressLine1,
  formatAddressLine2,
} from "@/lib/addressFormat";
import { formatPickupMoment } from "@/lib/pickupTime";
import { formatScheduledWindow } from "@/lib/storeStatusText";
import { smallOrderFeeGross } from "@/lib/smallOrderFee";
import type { CartAddon } from "@/types/cart";
import { useSavedCards } from "@/hooks/queries/usePaymentTokens";
import { payWithSavedCard } from "@/services/paymentTokenApi";
import {
  callPaymentAction,
  clearPendingOrder,
  createPaymentSession,
  savePendingOrder,
} from "@/services/paymentActionApi";
import {
  orderTrackingPath,
  PAYMENT_METHODS_ANCHOR,
  type PaymentActionResult,
} from "@/lib/paymentAction";
import PaymentInProgressCard from "@/components/payment/PaymentInProgressCard";
import { toast } from "sonner";
import { checkoutNotesBody, outgoingDeliveryNotes } from "@/lib/deliveryNotes";
import { getVendorKind, vendorCopyKey, type VendorKind } from "@/lib/vendorKind";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { LineSdr, OrderCalculationSdr, PayoutSdr } from "@/types/sdr";
import { lineDeposit, orderDepositTotal } from "@/lib/sdr";
import { deliveryBreakdown, smallOrderFeeBreakdown, subtotalBreakdown } from "@/lib/vatBreakdown";
import VatInfoButton from "@/components/shared/VatInfoButton";
import { formatEuro } from "@/lib/currency";
import type {
  CheckoutOfferStatus,
  CheckoutStaleReason,
  FirstOrderAppliedFields,
  OfferEligibility,
} from "@/types/offer";
import type { CartResponse } from "@/types/cart";
import { useCart } from "@/hooks/queries/useCart";
import VerifiedPhoneCard, { useVerifiedPhone } from "@/components/cart/VerifiedPhoneCard";
import { isPhoneRequiredErrorKey } from "@/lib/verifiedPhone";
import { useInvalidateProfile } from "@/hooks/queries/useProfile";
import { isFirstOrderApplied, isFirstOrderOffer, isUsedWelcomeOffer } from "@/lib/firstOrderOffer";
import { useWelcomeOfferUsage } from "@/hooks/queries/useOrders";

interface CheckoutItem {
  productId: string;
  // `GET /checkout/summary` resolves this via Accept-Language, but the summary
  // returned by `POST /offers/validate-apply-offer` carries the raw bilingual
  // document — so this field's shape depends on which call produced the summary.
  name: LocalizedField;
  image: string;
  itemSummary: {
    quantity: number;
    grandTotal: number;
    /** The offer's discount on this whole line. */
    totalPromoDiscount?: number;
  };
  /** `taxRate` (VAT %) is read by the ⓘ breakdown. */
  productPricing: { priceAfterProductDiscount: number; taxRate?: number };
  addons?: CartAddon[];
  /** A free item the offer added to the checkout. It is a real line with a
   *  price of zero — the discount that pays for it is in `totalOfferDiscount`
   *  (customer-offer-api.md, "FIXED_PRODUCT" and "CUSTOMER_CHOICE"). */
  isPromoRewardLine?: boolean;
  /** The line's container deposit — see `lib/sdr.ts`. */
  sdr?: LineSdr;
}

interface OrderCalculation {
  totalOriginalPrice: number;
  totalProductDiscount: number;
  totalOfferDiscount: number;
  totalTaxAmount: number;
  // Net, with its VAT reported alongside.
  serviceCharge?: number;
  serviceChargeVatRate?: number;
  serviceChargeVatAmount?: number;
  /** Absent when the checkout has no deposit. */
  sdr?: OrderCalculationSdr;
  /** Small order fee, net; `0` when waived or off (guide §3). In `grandTotal`. */
  smallOrderFee?: number;
  smallOrderFeeTax?: number;
  smallOrderFeeTaxRate?: number;
}

interface Delivery {
  // `totalDeliveryCharge` is gross (charge + vatAmount).
  charge?: number;
  vatRate?: number;
  vatAmount?: number;
  totalDeliveryCharge: number;
  /** Only while a FREE_DELIVERY offer is applied: what it takes off the
   *  delivery fee (`total` is gross). `totalDeliveryCharge` stays the full fee;
   *  `payoutSummary.grandTotal` already has this taken off. */
  discount?: { charge?: number; vatAmount?: number; total?: number };
  distance: number;
  /** The rider's travel time only, in minutes. */
  estimatedTime: number;
  /** `estimatedTime` plus the store's preparation time — what the customer
   *  actually waits (added by the backend Nov 2026; older checkouts lack it). */
  estimatedTotalMinutes?: number;
}

interface PayoutSummary {
  /** Includes the container deposit (`sdr.amount`) when there is one. */
  grandTotal: number;
  sdr?: PayoutSdr;
}

interface DeliveryAddress {
  street: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  // The checkout summary echoes the selected address's coordinates, used to
  // compute the delivery distance/ETA on the client.
  latitude?: number;
  longitude?: number;
}

// A saved address from the customer profile (GET /profile → deliveryAddresses).
// `isActive` marks the one checkout binds to; `_id` is what
// toggle-delivery-address-status keys on.
interface SavedAddress {
  _id: string;
  street: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  addressType: string;
  /** The customer's own name for an `OTHER` address; "" on older records. */
  customAddressType?: string;
  isActive: boolean;
  detailedAddress?: string;
}

/** What a buy-and-reward offer gave the customer, echoed back after applying. */
interface RewardSnapshot {
  buyQuantity: number;
  rewardQuantity: number;
  freeQty: number;
  rewardType: "SAME_PRODUCT" | "FIXED_PRODUCT" | "CUSTOMER_CHOICE";
  productId: string;
  productName: LocalizedField;
  variationSku: string | null;
  /** `true` when the free item was added as its own line rather than making an
   *  item already in the cart free. */
  wasInsertedAsNewLine: boolean;
  /** Customer-choice only: what could have been picked. */
  selectedFromOptions?: { productId: string; productName: LocalizedField }[];
}

/** First-order fields (`isFirstOrder`, `firstOrderScope`, …) come from `FirstOrderAppliedFields`. */
interface OfferApplied extends FirstOrderAppliedFields {
  promoId: string;
  title: LocalizedField;
  discountValue: number;
  code: string;
  /** `"FREE_DELIVERY"` for a free delivery offer (then `discountValue` is 0). */
  discountType?: string;
  rewardSnapshot?: RewardSnapshot | null;
}

/** One free item a CUSTOMER_CHOICE offer lets the customer pick. The API sends
 *  ids only; the names come from the store's product list. */
interface RewardOption {
  productId: string;
  variationSku?: string;
}

/**
 * Payment-start refusals that mean "this time cannot be booked any more"
 * (guide §4): the slot passed or left the window, or the store paused or
 * closed. Nothing is charged; the customer picks a new time in checkout.
 */
function isSlotRefusal(errorKey: string | null): boolean {
  if (!errorKey) return false;
  return (
    errorKey.startsWith("SCHEDULED_") ||
    errorKey.startsWith("PICKUP_") ||
    errorKey === "VENDOR_PAUSED" ||
    errorKey === "VENDOR_CLOSED" ||
    errorKey === "VENDOR_NOT_ACCEPTING_ORDERS"
  );
}

/** The fallback words for a refusal that arrives without a message. */
function slotRefusalCopy(errorKey: string | null, vendorKind: VendorKind): string {
  if (errorKey === "VENDOR_NOT_ACCEPTING_ORDERS") return vendorCopyKey("vendorNotAcceptingOrders", vendorKind);
  if (errorKey === "VENDOR_PAUSED" || errorKey === "VENDOR_CLOSED") return "storeStoppedTakingOrders";
  return "slotNoLongerAvailable";
}

interface CheckoutSummary {
  _id: string;
  /**
   * A bare Mongo id on older checkouts, the populated vendor sub-document on
   * current ones — the backend started populating it and the string-only
   * assumption here silently blanked the whole "Delivery From" card. Resolve
   * it through `getVendorLookupIds`, never by interpolating it into a URL.
   *
   * The populated shape is not a substitute for the vendor fetch below: its
   * `businessLocation` carries **only** `latitude`/`longitude`, no street.
   */
  vendorId: VendorRef;
  items: CheckoutItem[];
  orderCalculation: OrderCalculation;
  delivery: Delivery;
  payoutSummary: PayoutSummary;
  /**
   * Absent on self-pickup — the backend omits the key entirely rather than
   * sending an empty object, so this must stay optional. It was previously
   * declared required, and the address formatters below read `.street` off it
   * with no guard: the first pickup checkout would have thrown here.
   */
  deliveryAddress?: DeliveryAddress;
  /** Omitted by the backend on delivery orders; only ever `"PICKUP"` when set. */
  fulfillmentType?: "DELIVERY" | "PICKUP";
  /** ISO instant, present only on pickup (a scheduled pickup echoes `scheduledFor.start`). */
  pickupTime?: string;
  /** Missing on older checkouts, which were all ASAP. */
  orderType?: "ASAP" | "SCHEDULED";
  /** The booked slot, exactly as chosen in checkout; only on SCHEDULED. */
  scheduledFor?: { start: string; end: string } | null;
  /** For the rider, as sent on `POST /checkout` (15 Oct 2026); `""` when none. */
  deliveryNotes?: string;
  /** For the restaurant or store, as sent on `POST /checkout`; `""` when none. */
  vendorInstructions?: string;
  paymentStatus: string;
  /** ISO instant the current payment attempt stops being "in flight"; set
   *  once a payment starts. Gates releasing a payment whose result is unknown. */
  paymentAttemptExpiresAt?: string | null;
  offer: {
    isApplied: boolean;
    offerApplied: OfferApplied | null;
  };
  /** On `GET /checkout/summary/:id`: the quote is older than 30 min or the address changed. */
  isStale?: boolean;
  staleReasons?: CheckoutStaleReason[];
}

interface Vendor {
  id: string;
  userId: string;
  name: { firstName: string; lastName: string };
  businessDetails: {
    businessName: string;
    businessType: string;
    /** Legacy, read-only summary (guide §2). Display from `weeklySchedule` via `weekFrom()`. */
    openingHours: string;
    /** Legacy, read-only summary (guide §2). Display from `weeklySchedule` via `weekFrom()`. */
    closingHours: string;
    /** Legacy, read-only summary (guide §2). Display from `weeklySchedule` via `weekFrom()`. */
    closingDays: string[];
    /** Per-weekday time slots (Nov 2026); the source of truth when present. See `lib/weeklySchedule.ts`. */
    weeklySchedule?: WeeklyDaySchedule[];
    isStoreOpen: boolean;
    /** Schedule + override state; read through `getAvailability`. */
    availability?: Availability;
    /** IANA zone; sent by the single-vendor route. */
    timezone?: string;
  };
  businessLocation: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
    latitude: number;
    longitude: number;
  };
  storePhoto: string[];
  rating: { average: number; totalReviews: number };
}

/**
 * A vendor as either vendor endpoint actually returns it.
 *
 * The two disagree about where the store photo lives: `/vendors/customer`
 * (the list) sends `storePhoto`, `/vendors/customer/:userId` (the detail)
 * sends `documents.storePhoto`. `normalizeVendor` reconciles them so the card
 * shows the same picture whichever request answered.
 */
type VendorApiResponse = Omit<Vendor, "storePhoto"> & {
  _id?: string;
  storePhoto?: string[];
  documents?: { storePhoto?: string[] };
};

/** What `checkout.vendorId` can be — see `CheckoutSummary.vendorId`. */
type VendorRef =
  | string
  | { _id?: string; userId?: string; [key: string]: unknown }
  | null;

interface VendorLookupIds {
  /** The Mongo id — since 24 Sep 2026 the only one the vendor routes accept. */
  vendorId?: string;
  /**
   * The `V-…`/`SV-…` business id. No endpoint takes it any more, so it is kept
   * for one thing only: matching a row in the list when that is all the
   * checkout summary gave us.
   */
  userId?: string;
}

function normalizeVendor(raw: VendorApiResponse): Vendor {
  return {
    ...raw,
    storePhoto: raw.storePhoto ?? raw.documents?.storePhoto ?? [],
  };
}

/**
 * Splits whatever the checkout summary called `vendorId` into the ids a lookup
 * can use.
 *
 * A bare string is classified by shape rather than assumed: 24 hex characters
 * is the Mongo id, anything else is an old-style userId. The populated
 * document carries an `_id` and (today) no `userId` at all, which is why the
 * shape test cannot be the only path.
 */
function getVendorLookupIds(ref: VendorRef): VendorLookupIds {
  if (typeof ref === "string") {
    if (ref.length === 0) return {};
    return isVendorObjectId(ref) ? { vendorId: ref } : { userId: ref };
  }
  if (ref && typeof ref === "object") {
    return {
      vendorId: vendorRouteId(ref),
      userId: typeof ref.userId === "string" ? ref.userId : undefined,
    };
  }
  return {};
}

/**
 * Resolves the store shown in "Delivery From" / "Collect From".
 *
 * 1. `/vendors/customer/:vendorId` — the Mongo id, which every checkout
 *    summary carries. This used to be tried *second*, behind a call keyed on
 *    `userId`, back when the userId was what the route took. That order is now
 *    exactly wrong: the userId call answers 400 every time, so it was a
 *    guaranteed round trip and a `console.warn` on every payment page load.
 * 2. the customer-facing list, for a summary that gave only a userId, and as
 *    the backstop when the detail call fails.
 *
 * Returns `null` rather than throwing when the store cannot be found: a
 * missing store name must not take down the payment page around it.
 */
async function resolveVendor({
  vendorId,
  userId,
}: VendorLookupIds): Promise<Vendor | null> {
  if (!vendorId && !userId) return null;

  if (vendorId) {
    try {
      const res = await apiClient.get(`/vendors/customer/${vendorId}`);
      if (res.data?.data) return normalizeVendor(res.data.data);
    } catch (err) {
      console.warn("Vendor lookup failed, falling back to the list:", err);
    }
  }

  const res = await apiClient.get("/vendors/customer", {
    params: { page: 1, limit: 100 },
  });
  const vendors: VendorApiResponse[] = res.data?.data ?? [];
  const match = vendors.find(
    (v) =>
      (vendorId !== undefined && vendorId !== "" && vendorRouteId(v) === vendorId) ||
      (userId !== undefined && v.userId === userId),
  );
  return match ? normalizeVendor(match) : null;
}

interface AvailableOffer {
  _id: string;
  // The offers endpoints ignore the Accept-Language header and return the raw
  // bilingual document — resolve before rendering.
  title: LocalizedField;
  description: LocalizedField;
  offerType: "PERCENT" | "FLAT" | "BUY_AND_REWARD" | "FREE_DELIVERY";
  /** Present on BUY_AND_REWARD offers: how many to buy, and what is free. */
  buyAndReward?: {
    buy?: { quantity?: number };
    reward?: {
      type?: "SAME_PRODUCT" | "FIXED_PRODUCT" | "CUSTOMER_CHOICE";
      quantity?: number;
      options?: RewardOption[];
    };
  } | null;
  isAutoApply: boolean;
  code: string;
  discountValue: number;
  maxDiscountAmount: number;
  minOrderAmount: number;
  expiresAt: string;
  isEligible: boolean;
  message: LocalizedField;
  /** `type: "FIRST_ORDER"` on a welcome offer — see `isFirstOrderOffer`. */
  eligibility?: OfferEligibility | null;
  /** The store a store's own offer belongs to; absent on a platform offer. */
  vendorId?: string | { _id?: string } | null;
}

/**
 * The free items a customer-choice offer lets you pick, or `null` for every
 * other offer.
 *
 * `CUSTOMER_CHOICE` is the only kind that takes a `selectedReward`, and it
 * **requires** one; the others refuse it outright. So this doubles as the test
 * for "does this offer need a choice before it can be applied".
 */
function rewardOptionsOf(offer: AvailableOffer): RewardOption[] | null {
  const reward = offer.buyAndReward?.reward;
  if (reward?.type !== "CUSTOMER_CHOICE") return null;
  const options = reward.options ?? [];
  return options.length > 0 ? options : null;
}

/** A reward option is a product **and** a variation: the same product with two
 *  variations is two different rewards, and the API matches on both. */
function rewardOptionKey(option: RewardOption): string {
  return option.variationSku
    ? `${option.productId}::${option.variationSku}`
    : option.productId;
}

export default function PaymentPage() {
  const { t } = useTranslation();
  const lang = useStore((s) => s.lang);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const checkoutId = searchParams.get("checkoutId");

  const [summary, setSummary] = useState<CheckoutSummary | null>(null);
  const [vendor, setVendor] = useState<Vendor | null>(null);
  // OPEN / CLOSED / PAUSED for the store header; null until the vendor loads.
  const vendorState = getAvailability(vendor)?.state ?? null;
  // `resolveVendor` reads `/vendors/customer/:id` first, which carries
  // `branchName`, so a branch is named without a further lookup.
  const storeTitle = useVendorCardTitle(vendor);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // Default to Google Pay: CARD is currently rejected by the REDUNIQ sandbox
  // (PAYMENT_INITIATION_FAILED_BY_GATEWAY), while the wallet methods work.
  const [paymentMethod, setPaymentMethod] = useState<string>("GOOGLE_PAY");
  // A saved card is a sub-choice OF Card, not a peer of the four methods —
  // it's still a card payment, just with a token instead of the hosted page.
  // So it hangs off `paymentMethod === "CARD"` and is cleared with it.
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  // Tokenization is CARD-only — the API accepts `saveCard` on any method but
  // silently ignores it elsewhere, so the toggle is only offered under CARD
  // and is cleared whenever the method moves away from it.
  const [saveCard, setSaveCard] = useState(false);

  // The customer's saved cards. Read-only here: this list exists to be paid
  // with, and managing it (removing a card) lives on /payment-methods, away
  // from the pay button.
  const { data: savedCards = [] } = useSavedCards();
  // Only under Card, matching the app. Elsewhere the section is hidden.
  const showSavedCards = paymentMethod === "CARD" && savedCards.length > 0;
  // Selecting a card switches the whole flow: one call, no redirect.
  const isInstantPayment = showSavedCards && selectedCardId !== null;
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  // The checkout page already asks for a verified number; this page is
  // reachable directly (a bookmark, Back), so it asks again (15 Nov 2026).
  const phone = useVerifiedPhone();
  const phoneCardRef = useRef<HTMLElement>(null);
  const invalidateProfile = useInvalidateProfile();
  const showPhoneCard = () => {
    toast.error(t("phoneRequiredToOrder"));
    phoneCardRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    phoneCardRef.current?.focus({ preventScroll: true });
  };
  const [paymentError, setPaymentError] = useState("");
  // The deposit (or another price) changed after this checkout was built, and
  // the summary was refreshed: say so beside the new total before they pay.
  const [totalsChanged, setTotalsChanged] = useState(false);
  // A refresh could not keep the welcome offer (`offerStatus: "DROPPED"`, or
  // it simply is no longer on the summary): say so beside the new total.
  const [welcomeOfferDropped, setWelcomeOfferDropped] = useState(false);
  // The store's welcome-offer code, from the cart (Phase 6 teaser), so the
  // voucher box can start with it filled in. Read from the cached cart query.
  const { data: cartForOffer } = useCart<CartResponse | null>();
  const welcomeOfferCode = cartForOffer?.firstOrderOffer?.eligible
    ? cartForOffer.firstOrderOffer.promoCode?.trim() || ""
    : "";
  /**
   * Payment start refused the booked time (the slot passed, the store paused
   * or closed). Nothing was charged; the fix is a new time in checkout, so the
   * error box then offers "Choose another time".
   */
  const [slotRefused, setSlotRefused] = useState(false);
  /**
   * This checkout's payment, as `/action` reports it (8 Oct 2026). While one
   * is open (`IN_PROGRESS`) or unknown (`VERIFYING`, `UNREACHABLE` on a
   * re-check), the card replaces the payment methods: continuing it, or
   * cancelling it on purpose, are the only ways forward. See
   * `lib/paymentAction.ts`.
   */
  const [openPayment, setOpenPayment] = useState<PaymentActionResult | null>(null);
  // An unknown payment may be released only once its attempt window is over —
  // before that it may genuinely still be going through. Flipped by a timer
  // (never read off the clock during render).
  const [attemptWindowOver, setAttemptWindowOver] = useState(false);
  const [isCheckingPayment, setIsCheckingPayment] = useState(false);
  const [isContinuingPayment, setIsContinuingPayment] = useState(false);
  const [isReleasingPayment, setIsReleasingPayment] = useState(false);

  const [showOfferModal, setShowOfferModal] = useState(false);
  const [offerList, setOfferList] = useState<AvailableOffer[]>([]);
  const { usage: welcomeOfferUsage } = useWelcomeOfferUsage();
  const appliedOfferId = summary?.offer?.isApplied
    ? (summary.offer.offerApplied?.promoId ?? null)
    : null;
  const hasFreeDelivery =
    summary?.offer?.isApplied === true &&
    summary.offer.offerApplied?.discountType === "FREE_DELIVERY";
  // Offers this order can't use, and welcome offers already used, are left out.
  // So are other free delivery offers while one is applied: switching saves
  // nothing. The applied one always stays.
  const availableOffers = useMemo(
    () =>
      offerList.filter(
        (offer) =>
          offer._id === appliedOfferId ||
          (offer.isEligible &&
            !isUsedWelcomeOffer(offer, welcomeOfferUsage) &&
            !(hasFreeDelivery && offer.offerType === "FREE_DELIVERY")),
      ),
    [offerList, welcomeOfferUsage, appliedOfferId, hasFreeDelivery],
  );
  const [offersLoading, setOffersLoading] = useState(false);
  const [offersError, setOffersError] = useState("");
  const [manualCode, setManualCode] = useState("");
  const [applyingOfferId, setApplyingOfferId] = useState<string | null>(null);
  /**
   * The free item chosen for a customer-choice offer, keyed by the offer.
   *
   * Held here rather than inside the row so that switching offers clears it:
   * a `selectedReward` belongs to one offer's option list and the API rejects
   * a product that is not on it.
   */
  const [rewardChoice, setRewardChoice] = useState<{
    offerId: string;
    option: RewardOption;
  } | null>(null);
  /** Names for the reward options, which the offer sends as bare ids. Loaded
   *  from the store's product list when the offers modal opens. */
  const [rewardNames, setRewardNames] = useState<Record<string, string>>({});
  const [offerApplyError, setOfferApplyError] = useState("");
  // The apply failed only because the phone is not verified: offer the link.
  const [offerNeedsPhone, setOfferNeedsPhone] = useState(false);
  const [isRemovingOffer, setIsRemovingOffer] = useState(false);
  // Separate from `offerApplyError`, which only renders inside the offer modal —
  // removal happens with that modal closed, so its error needs its own slot.
  const [removeOfferError, setRemoveOfferError] = useState("");
  const [showSupportModal, setShowSupportModal] = useState(false);

  // Saved-address picker.
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [switchingAddressId, setSwitchingAddressId] = useState<string | null>(null);
  const [addressError, setAddressError] = useState("");

  // Escape closes each of the page's three sheets exactly as its ✕ does —
  // including the address sheet refusing to close while an address is being
  // switched, since its ✕ refuses too. Declared up here, above the loading
  // and error returns, as hooks must be.
  useEscapeToClose(showOfferModal, () => setShowOfferModal(false));
  useEscapeToClose(showAddressModal, () => setShowAddressModal(false), {
    disabled: Boolean(switchingAddressId),
  });
  useEscapeToClose(showSupportModal, () => setShowSupportModal(false));

  // Who the order is going to. Neither the checkout summary nor a saved
  // address carries a recipient name — `deliveryAddress` is street/city/geo
  // only — so the name comes from the profile, off the same `/profile`
  // response the picker above already fetches. No extra request.
  const [customerName, setCustomerName] = useState("");

  useEffect(() => {
    if (!checkoutId) {
      setError(t("noCheckoutIdProvided"));
      setLoading(false);
      return;
    }

    // A new checkoutId means any voucher removal that navigated here is done.
    // Swapping the query string re-runs this effect without remounting, so
    // these don't reset themselves.
    setIsRemovingOffer(false);
    setRemoveOfferError("");

    const fetchData = async () => {
      try {
        setLoading(true);

        const summaryResponse = await apiClient.get(
          `/checkout/summary/${checkoutId}`,
        );
        const summaryData = summaryResponse.data.data;
        console.log("Fetched checkout summary:", summaryData);
        setSummary(summaryData);

        // Isolated from the summary's own try/catch on purpose: an
        // unresolvable store leaves the card empty, it does not turn the whole
        // payment page into an error screen.
        const lookupIds = getVendorLookupIds(summaryData.vendorId);
        try {
          const resolved = await resolveVendor(lookupIds);
          if (resolved) {
            setVendor(resolved);
          } else {
            console.warn(
              "Could not resolve the checkout vendor:",
              summaryData.vendorId,
            );
          }
        } catch (vendorErr) {
          console.warn("Failed to load the checkout vendor:", vendorErr);
        }
      } catch (err) {
        setError(
          getApiErrorMessage(err, "Failed to load checkout information"),
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [checkoutId, t]);

  // Saved addresses for the "Change" picker — independent of the checkoutId, so
  // fetched once on mount and refreshed after a switch.
  const loadAddresses = async () => {
    try {
      const res = await apiClient.get("/profile");
      const list = res.data?.data?.deliveryAddresses;
      setAddresses(Array.isArray(list) ? list : []);

      // `lastName` is optional on the profile form, so filter before joining
      // rather than trailing a space — same rule the profile header uses.
      const name = res.data?.data?.name;
      setCustomerName(
        [name?.firstName, name?.lastName].filter(Boolean).join(" ").trim(),
      );
    } catch {
      // Non-fatal: the page still works without the picker.
      setAddresses([]);
      setCustomerName("");
    }
  };

  useEffect(() => {
    loadAddresses();
  }, []);

  /**
   * Names for the reward options.
   *
   * The offer carries its choices as bare ids — `{ productId, variationSku }`
   * — so a picker built from it alone would offer three unlabelled buttons.
   * The store's own product list has the names, and the checkout knows the
   * store. Best effort: a list that cannot be read leaves the generic label,
   * which is still a working choice.
   */
  const loadRewardNames = async (offers: AvailableOffer[]) => {
    const needed = offers.flatMap((offer) => rewardOptionsOf(offer) ?? []);
    if (needed.length === 0) return;
    if (!summary) return;
    const vendorLookupId = getVendorLookupIds(summary.vendorId).vendorId;
    if (!vendorLookupId) return;

    try {
      // `/products/open` requires the customer's position since 27 Sep 2026 —
      // without it this 400s and every free item on the payment page falls back
      // to its generic label. The *vendor's* position is used rather than the
      // customer's: this list is the store's own menu, and proximity to the
      // customer would filter it down to whatever happens to be near them.
      const res = await apiClient.get("/products/open", {
        params: withCoords(
          { vendorId: vendorLookupId, page: 1, limit: 100 },
          vendorCoords(vendor),
        ),
      });
      const products: {
        _id?: string;
        id?: string;
        name?: LocalizedField;
        variations?: { options?: { sku?: string; label?: string }[] }[];
      }[] = Array.isArray(res.data?.data) ? res.data.data : [];

      const names: Record<string, string> = {};
      for (const option of needed) {
        const product = products.find(
          (candidate) => (candidate._id ?? candidate.id) === option.productId,
        );
        if (!product) continue;
        const base = resolveLocalized(product.name, lang);
        // The variation is part of the reward, so it is part of its name:
        // "Organic Green Tea - Medium" is a different free item from the large.
        const variation = option.variationSku
          ? product.variations
              ?.flatMap((group) => group.options ?? [])
              .find((candidate) => candidate.sku === option.variationSku)?.label
          : undefined;
        names[rewardOptionKey(option)] = variation ? `${base} — ${variation}` : base;
      }
      setRewardNames(names);
    } catch {
      // Names are a nicety; the choice still works without them.
    }
  };

  const handleOpenOfferModal = async () => {
    if (!summary) return;
    setShowOfferModal(true);
    setOffersError("");
    setOfferApplyError("");
    setOfferNeedsPhone(false);
    setManualCode(welcomeOfferCode);

    try {
      setOffersLoading(true);
      const res = await apiClient.get(
        `/offers/available-offers/${summary._id}`,
      );
      // The list is mapped during render, where a try/catch can't reach — so a
      // non-array payload has to be rejected here, not there.
      const payload = res.data?.data;
      const offers: AvailableOffer[] = Array.isArray(payload) ? payload : [];
      setOfferList(offers);
      void loadRewardNames(offers);
    } catch (err) {
      setOffersError(getApiErrorMessage(err, "Failed to load offers"));
    } finally {
      setOffersLoading(false);
    }
  };

  /**
   * Applies an offer — and, for a customer-choice offer, the free item the
   * customer picked.
   *
   * `selectedReward` is **required** for `CUSTOMER_CHOICE` and **rejected**
   * for every other kind, so it is sent only when the offer asks for it
   * (customer-offer-api.md; the API answers "Please select a reward product
   * for this offer." and "A selected reward is not applicable for this offer."
   * respectively — both measured on 20 Sep 2026).
   */
  const applyOffer = async (
    offer?: AvailableOffer,
    codeOverride?: string,
    reward?: RewardOption,
  ) => {
    if (!summary) return;

    let identifier: string;
    if (codeOverride) {
      identifier = codeOverride.trim();
    } else if (offer) {
      identifier = offer.isAutoApply ? offer._id : offer.code;
    } else {
      return;
    }

    const key = offer ? offer._id : "manual";
    setApplyingOfferId(key);
    setOfferApplyError("");
    setOfferNeedsPhone(false);

    try {
      const res = await apiClient.post("/offers/validate-apply-offer", {
        checkoutId: summary._id,
        offerIdentifier: identifier,
        // Omitted entirely unless the offer takes one: an unexpected
        // `selectedReward` is refused.
        ...(reward
          ? {
              selectedReward: {
                productId: reward.productId,
                // The option's variation has to match exactly, and must be
                // absent when the option has none.
                ...(reward.variationSku ? { variationSku: reward.variationSku } : {}),
              },
            }
          : {}),
      });

      setSummary(res.data.data);
      setShowOfferModal(false);
      setManualCode("");
      setRewardChoice(null);
    } catch (err) {
      // First-order refusals (`first-order-offers.md` §6.2) get our own copy;
      // every other refusal keeps the server's message.
      const errKey = getApiErrorKey(err);
      if (errKey === "PHONE_VERIFICATION_REQUIRED_FOR_OFFER") {
        setOfferApplyError(t("firstOrderPhoneRequired"));
        setOfferNeedsPhone(true);
      } else if (errKey === "FIRST_ORDER_CLAIM_ALREADY_EXISTS") {
        setOfferApplyError(t("firstOrderAlreadyUsed"));
      } else {
        setOfferApplyError(getApiErrorMessage(err, "Failed to apply offer"));
      }
    } finally {
      setApplyingOfferId(null);
    }
  };

  /**
   * Removes the applied offer.
   *
   * `POST /offers/validate-apply-offer` with an **empty** `offerIdentifier`
   * un-applies it and returns the checkout at the prices it had before: the
   * discount gone, any free reward line gone, `offer.isApplied` false
   * (customer-offer-api.md, "Removing an offer" — measured 20 Sep 2026).
   *
   * This replaces a workaround that rebuilt the whole checkout from the cart,
   * because the API had no way to un-apply. That cost a new `checkoutId` on
   * every removal, abandoned the old checkout, and — since a checkout binds to
   * the customer's active address — had to be kept away from the address flow.
   * None of that is needed now.
   */
  const removeOffer = async () => {
    if (!summary || isRemovingOffer) return;

    setIsRemovingOffer(true);
    setRemoveOfferError("");

    try {
      const res = await apiClient.post("/offers/validate-apply-offer", {
        checkoutId: summary._id,
        offerIdentifier: "",
      });
      const next: CheckoutSummary = res.data.data;
      setSummary(next);
      setRewardChoice(null);
      // Removing a code can bring back the offer it replaced (free delivery
      // today). The server decides; say so, so the change in total isn't a surprise.
      const back = next?.offer?.isApplied ? next.offer.offerApplied : null;
      if (back) {
        toast.success(
          back.discountType === "FREE_DELIVERY"
            ? t("freeDeliveryBack")
            : t("offerBack").replace("{offer}", resolveLocalized(back.title, lang)),
        );
      }
    } catch (err) {
      setRemoveOfferError(getApiErrorMessage(err, t("failedToRemoveVoucher")));
    } finally {
      setIsRemovingOffer(false);
    }
  };

  /**
   * Switches the delivery address. The checkout has no per-order address param
   * and always binds to the customer's ACTIVE address, so we make the chosen
   * address active, then rebuild the checkout from the cart (same pattern as
   * removeOffer) and navigate to the fresh checkoutId — which reloads the
   * summary with the new address and delivery fee.
   *
   * NOTE: toggling the active address changes the customer's primary address
   * account-wide, not just for this order.
   */
  const selectAddress = async (addr: SavedAddress) => {
    if (switchingAddressId) return;
    if (addr.isActive) {
      setShowAddressModal(false);
      return;
    }

    setSwitchingAddressId(addr._id);
    setAddressError("");

    try {
      await apiClient.patch(
        `/customers/toggle-delivery-address-status/${addr._id}`,
      );
      // The rebuilt checkout keeps the notes the customer left on this one:
      // they live on the checkout, and a new one starts without them.
      const res = await apiClient.post("/checkout", {
        useCart: true,
        ...checkoutNotesBody({
          deliveryNotes: summary?.deliveryNotes,
          vendorInstructions: summary?.vendorInstructions,
        }),
      });
      const newCheckoutId = res.data?.data?._id;
      if (!newCheckoutId) {
        throw new Error("Checkout response did not include an id");
      }

      await loadAddresses();
      setShowAddressModal(false);
      // `replace`, not `push`: the old checkoutId is bound to the old address —
      // leaving it in history would let Back silently restore it.
      router.replace(`${pathname}?checkoutId=${newCheckoutId}`);
    } catch (err) {
      setAddressError(getApiErrorMessage(err, t("failedToChangeAddress")));
    } finally {
      setSwitchingAddressId(null);
    }
  };

  /** Paid already (e.g. Back from RedUniq after paying): straight to the order. */
  const goToPaidOrder = (result: PaymentActionResult) => {
    clearPendingOrder();
    router.replace(orderTrackingPath(result));
  };

  /**
   * Applies what `/action` says about this checkout. `NOT_STARTED`, `FAILED`
   * and `ABANDONED` leave the normal page; a network failure on the first look
   * does too — the backend still refuses a second payment if one is open.
   */
  const applyPaymentStatus = (result: PaymentActionResult, { fromUser = false } = {}) => {
    if (result.state === "ORDER_PLACED") {
      goToPaidOrder(result);
      return;
    }
    if (result.state === "IN_PROGRESS" || result.state === "VERIFYING") {
      setOpenPayment(result);
      return;
    }
    if (result.state === "UNREACHABLE" && fromUser) {
      // The customer asked; say so rather than silently changing nothing.
      toast.error(t("paymentServiceUnreachable"));
      return;
    }
    setOpenPayment(null);
  };

  useEffect(() => {
    const until = summary?.paymentAttemptExpiresAt ? Date.parse(summary.paymentAttemptExpiresAt) : 0;
    const wait = Number.isFinite(until) ? Math.max(0, until - Date.now()) : 0;
    const timer = window.setTimeout(() => setAttemptWindowOver(true), wait);
    return () => {
      window.clearTimeout(timer);
      setAttemptWindowOver(false);
    };
  }, [summary?.paymentAttemptExpiresAt]);

  // Where is this checkout's payment? Asked once per checkout. Only reads: it
  // never starts or cancels anything.
  useEffect(() => {
    if (!summary?._id) return;
    let cancelled = false;
    callPaymentAction(summary._id).then((result) => {
      if (!cancelled) applyPaymentStatus(result);
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per checkout
  }, [summary?._id]);

  // "Choose another way to pay" (after a declined or unfinished payment) lands
  // here with `#payment-methods`. The page renders after its data loads, so the
  // browser's own jump to the anchor has nothing to jump to yet.
  useEffect(() => {
    if (!summary?._id || openPayment) return;
    if (window.location.hash !== `#${PAYMENT_METHODS_ANCHOR}`) return;
    document.getElementById(PAYMENT_METHODS_ANCHOR)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [summary?._id, openPayment]);

  const checkPaymentAgain = async () => {
    if (!summary) return;
    setIsCheckingPayment(true);
    try {
      applyPaymentStatus(await callPaymentAction(summary._id), { fromUser: true });
    } finally {
      setIsCheckingPayment(false);
    }
  };

  /** Back to the RedUniq page of the payment that is already open. */
  const continueOpenPayment = async () => {
    if (!summary) return;
    setIsContinuingPayment(true);
    // Fresh from `/action`: the stored URL could belong to a payment that has
    // since been completed or released.
    const result = await callPaymentAction(summary._id);
    if (result.state === "IN_PROGRESS" && result.redirectUrl) {
      window.location.href = result.redirectUrl;
      return;
    }
    setIsContinuingPayment(false);
    applyPaymentStatus(result, { fromUser: true });
  };

  /**
   * The customer's confirmed "Cancel and start a new payment" — the only place
   * that releases a payment (`verify:payment-action` holds that).
   */
  const cancelAndStartNewPayment = async () => {
    if (!summary) return;
    setIsReleasingPayment(true);
    try {
      const result = await callPaymentAction(summary._id, { forceRelease: true });
      if (result.state === "ABANDONED") {
        clearPendingOrder();
        setOpenPayment(null);
        setPaymentError("");
        toast.success(t("previousPaymentCancelled"));
        return;
      }
      // It may have been paid in the meantime; whatever it is now, show that.
      applyPaymentStatus(result, { fromUser: true });
    } finally {
      setIsReleasingPayment(false);
    }
  };

  /**
   * `409 CHECKOUT_TOTALS_CHANGED` when a payment starts: the deposit changed
   * since this checkout was priced (`sdr.md` §3.3). Nothing was charged. Ask
   * the backend to re-price it, show the new summary, and let the customer
   * pay again with the amount in front of them — never retry silently.
   */
  const refreshChangedTotals = async () => {
    if (!summary) return;
    const hadWelcomeOffer =
      summary.offer?.isApplied === true && isFirstOrderApplied(summary.offer.offerApplied);
    let offerStatus: CheckoutOfferStatus | undefined;
    try {
      try {
        const refreshed = await apiClient.post(`/checkout/summary/${summary._id}/refresh`);
        offerStatus = refreshed.data?.data?.offerStatus ?? refreshed.data?.offerStatus;
      } catch (err) {
        // `409 CHECKOUT_REFRESH_NOT_NEEDED` is not a failure (guide §6.5): the
        // current summary is correct. Re-read it below and carry on, once.
        if (getApiErrorKey(err) !== "CHECKOUT_REFRESH_NOT_NEEDED") throw err;
      }
      const res = await apiClient.get(`/checkout/summary/${summary._id}`);
      const next: CheckoutSummary = res.data.data;
      setSummary(next);
      setTotalsChanged(true);
      // Trust `DROPPED`, but also notice an offer that quietly went missing.
      const stillApplied =
        next.offer?.isApplied === true && isFirstOrderApplied(next.offer.offerApplied);
      setWelcomeOfferDropped(offerStatus === "DROPPED" || (hadWelcomeOffer && !stillApplied));
    } catch (err) {
      setPaymentError(getApiErrorMessage(err, t("paymentCouldNotStart")));
    }
  };

  const handlePlaceOrder = async () => {
    if (!summary) return;
    if (!phone.verified) {
      showPhoneCard();
      return;
    }
    setTotalsChanged(false);
    setWelcomeOfferDropped(false);

    // Trimmed once, here, so both payment paths send the same string and a box
    // holding only spaces is no instruction at all. Pickup never sends one:
    // the field is not rendered, and a note left over from a delivery the
    // customer switched away from would follow them to a counter.
    // (`isPickup` is derived further down, after the loading guard, so the
    // test is spelled out here rather than reaching forward to it.)
    const notes = outgoingDeliveryNotes(summary.deliveryNotes, {
      isPickup: summary.fulfillmentType === "PICKUP",
    });

    try {
      setIsPlacingOrder(true);
      setPaymentError("");
      setSlotRefused(false);

      // One-click: no hosted page, no redirect, no return trip. The order
      // already exists once this resolves, so none of the redirect bookkeeping
      // below applies — writing `pendingOrder` here would leave a stale entry
      // for a later redirect flow to pick up.
      if (isInstantPayment && selectedCardId) {
        await payWithSavedCard({
          checkoutSummaryId: summary._id,
          paymentTokenId: selectedCardId,
          // No `deliveryNotes` here. The endpoint's schema is strict and
          // answers 400 "Unrecognized key(s) in object: 'deliveryNotes'", so
          // sending the note failed every one-click payment that had rider
          // instructions (reproduced 14 Oct 2026). The note is lost on this
          // path until the backend accepts it — the same as the redirect path,
          // where it only waits in the pending order.
        });

        // The same success screen every other method returns to (26 Oct
        // 2026; this used to jump to the orders list with no confirmation).
        // It asks `/action`, which answers PAYMENT_COMPLETED with the order's
        // id for a paid checkout, so nothing is read out of this response —
        // its shape is undocumented.
        router.replace(`/payment-success?summaryId=${encodeURIComponent(summary._id)}`);
        return;
      }

      // Read through `data.code` only (see `lib/paymentAction.ts`).
      const result = await createPaymentSession({
        checkoutSummaryId: summary._id,
        paymentMethod,
        // Only sent for CARD. The field is ignored server-side for the other
        // methods, but omitting it keeps the wallet request byte-identical.
        ...(paymentMethod === "CARD" && { saveCard }),
      });

      // No `data.code` on this refusal, so it is read off the error key
      // before the states below would call it "unreachable".
      // Totals changed, or the 30-minute quote expired (guide §6.3, §6.5):
      // re-price and let the customer confirm the new total.
      if (result.errorKey === "CHECKOUT_TOTALS_CHANGED" || result.errorKey === "CHECKOUT_EXPIRED") {
        await refreshChangedTotals();
        return;
      }
      if (isSlotRefusal(result.errorKey)) {
        // This response carries no message, only the key.
        setSlotRefused(true);
        setPaymentError(t(slotRefusalCopy(result.errorKey, getVendorKind(vendor?.businessDetails?.businessType))));
        return;
      }

      if (result.state === "IN_PROGRESS" && result.code === "REDUNIQ_PAYMENT_SESSION_CREATED" && result.redirectUrl) {
        // RedUniq's return URL carries the checkout id (checked); this is the
        // fallback, plus the rider note until the backend can take it.
        savePendingOrder({
          checkoutSummaryId: summary._id,
          vendorId: getVendorLookupIds(summary.vendorId).vendorId ?? null,
          deliveryNotes: notes,
        });
        window.location.href = result.redirectUrl;
        return;
      }

      if (result.state === "IN_PROGRESS") {
        // `PAYMENT_SESSION_ACTIVE`: one is already open — a second tab, or Back
        // from RedUniq. Offer to continue it instead of an error.
        applyPaymentStatus(await callPaymentAction(summary._id));
        return;
      }
      if (result.state === "ORDER_PLACED") {
        goToPaidOrder(result);
        return;
      }
      setPaymentError(
        result.state === "UNREACHABLE" ? t("paymentServiceUnreachable") : t("paymentCouldNotStart"),
      );
    } catch (err) {
      // Only the one-click saved-card path throws here. `handle-payment-failure`
      // is no longer called: the backend removed it (404, 8 Oct 2026).
      if (
        getApiErrorKey(err) === "CHECKOUT_TOTALS_CHANGED" ||
        getApiErrorKey(err) === "CHECKOUT_EXPIRED"
      ) {
        await refreshChangedTotals();
        return;
      }
      const errKey = getApiErrorKey(err);
      if (isPhoneRequiredErrorKey(errKey)) {
        await invalidateProfile();
        showPhoneCard();
        return;
      }
      if (isSlotRefusal(errKey)) {
        setSlotRefused(true);
        setPaymentError(getApiErrorMessage(err, t(slotRefusalCopy(errKey, getVendorKind(vendor?.businessDetails?.businessType)))));
        return;
      }
      setPaymentError(getApiErrorMessage(err, t("paymentCouldNotStart")));
    } finally {
      setIsPlacingOrder(false);
    }
  };

  if (loading) {
    return <Loader fullScreen />;
  }

  if (error || !summary) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] dark:bg-neutral-950 flex items-center justify-center p-6">
        <div className="rounded-lg border border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-950/20 p-6 text-red-650 dark:text-red-400">
          {error || "Checkout summary not available"}
        </div>
      </div>
    );
  }

  const { items, orderCalculation, delivery, payoutSummary, deliveryAddress } =
    summary;

  const subtotal =
    orderCalculation.totalOriginalPrice - orderCalculation.totalProductDiscount;

  const offerDiscount = orderCalculation.totalOfferDiscount ?? 0;
  // `serviceCharge` arrives NET while the grand total charges it with VAT, so
  // the row has to show net + the reported VAT or it falls short by the VAT.
  const serviceCharge = getServiceChargeGross(orderCalculation);
  // Captioned like the subtotal and delivery rows — the fee is charged with VAT,
  // so the breakdown should say how much of it is VAT.
  const serviceChargeVat = getServiceChargeVat(orderCalculation);
  const orderTotal = payoutSummary.grandTotal;
  // Container deposit (SDR) — already inside `orderTotal`. A row of its own in
  // the breakdown, never added to the total a second time.
  const depositTotal = orderDepositTotal(summary);

  // Both VAT figures are the backend's own: `totalTaxAmount` for the items,
  // `delivery.vatAmount` for the (gross) delivery charge.
  const subtotalVat = orderCalculation.totalTaxAmount;
  const deliveryVat = getDeliveryVat(delivery);
  // The service fee is shown inside the Subtotal (27 Oct 2026), not as a row
  // of its own: the Subtotal ⓘ breaks it out (net + VAT), so the row, its
  // "Incl. VAT" and the popup all describe the same figure.
  const subtotalShown = subtotal + serviceCharge;
  const subtotalShownVat = subtotalVat + serviceChargeVat;

  /**
   * Whether this order is collected by the customer rather than delivered.
   *
   * Read from the summary the backend returned, not from anything carried
   * through the URL: this page can be reached by reload, back-navigation or a
   * shared link, and the checkout document is the only thing that knows what
   * was actually booked.
   */
  const isPickup = summary.fulfillmentType === "PICKUP";

  // The two ⓘ: Subtotal (items' VAT + the service fee) and Delivery fee.
  const vatBreakdown = subtotalBreakdown({
    items,
    lang: lang === "pt" ? "pt" : "en",
    t,
    service: { gross: serviceCharge, vat: serviceChargeVat, rate: orderCalculation.serviceChargeVatRate },
    voucherDiscount: offerDiscount,
    pageSubtotal: subtotal + serviceCharge,
  });
  const deliveryInfo = deliveryBreakdown({ delivery, t });
  // One combined row (fee + tax), the split in its ⓘ. Already inside
  // `grandTotal`; decided before any offer, so an offer never removes it.
  const smallOrderFee = smallOrderFeeGross(orderCalculation);
  const smallOrderFeeInfo = smallOrderFeeBreakdown({ calc: orderCalculation, t });
  // The notes left on the cart page, shown back read-only: the checkout
  // already carries them, and no call edits them in place (see
  // `lib/deliveryNotes.ts`). "Edit" goes back to the cart page.
  const vendorKind = getVendorKind(vendor?.businessDetails?.businessType);
  const riderNote = isPickup ? "" : (summary.deliveryNotes ?? "").trim();
  const vendorNote = (summary.vendorInstructions ?? "").trim();
  const editNotesHref = pathname.replace(/\/payment\/?$/, "");

  // Guarded rather than assumed: these are typed as required, but an order the
  // backend has not priced a route for would report 0, and "0 km • 0 min" is
  // worse than saying nothing. Each half is shown only if it has a value.
  // Pickup reports 0 for both by construction, so the guard already hides them;
  // `!isPickup` states the intent rather than relying on that coincidence.
  const hasDeliveryDistance =
    !isPickup && typeof delivery.distance === "number" && delivery.distance > 0;
  const deliveryEta =
    typeof delivery.estimatedTotalMinutes === "number" && delivery.estimatedTotalMinutes > 0
      ? delivery.estimatedTotalMinutes
      : delivery.estimatedTime;
  // A scheduled order's promise is its slot ("Hoje 15:00–15:30"), so the
  // ASAP estimate is not shown beside it.
  const scheduledLabel =
    summary.orderType === "SCHEDULED" && summary.scheduledFor
      ? formatScheduledWindow(
          summary.scheduledFor,
          t,
          lang === "pt" ? "pt" : "en",
          vendor?.businessDetails?.timezone,
        )
      : "";
  const isScheduledDelivery = !isPickup && !!scheduledLabel;
  const hasDeliveryEta =
    !isPickup && !isScheduledDelivery && typeof deliveryEta === "number" && deliveryEta > 0;
  const hasTimingPanel = hasDeliveryDistance || hasDeliveryEta || isScheduledDelivery;

  const vendorRating = vendor?.rating.average ?? 0;
  const vendorReviewCount = vendor?.rating.totalReviews ?? 0;

  // Free delivery: the server sends what it takes off the delivery fee. Never
  // worked out here; the total below already includes it.
  const deliveryDiscount = isPickup ? 0 : Math.max(0, delivery.discount?.total ?? 0);
  const deliveryAfterDiscount = Math.max(0, delivery.totalDeliveryCharge - deliveryDiscount);
  const appliedOffer = summary.offer?.isApplied
    ? summary.offer.offerApplied
    : null;

  return (
    <div className="min-h-screen bg-[#f8f9fa] dark:bg-neutral-950 text-gray-900 dark:text-neutral-100 transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row">
          <div className="flex-1 space-y-6">
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <div className="mb-6 flex items-center justify-between gap-3">
                <h2 className="text-xl font-bold text-gray-900 dark:text-neutral-50">
                  {isPickup ? t("pickupDetails") : t("deliveryDetails")}
                </h2>
                {isPickup && (
                  <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary dark:bg-pink-950/40 dark:text-pink-400">
                    <Store className="h-3.5 w-3.5" />
                    {t("selfPickup")}
                  </span>
                )}
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {/* Delivery From — the collection point on a pickup order, so
                    it keeps its place and only its label changes. */}
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-neutral-400">
                    {isPickup ? t("collectFrom") : t("deliveryFrom")}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-primary/10 dark:bg-pink-950/40">
                      <SafeImage
                        src={vendor?.storePhoto?.[0]}
                        alt={storeTitle.title || "Store"}
                        sizes="48px"
                        fallbackIcon={<Store className="h-5 w-5" />}
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-neutral-50">
                        {storeTitle.title}
                      </p>
                      {vendor && (
                        <>
                          <div className="flex items-center gap-2">
                            <div
                              className={`h-2 w-2 rounded-full ${
                                vendorState === "PAUSED"
                                  ? "bg-amber-500"
                                  : vendorState === "CLOSED"
                                    ? "bg-red-500"
                                    : "bg-green-500"
                              }`}
                            />
                            <span className="text-xs font-medium text-gray-650 dark:text-neutral-400">
                              {t(
                                vendorState === "PAUSED"
                                  ? "paused"
                                  : vendorState === "CLOSED"
                                    ? "closed"
                                    : "open",
                              )}
                            </span>
                            {vendorRating > 0 && (
                              <div className="flex items-center gap-1 ml-2 text-gray-900 dark:text-neutral-200">
                                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                <span className="text-xs font-medium">
                                  {vendorRating.toFixed(1)} ({vendorReviewCount}
                                  )
                                </span>
                              </div>
                            )}
                          </div>
                          {/* On pickup this is the address the customer has to
                              travel to, so it shows in full rather than the
                              street-and-city summary a delivery order needs. */}
                          {vendor.businessLocation && (
                            <p className="mt-1 text-sm wrap-break-word text-gray-550 dark:text-neutral-400">
                              {isPickup
                                ? formatAddressFull(vendor.businessLocation)
                                : `${vendor.businessLocation.street}, ${vendor.businessLocation.city}`}
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Where the order is going — an address for delivery, a time
                    for pickup. A pickup summary carries no `deliveryAddress`
                    at all, so this is a branch and not a relabel: the address
                    formatters read `.street` unguarded and would throw. */}
                {isPickup ? (
                  <div>
                    <p className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-neutral-455">
                      {t("pickupTime")}
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 dark:bg-pink-950/40">
                        <Clock className="h-5 w-5 text-primary dark:text-pink-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold wrap-break-word text-gray-900 dark:text-neutral-50">
                          {scheduledLabel
                            ? scheduledLabel
                            : summary.pickupTime
                            ? formatPickupMoment(summary.pickupTime, lang, {
                                today: t("today"),
                                tomorrow: t("tomorrow"),
                              })
                            : "—"}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-neutral-400">
                          {t("collectAtCounter")}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <p className="text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-neutral-455">
                        {t("deliveryTo")}
                      </p>
                      {addresses.length > 0 && (
                        <Button
                          variant="link"
                          size="sm"
                          onClick={() => {
                            setAddressError("");
                            setShowAddressModal(true);
                          }}
                          className="h-auto px-0 font-semibold underline"
                        >
                          {t("change")}
                        </Button>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 dark:bg-pink-950/40">
                        <Home className="h-5 w-5 text-primary dark:text-pink-400" />
                      </div>
                      {/* The address the order is actually going to, so it shows
                          in full. It used to headline the city and drop the
                          apartment and country entirely. */}
                      <div className="min-w-0">
                        {/* The recipient headlines the block, the address sits
                            under it — mirroring the "Delivery From" card
                            opposite, where the store name leads and its address
                            follows. With no name to show (fetch failed, or the
                            profile has none), the address keeps the headline
                            weight so the block never renders visibly empty. */}
                        {customerName && (
                          <p className="font-semibold wrap-break-word text-gray-900 dark:text-neutral-50">
                            {customerName}
                          </p>
                        )}
                        <p
                          className={
                            customerName
                              ? "text-sm break-words text-gray-500 dark:text-neutral-400"
                              : "font-semibold break-words text-gray-900 dark:text-neutral-50"
                          }
                        >
                          {deliveryAddress ? formatAddressLine1(deliveryAddress) : ""}
                        </p>
                        <p className="text-sm break-words text-gray-500 dark:text-neutral-400">
                          {deliveryAddress ? formatAddressLine2(deliveryAddress) : ""}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Distance and ETA come straight from `delivery` — the same
                  object whose `totalDeliveryCharge` is billed in the summary
                  opposite, so the fee and the distance it was priced from
                  always agree. This used to be recomputed client-side from the
                  two sets of coordinates, which showed the customer a distance
                  that did not match what they were charged for. Rendered
                  exactly as returned: no rounding, no unit conversion. */}
              {/* The card's second row, on the same two columns as the
                  addresses above it: what the delivery *is* on the left, what
                  the customer wants done with it on the right. The instructions
                  were under the address at first, which pushed the fee and the
                  distance a screen down on a phone and left the right column
                  twice the height of the left. */}
              {/* Always drawn: the notes box is in it, for pickup too. Two
                  columns only when the distance panel shares the row. */}
              {(
                <div className={`mt-6 grid gap-6 ${hasTimingPanel ? "md:grid-cols-2" : ""}`}>
                  {hasTimingPanel && (
                    <div className="flex items-center gap-3 rounded-lg border border-dashed border-primary/20 dark:border-pink-900/30 bg-gray-50 dark:bg-neutral-950/50 p-4">
                      <MapPinned className="h-5 w-5 shrink-0 text-primary dark:text-pink-400" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-neutral-100">{t("distanceAndTime")}</p>
                        <p className="text-sm text-gray-500 dark:text-neutral-400">
                          {hasDeliveryDistance && (
                            <>
                              {t("deliveryDistance")}: {delivery.distance} km
                            </>
                          )}
                          {hasDeliveryDistance && hasDeliveryEta && " • "}
                          {hasDeliveryEta && (
                            <>
                              {t("estimatedTime")}: {formatMinutes(deliveryEta, t)}
                            </>
                          )}
                        </p>
                        {isScheduledDelivery && (
                          <p className="text-sm font-semibold text-gray-900 dark:text-neutral-100">
                            {t("scheduledForLabel")}: {scheduledLabel}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* The notes, read-only. The rider line only on a delivery;
                      a collected order has no rider. Same dashed frame as the
                      panel beside it so the two read as one row. */}
                  <div className="rounded-lg border border-dashed border-primary/20 dark:border-pink-900/30 bg-gray-50 dark:bg-neutral-950/50 p-4">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <p className="font-medium text-gray-900 dark:text-neutral-100">
                        {t("instructions")}
                      </p>
                      <Link
                        href={editNotesHref}
                        className="focus-ring rounded-sm text-sm font-semibold text-primary transition hover:opacity-80"
                      >
                        {t("edit")}
                      </Link>
                    </div>
                    <dl className="space-y-2 text-sm">
                      {!isPickup && (
                        <div>
                          <dt className="text-gray-500 dark:text-neutral-400">{t("riderInstructions")}</dt>
                          <dd className="break-words text-gray-900 dark:text-neutral-100">
                            {riderNote || t("noInstructions")}
                          </dd>
                        </div>
                      )}
                      <div>
                        <dt className="text-gray-500 dark:text-neutral-400">
                          {t(vendorCopyKey("noteForVendor", vendorKind))}
                        </dt>
                        <dd className="break-words text-gray-900 dark:text-neutral-100">
                          {vendorNote || t("noInstructions")}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              )}
            </div>

            {/* Your Order */}
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-neutral-50">{t("yourOrder")}</h2>
                <Link
                  href={vendorHref(vendor)}
                  className="focus-ring rounded-sm text-sm font-semibold text-primary transition hover:opacity-80"
                >
                  {t("addMoreItems")}
                </Link>
              </div>

              <div className="divide-y divide-gray-100 dark:divide-neutral-800">
                {items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex items-center gap-4 py-4"
                  >
                    <div className="relative h-20 w-20 overflow-hidden rounded-lg bg-gray-100 dark:bg-neutral-800">
                      {/* Empty for old-shape products — see `ProductImage`. */}
                      <ProductImage
                        src={item.image}
                        productIds={[item.productId]}
                        vendorId={vendor?.id}
                        place={vendorCoords(vendor)}
                        alt={resolveLocalized(item.name, lang)}
                        sizes="80px"
                        fallbackIcon={<UtensilsCrossed className="h-8 w-8" />}
                      />
                      <div className="absolute right-1 top-1 rounded-full bg-primary dark:bg-pink-500 px-2 py-0.5 text-xs font-bold text-white">
                        {item.itemSummary.quantity}x
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium text-gray-900 dark:text-neutral-50">
                          {resolveLocalized(item.name, lang)}
                        </p>
                        {/* Added by the offer, at no cost — say so, or it
                            reads as something the customer forgot ordering. */}
                        {item.isPromoRewardLine && (
                          <span className="rounded-md bg-green-100 px-2 py-1 text-xs font-bold uppercase tracking-wide text-green-700 dark:bg-green-900/30 dark:text-green-400">
                            {t("freeWithOffer")}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 dark:text-neutral-400">
                        {t("basePrice")}{" "}
                        {formatEuro(item.productPricing.priceAfterProductDiscount)}
                      </p>
                      {item.addons && item.addons.length > 0 && (
                        <ul className="mt-1 space-y-0.5">
                          {item.addons.map((addon) => (
                            <li
                              key={addon.sku}
                              className="flex items-center gap-2 text-xs text-gray-500 dark:text-neutral-400"
                            >
                              <span className="text-primary dark:text-pink-400">+</span>
                              <span>
                                {resolveAddonName(addon.name, lang)}
                                {addon.quantity > 1 ? ` ×${addon.quantity}` : ""}
                              </span>
                              {/* Free add-ons (€0) say "Free"/"Grátis". */}
                              <span className="ml-auto">
                                {addon.lineTotal > 0 ? formatEuro(addon.lineTotal) : t("addonFree")}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <p
                      className={`font-bold ${
                        item.isPromoRewardLine
                          ? "text-green-700 dark:text-green-400"
                          : "text-gray-900 dark:text-neutral-50"
                      }`}
                    >
                      {item.isPromoRewardLine
                        ? t("free")
                        : formatEuro(item.itemSummary.grandTotal)}
                      {lineDeposit(item).total > 0 && (
                        <span className="block text-right text-xs font-medium text-muted-foreground dark:text-neutral-400" title={t("sdrExplanation")}>
                          +{formatEuro(lineDeposit(item).total)} {t("sdrDepositShort")} ({lineDeposit(item).containers} × {formatEuro(lineDeposit(item).unit)})
                        </span>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="w-full lg:w-100">
            <div className="sticky top-6 rounded-lg border border-border bg-card p-6 shadow-sm">
              <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-neutral-50">{t("paymentSummary")}</h2>

              {/* Price breakdown */}
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-neutral-400">{t("totalPrice")}</span>
                  <span className="font-semibold text-gray-900 dark:text-neutral-50">
                    {formatEuro(orderCalculation.totalOriginalPrice)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-neutral-400">{t("discount")}</span>
                  <span className="font-semibold text-green-600 dark:text-green-400">
                    -{formatEuro(orderCalculation.totalProductDiscount)}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="min-w-0 text-gray-500 dark:text-neutral-400">
                    {t("subtotal")}
                    <span className="ml-1 whitespace-nowrap text-xs text-gray-400 dark:text-neutral-500">
                      ({t("inclVat")} -&nbsp;{formatEuro(subtotalShownVat)})
                    </span>
                    <span className="ml-1 inline-flex align-middle">
                      <VatInfoButton breakdown={vatBreakdown} label={t("vatBreakdownOpen")} />
                    </span>
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-semibold text-gray-900 dark:text-neutral-50">
                    {formatEuro(subtotalShown)}
                  </span>
                </div>
                {/* Dropped entirely on pickup rather than shown as "Free".
                    The backend does send 0, so the row would render — but
                    "Delivery fee: Free" claims there is a delivery that was not
                    charged for, which is a different statement from there being
                    no delivery at all. */}
                {!isPickup && (
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="min-w-0 text-gray-500 dark:text-neutral-400">
                      {t("deliveryFee")}
                      {deliveryAfterDiscount > 0 && (
                        <>
                          <span className="ml-1 whitespace-nowrap text-xs text-gray-400 dark:text-neutral-500">
                            ({t("inclVat")} -&nbsp;{formatEuro(deliveryVat)})
                          </span>
                          <span className="ml-1 inline-flex align-middle">
                            <VatInfoButton breakdown={deliveryInfo} label={t("deliveryBreakdownOpen")} />
                          </span>
                        </>
                      )}
                    </span>
                    <span className="shrink-0 whitespace-nowrap font-semibold text-green-600 dark:text-green-400">
                      {/* With free delivery: the full fee crossed out, then what's left */}
                      {deliveryDiscount > 0 && delivery.totalDeliveryCharge > 0 && (
                        <span className="mr-1.5 font-normal text-gray-400 line-through dark:text-neutral-500">
                          {formatEuro(delivery.totalDeliveryCharge)}
                        </span>
                      )}
                      {deliveryAfterDiscount > 0 ? formatEuro(deliveryAfterDiscount) : t("free")}
                    </span>
                  </div>
                )}

                {/* What free delivery took off, from `delivery.discount`. The
                    money-discount row below stays for PERCENT/FLAT offers only. */}
                {deliveryDiscount > 0 && (
                  <div className="flex justify-between rounded-lg bg-green-50 dark:bg-green-950/20 px-3 py-2">
                    <span className="flex items-center gap-1.5 text-green-700 dark:text-green-400 font-medium">
                      <Truck className="h-3.5 w-3.5" aria-hidden="true" />
                      {t("deliveryDiscount")}
                    </span>
                    <span className="font-semibold text-green-700 dark:text-green-400">
                      -{formatEuro(deliveryDiscount)}
                    </span>
                  </div>
                )}

                {smallOrderFee > 0 && (
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="min-w-0 text-gray-500 dark:text-neutral-400">
                      {t("smallOrderFee")}
                      {(orderCalculation.smallOrderFeeTax ?? 0) > 0 && (
                        <span className="ml-1 whitespace-nowrap text-xs text-gray-400 dark:text-neutral-500">
                          ({t("inclVat")} -&nbsp;{formatEuro(orderCalculation.smallOrderFeeTax ?? 0)})
                        </span>
                      )}
                      <span className="ml-1 inline-flex align-middle">
                        <VatInfoButton breakdown={smallOrderFeeInfo} label={t("smallOrderFeeBreakdownOpen")} />
                      </span>
                    </span>
                    <span className="shrink-0 whitespace-nowrap font-semibold text-gray-900 dark:text-neutral-50">
                      {formatEuro(smallOrderFee)}
                    </span>
                  </div>
                )}

                {/* Its own row, untouched by vouchers: the API never discounts
                    it, and it is already part of Total to Pay below. */}
                {depositTotal > 0 && (
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="min-w-0 text-gray-500 dark:text-neutral-400" title={t("sdrExplanation")}>
                      {t("sdrDeposit")}
                    </span>
                    <span className="shrink-0 whitespace-nowrap font-semibold text-gray-900 dark:text-neutral-50">
                      {formatEuro(depositTotal)}
                    </span>
                  </div>
                )}

                {/* Offer discount row – only shown when an offer is applied */}
                {offerDiscount > 0 && (
                  <div className="flex justify-between rounded-lg bg-green-50 dark:bg-green-950/20 px-3 py-2">
                    <span className="flex items-center gap-1.5 text-green-700 dark:text-green-400 font-medium">
                      <Tag className="h-3.5 w-3.5" />
                      {/* A buy-and-reward offer has no promo code, and the
                          row used to print "(undefined)" beside its name. */}
                      {appliedOffer
                        ? appliedOffer.code
                          ? `${resolveLocalized(appliedOffer.title, lang)} (${appliedOffer.code})`
                          : resolveLocalized(appliedOffer.title, lang)
                        : t("offerDiscount")}
                    </span>
                    <span className="font-semibold text-green-700 dark:text-green-400">
                      -{formatEuro(offerDiscount)}
                    </span>
                  </div>
                )}
              </div>

              {/* Voucher section */}
              <div className="my-6 border-t border-dashed border-border pt-6">
                {appliedOffer ? (
                  /* Applied offer pill */
                  <div className="mb-6">
                    <div className="flex items-center justify-between gap-3 rounded-lg border border-green-200 dark:border-green-900/30 bg-green-50 dark:bg-green-950/20 px-4 py-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <CheckCircle className="h-4 w-4 shrink-0 text-green-600 dark:text-green-400" />
                        {/* The welcome label sits above the title, not beside
                            it, so the title keeps the row's full width. */}
                        <div className="min-w-0">
                          {isFirstOrderApplied(appliedOffer) && (
                            <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-green-700 dark:text-green-300">
                              <Gift className="h-3 w-3 shrink-0" aria-hidden="true" />
                              {t("firstOrderBadge")}
                            </span>
                          )}
                          <span className="block truncate text-sm font-semibold text-green-700 dark:text-green-400">
                            {resolveLocalized(appliedOffer.title, lang)}
                          </span>
                          {/* The title is free text from the admin; this says what the offer does.
                              (Not "applied automatically": a picked one has no code either.) */}
                          {appliedOffer.discountType === "FREE_DELIVERY" && (
                            <span className="flex items-center gap-1 text-xs text-green-700/80 dark:text-green-400/80">
                              <Truck className="h-3 w-3 shrink-0" aria-hidden="true" />
                              {t("freeDeliveryOffer")}
                            </span>
                          )}
                        </div>
                        {/* A buy-and-reward offer has no promo code. */}
                        {appliedOffer.code && (
                          <span className="shrink-0 rounded bg-green-100 dark:bg-green-900/40 px-1.5 py-0.5 text-xs font-bold text-green-700 dark:text-green-300">
                            {appliedOffer.code}
                          </span>
                        )}
                        {/* What the offer actually gave, which its title
                            alone does not say. */}
                        {appliedOffer.rewardSnapshot?.productName && (
                          <span className="shrink-0 truncate text-xs text-green-700/80 dark:text-green-400/80">
                            {t("rewardReceived").replace(
                              "{item}",
                              resolveLocalized(
                                appliedOffer.rewardSnapshot.productName,
                                lang,
                              ),
                            )}
                          </span>
                        )}
                      </div>
                      <div className="flex shrink-0 items-center gap-3">
                        <Button
                          variant="link"
                          size="sm"
                          onClick={handleOpenOfferModal}
                          disabled={isRemovingOffer}
                          // Two lines for the longer text, so the offer's name keeps its room.
                          className="h-auto max-w-24 whitespace-normal px-0 text-right font-semibold leading-tight underline"
                        >
                          {t(hasFreeDelivery ? "useAnotherCode" : "change")}
                        </Button>
                        <button
                          onClick={removeOffer}
                          disabled={isRemovingOffer}
                          aria-label={t("remove")}
                          title={t("remove")}
                          className="focus-ring flex h-6 w-6 items-center justify-center rounded-full text-green-700 dark:text-green-400 transition hover:bg-green-100 dark:hover:bg-green-900/40 disabled:opacity-50"
                        >
                          {isRemovingOffer ? (
                            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-green-600 border-t-transparent" />
                          ) : (
                            <X className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                    {isRemovingOffer && (
                      <p className="mt-2 text-xs text-gray-500 dark:text-neutral-400">
                        {t("removingVoucher")}
                      </p>
                    )}
                    {removeOfferError && (
                      <p className="mt-2 text-xs text-red-500 dark:text-red-400">
                        {removeOfferError}
                      </p>
                    )}
                  </div>
                ) : (
                  /* Apply voucher button */
                  <button
                    onClick={handleOpenOfferModal}
                    className="focus-ring mb-6 flex w-full items-center justify-between gap-2 rounded-lg border border-dashed border-primary/30 dark:border-pink-850/40 bg-primary/5 dark:bg-pink-950/10 px-4 py-3 text-primary dark:text-pink-400 transition hover:bg-primary/10 dark:hover:bg-pink-950/25"
                  >
                    <div className="flex items-center gap-2">
                      <Ticket className="h-4 w-4" />
                      <span className="text-sm font-semibold">
                        {t("applyVoucherCode")}
                      </span>
                    </div>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}

                {/* Order Total */}
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-gray-900 dark:text-neutral-50">{t("totalToPay")}</span>
                  <span className="text-2xl font-bold text-primary dark:text-pink-400">
                    {formatEuro(orderTotal)}
                  </span>
                </div>
              </div>

              {/* A payment already open (or unknown) for this checkout: continue
                  it or cancel it on purpose. Starting a second one beside it
                  is how a customer gets charged twice. */}
              {openPayment ? (
                <PaymentInProgressCard
                  mode={openPayment.state === "IN_PROGRESS" ? "in-progress" : "verifying"}
                  amount={orderTotal}
                  onContinue={continueOpenPayment}
                  onCancelAndStartNew={cancelAndStartNewPayment}
                  onCheckAgain={checkPaymentAgain}
                  canCancel={openPayment.state === "VERIFYING" && attemptWindowOver}
                  isContinuing={isContinuingPayment}
                  isReleasing={isReleasingPayment}
                  isChecking={isCheckingPayment}
                />
              ) : (
              <>
              {/* Payment Methods */}
              <h3
                id={PAYMENT_METHODS_ANCHOR}
                className="mb-4 scroll-mt-24 text-xl font-semibold text-gray-900 dark:text-neutral-50"
              >
                {t("paymentMethod")}
              </h3>

              {/* 2×2 tiles, matching the app. */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: CreditCard, name: t("card"), value: "CARD" },
                  { icon: Smartphone, name: "MB WAY", value: "MB_WAY" },
                  { icon: Wallet, name: t("googlePay"), value: "GOOGLE_PAY" },
                  { icon: Wallet, name: t("other"), value: "OTHER" },
                ].map((method) => (
                  <label
                    key={method.value}
                    className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border p-4 transition ${
                      paymentMethod === method.value
                        ? "border-primary dark:border-pink-500 bg-primary/5 dark:bg-pink-950/20 text-gray-900 dark:text-neutral-50"
                        : "border-border hover:bg-gray-50 dark:hover:bg-neutral-800 text-gray-700 dark:text-neutral-300"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <method.icon className="h-5 w-5 shrink-0" />
                      <span className="truncate text-sm font-medium">
                        {method.name}
                      </span>
                    </div>
                    <input
                      type="radio"
                      name="payment"
                      value={method.value}
                      checked={paymentMethod === method.value}
                      onChange={(e) => {
                        const value = e.target.value;
                        setPaymentMethod(value);
                        // Both only mean anything under Card, so both are
                        // cleared with it — a stale `true` or a stale token
                        // must never ride along in another method's request.
                        if (value !== "CARD") {
                          setSaveCard(false);
                          setSelectedCardId(null);
                        }
                      }}
                      className="h-4 w-4 shrink-0 text-primary dark:text-pink-500 focus:ring-primary"
                    />
                  </label>
                ))}
              </div>

              {/* Saved cards live under Card, because that is what they are:
                  a card payment with a token instead of the hosted page. */}
              {showSavedCards && (
                <div className="mt-4">
                  <p className="mb-2 text-sm font-semibold text-gray-900 dark:text-neutral-50">
                    {t("savedCards")}
                  </p>

                  <div className="space-y-3">
                    {savedCards.map((card) => {
                      const isSelected = selectedCardId === card.id;

                      return (
                        <label
                          key={card.id}
                          className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                            isSelected
                              ? "border-primary dark:border-pink-500 bg-primary/5 dark:bg-pink-950/20"
                              : "border-border"
                          }`}
                        >
                          <CreditCard className="h-5 w-5 shrink-0 text-primary dark:text-pink-400" />
                          <div className="min-w-0 flex-1">
                            {/* Same row treatment as /payment-methods: brand
                                and last digits, both verbatim from the API. */}
                            <span className="block truncate font-medium tracking-wide text-gray-900 dark:text-neutral-50">
                              {card.brand} •••• {card.last4}
                            </span>
                            <span className="block text-xs text-gray-500 dark:text-neutral-400">
                              {t("expiresOn")} {card.expiryDate}
                            </span>
                          </div>
                          <input
                            type="radio"
                            name="savedCard"
                            checked={isSelected}
                            // Arrow keys move a radio group without ever firing
                            // a click, so selection stays on `change`.
                            onChange={() => setSelectedCardId(card.id)}
                            // A radio has no way back: the browser will not
                            // un-check one, and this group has no "none of
                            // these" member to move the selection onto. So the
                            // chosen card clears itself on a second click —
                            // which is also what Space on a focused radio
                            // fires, so the keyboard gets the same way out.
                            //
                            // `click` runs before `change`, and `isSelected` is
                            // this render's value either way, so the two
                            // handlers cannot fight over one press.
                            onClick={() => {
                              if (isSelected) setSelectedCardId(null);
                            }}
                            className="h-4 w-4 shrink-0 text-primary dark:text-pink-500 focus:ring-primary"
                          />
                        </label>
                      );
                    })}
                  </div>

                  {/* An un-checkable radio is not a thing customers have seen
                      before, so the way out is spelled rather than left to be
                      discovered. Shown only while a card is selected — it is
                      an instruction, not a description of the list. */}
                  {isInstantPayment && (
                    <p className="mt-2 text-xs text-gray-500 dark:text-neutral-400">
                      {t("deselectCardHint")}
                    </p>
                  )}
                </div>
              )}

              {/* Why the button below says "Pay Now" and nothing redirects. */}
              {isInstantPayment && (
                <p className="mt-3 flex items-start gap-2 text-xs text-primary dark:text-pink-400">
                  <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {t("instantOrderNote")}
                </p>
              )}

              {/* CARD only — no other method can be tokenized, and offering
                  this under a wallet would promise something that quietly
                  doesn't happen.

                  It no longer disappears when a saved card is picked. Hiding it
                  moved the page under the customer mid-decision, and the one it
                  was protecting against — a `saveCard` sent on a token payment
                  — cannot happen anyway: that path calls `payWithSavedCard`,
                  which has no such field. The toggle simply has nothing to do
                  while a saved card is selected. */}
              {paymentMethod === "CARD" && (
                <label className="mt-4 flex cursor-pointer items-center justify-between gap-4">
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-gray-900 dark:text-neutral-50">
                      {t("saveThisCard")}
                    </span>
                    <span className="block text-xs text-gray-500 dark:text-neutral-400">
                      {t("saveThisCardSubtitle")}
                    </span>
                  </span>

                  {/* Switch, not a checkbox — the native input stays in the
                      tree (peer) so keyboard and screen readers get a real
                      control, and the track/knob are drawn from its state. */}
                  <span className="relative inline-flex shrink-0">
                    <input
                      type="checkbox"
                      checked={saveCard}
                      onChange={(e) => setSaveCard(e.target.checked)}
                      className="peer h-6 w-11 cursor-pointer appearance-none rounded-full bg-gray-200 transition-colors checked:bg-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none dark:bg-neutral-700 dark:checked:bg-pink-500"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5"
                    />
                  </span>
                </label>
              )}

              {totalsChanged && !paymentError && (
                <div role="status" className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-800 dark:border-amber-900/40 dark:bg-amber-950/20 dark:text-amber-300">
                  {welcomeOfferDropped ? t("firstOrderDropped") : t("checkoutTotalsChanged")}
                </div>
              )}

              {paymentError && (
                <div className="mt-6 rounded-lg border border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-950/20 p-4">
                  <div className="flex gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 text-red-600 dark:text-red-400" />
                    <div>
                      <p className="font-semibold text-red-600 dark:text-red-400">
                        {t("paymentFailed")}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-neutral-400">{paymentError}</p>
                      {slotRefused && (
                        <Link
                          href={editNotesHref}
                          className="focus-ring mt-2 inline-block rounded-sm text-sm font-semibold text-primary transition hover:opacity-80 dark:text-pink-400"
                        >
                          {t("chooseAnotherTime")}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <VerifiedPhoneCard ref={phoneCardRef} className="mt-6" />
              <Button
                size="lg"
                onClick={handlePlaceOrder}
                disabled={isPlacingOrder || !phone.verified}
                className={`relative mt-6 w-full gap-2 overflow-hidden font-semibold ${
                  isPlacingOrder || !phone.verified ? "" : "cart-cta"
                }`}
              >
                {!isPlacingOrder && phone.verified && (
                  <span className="cart-cta-shine" aria-hidden="true" />
                )}
                {/* The label is the honest signal of what the tap does: a
                    saved card charges immediately, everything else hands off
                    to the gateway's page first. */}
                <span className="relative z-10 flex items-center gap-2">
                  {isPlacingOrder
                    ? isInstantPayment
                      ? t("processing")
                      : t("openingSecurePayment")
                    : isInstantPayment
                      ? t("payNow")
                      : t("placeOrder")}
                  {isInstantPayment ? (
                    <Zap className="h-5 w-5" />
                  ) : (
                    <ArrowRight className="h-5 w-5" />
                  )}
                </span>
              </Button>
              </>
              )}

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-500 dark:text-neutral-400">
                  {t("needHelpWithOrder")}
                </p>
                <Button
                  variant="link"
                  size="sm"
                  onClick={() => setShowSupportModal(true)}
                  className="h-auto px-0 font-semibold"
                >
                  {t("contactSupport")}
                </Button>
              </div>

              <div className="mt-6 flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-gray-400 dark:text-neutral-500">
                <Lock className="h-3 w-3" />
                {t("secureCheckout")}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showOfferModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowOfferModal(false)}
          />

          {/* Panel */}
          <div className="relative z-10 w-full max-w-lg rounded-t-2xl sm:rounded-2xl bg-card border border-border shadow-2xl max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="flex items-center gap-2">
                <Ticket className="h-5 w-5 text-primary dark:text-pink-400" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-neutral-50">
                  {t("availableOffers")}
                </h3>
              </div>
              <Button
                size="icon-sm"
                variant="secondary"
                aria-label={t("close")}
                onClick={() => setShowOfferModal(false)}
                className="rounded-full"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {/* Manual code input */}
              <div className="rounded-xl border border-border p-4">
                <p className="mb-2 text-sm font-semibold text-gray-700 dark:text-neutral-355">
                  {t("enterVoucherCode")}
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={manualCode}
                    onChange={(e) =>
                      setManualCode(e.target.value.toUpperCase())
                    }
                    placeholder={t("enterVoucherCode")}
                    className="flex-1 rounded-lg border border-border bg-card px-4 py-2.5 text-sm outline-none text-gray-900 dark:text-neutral-100 focus:border-primary dark:focus:border-pink-400 placeholder:text-gray-400 dark:placeholder:text-neutral-600"
                  />
                  <Button
                    onClick={() => applyOffer(undefined, manualCode)}
                    disabled={
                      !manualCode.trim() || applyingOfferId === "manual"
                    }
                    className="font-semibold"
                  >
                    {applyingOfferId === "manual" ? t("applying") : t("apply")}
                  </Button>
                </div>
                {/* Offers don't stack: a code takes the place of free delivery */}
                {appliedOffer?.discountType === "FREE_DELIVERY" && (
                  <p className="mt-3 flex items-start gap-2 rounded-lg bg-sky-50 px-3 py-2 text-xs text-sky-800 dark:bg-sky-950/30 dark:text-sky-300">
                    <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {t("codeReplacesFreeDelivery")}
                  </p>
                )}
              </div>

              {/* Error */}
              {offerApplyError && (
                <div className="flex items-start gap-3 rounded-lg border border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-950/20 p-3">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500 dark:text-red-400" />
                  <div className="min-w-0">
                    <p className="text-sm text-red-650 dark:text-red-400">{offerApplyError}</p>
                    {offerNeedsPhone && (
                      <Link
                        href="/edit-profile"
                        className="mt-1 inline-block text-sm font-semibold text-primary underline-offset-2 hover:underline dark:text-pink-400"
                      >
                        {t("firstOrderVerifyPhoneAction")}
                      </Link>
                    )}
                  </div>
                </div>
              )}

              {/* Available offer list */}
              {offersLoading ? (
                <div className="flex justify-center py-8">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                </div>
              ) : offersError ? (
                <p className="py-4 text-center text-sm text-red-500">
                  {offersError}
                </p>
              ) : availableOffers.length === 0 ? (
                <div className="flex flex-col items-center py-8 text-gray-400 dark:text-neutral-500">
                  <Ticket className="mb-3 h-10 w-10 opacity-40" />
                  <p className="text-sm">{t("noOffersAvailable")}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wide text-gray-400 dark:text-neutral-500">
                    {t("availableOffers")}
                  </p>
                  {availableOffers.map((offer) => (
                    <div
                      key={offer._id}
                      className={`rounded-xl border p-4 transition ${
                        offer._id === appliedOfferId
                          ? "border-primary bg-primary/10 text-gray-950 dark:border-pink-500 dark:bg-pink-950/30 dark:text-neutral-100"
                          : "border-border bg-card text-gray-950 hover:border-primary/30 dark:text-neutral-100 dark:hover:border-pink-700"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          {/* Icon badge */}
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 dark:bg-pink-950/30">
                            <Percent className="h-5 w-5 text-primary dark:text-pink-400" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-semibold text-gray-900 dark:text-neutral-100">
                                {resolveLocalized(offer.title, lang)}
                              </p>
                              <span className="rounded-md bg-primary/10 dark:bg-pink-900/30 px-2 py-0.5 text-xs font-bold tracking-wide text-primary dark:text-pink-300">
                                {offer.code}
                              </span>
                              {isFirstOrderOffer(offer) && (
                                <span className="inline-flex items-center gap-1 rounded-md bg-green-100 px-2 py-0.5 text-xs font-bold text-green-700 dark:bg-green-900/40 dark:text-green-300">
                                  <Gift className="h-3 w-3" />
                                  {t("firstOrderBadge")}
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-sm text-gray-500 dark:text-neutral-400 line-clamp-2">
                              {resolveLocalized(offer.description, lang)}
                            </p>
                            <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-gray-400 dark:text-neutral-500">
                              <span className="font-medium text-primary dark:text-pink-400">
                                {offer.offerType === "BUY_AND_REWARD"
                                  ? t("buyAndRewardSummary")
                                      .replace(
                                        "{buy}",
                                        String(offer.buyAndReward?.buy?.quantity ?? 0),
                                      )
                                      .replace(
                                        "{free}",
                                        String(
                                          offer.buyAndReward?.reward?.quantity ?? 0,
                                        ),
                                      )
                                  : offer.offerType === "FREE_DELIVERY"
                                    ? t("freeDeliveryOffer")
                                    : offer.offerType === "PERCENT"
                                      ? `${offer.discountValue}% off`
                                      : `${offer.discountValue}\u00A0€ off`}
                              </span>
                              {offer.minOrderAmount > 0 && (
                                <span>Min. {offer.minOrderAmount}&nbsp;€</span>
                              )}
                              <span>
                                Expires{" "}
                                {new Date(offer.expiresAt).toLocaleDateString()}
                              </span>
                            </div>

                            {/* Customer-choice offers: the free item is the
                                customer's to pick, and the API will not apply
                                the offer without it. */}
                            {offer.isEligible && rewardOptionsOf(offer) && (
                              <div className="mt-2">
                                <p className="mb-1 text-xs font-semibold text-gray-600 dark:text-neutral-300">
                                  {t("chooseYourFreeItem")}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                  {rewardOptionsOf(offer)!.map((option) => {
                                    const key = rewardOptionKey(option);
                                    const chosen =
                                      rewardChoice?.offerId === offer._id &&
                                      rewardOptionKey(rewardChoice.option) === key;
                                    return (
                                      <button
                                        key={key}
                                        type="button"
                                        onClick={() =>
                                          setRewardChoice({
                                            offerId: offer._id,
                                            option,
                                          })
                                        }
                                        aria-pressed={chosen}
                                        className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                                          chosen
                                            ? "border-primary bg-primary/10 text-primary dark:border-pink-500 dark:bg-pink-950/30 dark:text-pink-300"
                                            : "border-border text-gray-600 hover:border-primary/40 dark:text-neutral-300"
                                        }`}
                                      >
                                        {rewardNames[key] ?? t("freeItem")}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* The applied offer says so instead of offering "Apply" —
                            unless another free item was just picked for it. */}
                        {offer._id === appliedOfferId &&
                        rewardChoice?.offerId !== offer._id ? (
                          <span className="inline-flex shrink-0 items-center gap-1 py-1 text-sm font-semibold text-primary dark:text-pink-400">
                            <CheckCircle className="h-4 w-4" aria-hidden="true" />
                            {t("offerApplied")}
                          </span>
                        ) : (
                          <Button
                            size="sm"
                            onClick={() =>
                              applyOffer(
                                offer,
                                undefined,
                                rewardOptionsOf(offer)
                                  ? (rewardChoice?.offerId === offer._id
                                      ? rewardChoice.option
                                      : undefined)
                                  : undefined,
                              )
                            }
                            disabled={
                              applyingOfferId === offer._id ||
                              // A customer-choice offer cannot be applied until
                              // the customer has chosen: the API refuses it.
                              (Boolean(rewardOptionsOf(offer)) &&
                                rewardChoice?.offerId !== offer._id)
                            }
                            className="shrink-0 font-semibold"
                          >
                            {applyingOfferId === offer._id
                              ? t("applying")
                              : t("apply")}
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {showAddressModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => !switchingAddressId && setShowAddressModal(false)}
          />

          {/* Panel */}
          <div className="relative z-10 flex max-h-[90vh] w-full max-w-lg flex-col rounded-t-2xl border border-border bg-card shadow-2xl sm:rounded-2xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary dark:text-pink-400" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-neutral-50">
                  {t("selectDeliveryAddress")}
                </h3>
              </div>
              <Button
                size="icon-sm"
                variant="secondary"
                aria-label={t("close")}
                onClick={() => !switchingAddressId && setShowAddressModal(false)}
                disabled={!!switchingAddressId}
                className="rounded-full"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 space-y-3 overflow-y-auto px-6 py-4">
              {addressError && (
                <div className="flex items-start gap-3 rounded-lg border border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-950/20 p-3">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500 dark:text-red-400" />
                  <p className="text-sm text-red-650 dark:text-red-400">{addressError}</p>
                </div>
              )}

              {addresses.map((addr) => {
                const isSwitching = switchingAddressId === addr._id;
                const type = normalizeAddressType(addr.addressType);
                const TypeIcon =
                  type === "OFFICE"
                    ? Briefcase
                    : type === "HOME"
                      ? Home
                      : type === "CURRENT_LOCATION"
                        ? Navigation
                        : MapPin;
                return (
                  <button
                    key={addr._id}
                    onClick={() => selectAddress(addr)}
                    disabled={!!switchingAddressId}
                    className={`focus-ring flex w-full items-start gap-3 rounded-xl border p-4 text-left transition disabled:cursor-not-allowed ${
                      addr.isActive
                        ? "border-primary dark:border-pink-500 bg-primary/5 dark:bg-pink-950/20"
                        : "border-border hover:border-primary/30 dark:hover:border-pink-700 hover:bg-gray-50 dark:hover:bg-neutral-800/50"
                    } ${switchingAddressId && !isSwitching ? "opacity-50" : ""}`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 dark:bg-pink-950/40">
                      <TypeIcon className="h-5 w-5 text-primary dark:text-pink-400" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-neutral-400">
                          {addressTypeLabel(t, addr.addressType, addr.customAddressType)}
                        </span>
                        {addr.isActive && (
                          <span className="rounded bg-primary px-1.5 py-0.5 text-xs font-bold uppercase tracking-wide text-white">
                            {t("active")}
                          </span>
                        )}
                      </div>
                      {/* Same two-line format as the navbar dropdown and the
                          manage-addresses list. This is the last screen before
                          payment, so it is the worst place to show a partial
                          address — the apartment and country used to be
                          dropped here and the postal code came after the city. */}
                      <p className="mt-0.5 font-semibold break-words text-gray-900 dark:text-neutral-50">
                        {formatAddressLine1(addr)}
                      </p>
                      <p className="text-sm break-words text-gray-500 dark:text-neutral-400">
                        {formatAddressLine2(addr)}
                      </p>
                    </div>
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center self-center">
                      {isSwitching ? (
                        <Loader2 className="h-4 w-4 animate-spin text-primary dark:text-pink-400" />
                      ) : (
                        addr.isActive && (
                          <CheckCircle className="h-5 w-5 text-primary dark:text-pink-400" />
                        )
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Footer — add new address */}
            <div className="border-t border-border px-6 py-4">
              <Button
                variant="outline"
                onClick={() => router.push("/add-address")}
                disabled={!!switchingAddressId}
                className="w-full gap-2 border-dashed border-primary/30 bg-primary/5 font-semibold text-primary hover:bg-primary/10 dark:border-pink-850/40 dark:bg-pink-950/10 dark:hover:bg-pink-950/25"
              >
                <Plus className="h-4 w-4" />
                {t("addNewAddress")}
              </Button>
            </div>
          </div>
        </div>
      )}
      {showSupportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowSupportModal(false)}
          />

          {/* Panel */}
          <div className="relative z-10 w-full max-w-sm mx-4 rounded-2xl bg-card border border-border shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between bg-linear-to-r from-primary to-primary-hover px-6 py-4">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
                  <AlertCircle className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  {t("contactSupport")}
                </h3>
              </div>
              <Button
                size="icon-sm"
                variant="ghost"
                aria-label={t("close")}
                onClick={() => setShowSupportModal(false)}
                className="rounded-full bg-white/20 text-white hover:bg-white/30 hover:text-white"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Body */}
            <div className="px-6 py-6 space-y-4">
              <p className="text-sm text-gray-500 dark:text-neutral-400 text-center">
                {t("needHelpWithOrder")}
              </p>

              {/* Email */}
              <a
                href="mailto:contact@deligo.pt"
                className="flex items-center gap-4 rounded-xl border border-border bg-gray-50 dark:bg-neutral-900/60 p-4 transition hover:bg-primary/5 dark:hover:bg-pink-950/20 hover:border-primary/20 dark:hover:border-pink-850 group"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 dark:bg-pink-950/40 group-hover:bg-primary/20 dark:group-hover:bg-pink-900 transition">
                  <svg
                    className="h-5 w-5 text-primary dark:text-pink-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-gray-400 dark:text-neutral-500">
                    {t("email")}
                  </p>
                  <p className="font-semibold text-gray-800 dark:text-neutral-200 group-hover:text-primary dark:group-hover:text-pink-400 transition">
                    contact@deligo.pt
                  </p>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:+351932164451"
                className="flex items-center gap-4 rounded-xl border border-border bg-gray-50 dark:bg-neutral-900/60 p-4 transition hover:bg-primary/5 dark:hover:bg-pink-950/20 hover:border-primary/20 dark:hover:border-pink-850 group"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 dark:bg-pink-950/40 group-hover:bg-primary/20 dark:group-hover:bg-pink-900 transition">
                  <svg
                    className="h-5 w-5 text-primary dark:text-pink-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-gray-400 dark:text-neutral-500">
                    {t("phone")}
                  </p>
                  <p className="font-semibold text-gray-800 dark:text-neutral-200 group-hover:text-primary dark:group-hover:text-pink-400 transition">
                    +351 932 164 451
                  </p>
                </div>
              </a>
            </div>

            {/* Footer */}
            <div className="border-t border-border px-6 py-4 bg-gray-50 dark:bg-neutral-900/80">
              <Button
                variant="secondary"
                onClick={() => setShowSupportModal(false)}
                className="w-full font-semibold"
              >
                {t("cancel")}
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
