/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  Bike,
  Check,
  CheckCheck,
  CheckCircle,
  CheckSquare,
  Clock,
  Download,
  Headphones,
  Loader2,
  MapPin,
  Navigation,
  Phone,
  ReceiptEuro,
  ShoppingBag,
  Utensils,
  XCircle,
  CalendarClock,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { apiClient, getApiErrorMessage } from "@/lib/apiClient";
import { downloadInvoice, extractBlobErrorMessage } from "@/lib/invoice";
import Link from "next/link";
import { useTranslation } from "@/hooks/useTranslation";
import {
  getDeliveryVat,
  getServiceChargeGross,
  getServiceChargeVat,
} from "@/lib/vat";
import {
  canCancelOrder,
  getRefundState,
  isOrderFinished,
  isTerminatedStatus,
} from "@/lib/refund";
import {
  getTerminalReason,
  getTimelineStepIndex,
  getTimelineStepKeys,
  isPickupOrder,
  toTimelineStatus,
} from "@/lib/orderTimeline";
import { getPaymentStatusDisplay } from "@/lib/paymentStatus";
import { getScheduledWindow, isAwaitingRelease, isCompletedStatus } from "@/lib/orderStatus";
import { formatScheduledWindow } from "@/lib/storeStatusText";
import { msUntil } from "@/lib/serverClock";
import { getOrderStatusLabel, humanizeStatus } from "@/lib/orderStatusLabel";
import { useInvalidateOrders } from "@/hooks/queries/useOrders";
import { useVendor, useVendorsCustomer } from "@/hooks/queries/useVendors";
import { formatAddressFull } from "@/lib/addressFormat";
import { toTelHref } from "@/lib/phone";
import { getVendorDisplayName } from "@/lib/vendorName";
import { useVendorCardTitle } from "@/hooks/useVendorCardTitle";
import { vendorRouteId } from "@/lib/vendorId";
import { formatPickupMoment } from "@/lib/pickupTime";
import OrderMap from "./OrderMap/OrderMap";
import OrderStatusAnimation from "./OrderStatusAnimation";
import { addonLineDeposit, lineDeposit, orderDepositTotal } from "@/lib/sdr";
import { resolveAddonName } from "@/lib/cart";
import { deliveryBreakdown, smallOrderFeeBreakdown, subtotalBreakdown } from "@/lib/vatBreakdown";
import { smallOrderFeeGross } from "@/lib/smallOrderFee";
import VatInfoButton from "@/components/shared/VatInfoButton";
import DeliveryCodeCard from "./DeliveryCodeCard";
import PickupCodeCard from "./PickupCodeCard";
import PickupLocationCard from "./PickupLocationCard";
import RefundBanner from "./RefundBanner";
import CancelOrderDialog from "../CancelOrderDialog";
import RiderChatButton from "../RiderChat/RiderChatButton";
import { useSocket } from "@/providers/SocketProvider";
import type { ChatEventBase } from "@/lib/orderChat";
import { Button } from "@/components/ui/button";
import { formatEuro } from "@/lib/currency";
import { isFirstOrderApplied } from "@/lib/firstOrderOffer";


// A live order changes minute to minute, so it is worth watching closely. A
// pending refund settles over days — polling that at 5s would be thousands of
// requests to catch one field flip, so it drops to a background cadence.
const LIVE_POLL_MS = 5000;
const REFUND_POLL_MS = 30000;
// A scheduled order waiting for release changes rarely: once a minute, then
// every 15 s from 30 min before its slot (when release gets close).
const SCHEDULED_POLL_MS = 60_000;
const SCHEDULED_SOON_POLL_MS = 15_000;
const SCHEDULED_SOON_WINDOW_MS = 30 * 60_000;

// Caption above a single field inside a card — smaller and fainter than the
// card's own heading caption, so the two read as a hierarchy rather than
// competing for the same line.
const FIELD_LABEL_CLASS =
  "text-xs font-bold uppercase tracking-wider text-muted-foreground dark:text-neutral-500";

// Copy and icon for every step the timeline can show. Which of these actually
// appear — and in what order — is `getTimelineStepKeys`'s call, so that a
// rejected order does not display the steps it never reached.
const STEP_PRESENTATION: Record<
  string,
  { labelKey: string; descriptionKey: string; icon: typeof Check }
> = {
  // A booked order before release. Its line is the slot, filled in by
  // `getOrderStep`; `scheduled` is only the fallback without one.
  SCHEDULED: {
    labelKey: "orderScheduledStep",
    descriptionKey: "scheduled",
    icon: CalendarClock,
  },
  PENDING: {
    labelKey: "orderPending",
    descriptionKey: "waitingRestaurantResponse",
    icon: Check,
  },
  ACCEPTED: {
    labelKey: "orderAccepted",
    descriptionKey: "restaurantAcceptedOrder",
    icon: CheckCircle,
  },
  PREPARING: {
    labelKey: "preparing",
    descriptionKey: "restaurantPreparingMeal",
    icon: Utensils,
  },
  READY_FOR_PICKUP: {
    labelKey: "readyForPickup",
    descriptionKey: "orderReadyForPickup",
    icon: CheckSquare,
  },
  PICKED_UP: {
    labelKey: "pickedUp",
    descriptionKey: "riderPickedUpOrder",
    icon: Bike,
  },
  ON_THE_WAY: {
    labelKey: "onTheWay",
    descriptionKey: "riderHeadingLocation",
    icon: Navigation,
  },
  DELIVERED: {
    labelKey: "delivered",
    descriptionKey: "orderDelivered",
    icon: CheckCheck,
  },
  // The self-pickup ending, set when the vendor verifies the code at the
  // counter. Distinct from `PICKED_UP` above, which is a rider leaving the
  // restaurant.
  PICKED_UP_BY_CUSTOMER: {
    labelKey: "orderCollected",
    descriptionKey: "orderCollectedDescription",
    icon: CheckCheck,
  },
  REJECTED: {
    labelKey: "rejected",
    descriptionKey: "orderWasRejected",
    icon: XCircle,
  },
  CANCELLED: {
    labelKey: "cancelled",
    descriptionKey: "orderWasCancelled",
    icon: XCircle,
  },
};

// `humanizeStatus` is the last-resort label for a status this build has no copy
// for. `getTimelineStepKeys` appends a pickup order's own status when it falls
// outside the known progression, so without it `STEP_PRESENTATION[key]` would be
// undefined and this page would crash on the customer whose order just
// completed — the worst possible moment. It moved to `lib/orderStatusLabel` when
// the notification header needed the same fallback.

// `terminalNote` is the vendor's own reason for a rejection/cancellation, which
// the API requires them to give — it replaces the generic description on the
// terminal step, the way the app shows it.
function getOrderStep(
  order: any,
  t: (key: string) => string,
  terminalNote: string | null,
  isPickup: boolean,
  /** "Hoje 21:00–21:30" for a scheduled order, "" otherwise. */
  scheduledLabel = "",
) {
  return getTimelineStepKeys(order).map((key) => {
    const presentation = STEP_PRESENTATION[key];
    const isTerminal = isTerminatedStatus(key);

    if (!presentation) {
      return {
        key,
        label: humanizeStatus(key),
        description: isTerminal && terminalNote ? terminalNote : "",
        icon: Check,
      };
    }

    // `READY_FOR_PICKUP` means two different things depending on who is
    // collecting. For a delivery order it is about the rider; for a pickup
    // order it is the customer's cue to walk in, so it gets its own line.
    const descriptionKey =
      isPickup && key === "READY_FOR_PICKUP"
        ? "readyForPickupSelf"
        : presentation.descriptionKey;

    if (key === "SCHEDULED" && scheduledLabel) {
      return {
        key,
        label: t(presentation.labelKey),
        description: t("scheduledFor").replace("{slot}", scheduledLabel),
        icon: presentation.icon,
      };
    }

    return {
      key,
      label: t(presentation.labelKey),
      description: isTerminal && terminalNote ? terminalNote : t(descriptionKey),
      icon: presentation.icon,
    };
  });
}

export default function TrackOrder() {
  const { t, i18n, langVersion } = useTranslation();
  const lang = i18n.language;
  const { orderId } = useParams<{ orderId: string }>();

  /**
   * The vendor list, read here only for a pickup order's store address.
   *
   * It has to come from this list rather than the order: a pickup order carries
   * no `deliveryAddress`, no `pickupAddress`, and its embedded `vendorId` has
   * `businessDetails` but no `businessLocation`. Without this lookup every
   * coordinate on the page is undefined — which is how the map ended up
   * centring pickup orders on a hardcoded point in rural Bangladesh.
   *
   * Called unconditionally and up here with the other hooks, not beside the
   * pickup branch further down: this component returns early while the order is
   * loading, and a hook after that return would change hook order between
   * renders. It is the same cached query the cart and checkout already use, so
   * for a delivery order it costs a cache read and nothing else.
   */
  const { data: vendorList = [] } = useVendorsCustomer<any>();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [maxStatusIndex, setMaxStatusIndex] = useState(0);
  const [downloadingInvoice, setDownloadingInvoice] = useState(false);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const invalidateOrders = useInvalidateOrders();
  // The status the last poll saw, to notice the moment the order completes.
  const lastStatusRef = useRef<string | null>(null);
  /** Re-read the order now, outside the poll (set by the polling effect). */
  const fetchNowRef = useRef<(() => void) | null>(null);

  /**
   * The store's record in the cached vendor list — a pickup order's address.
   *
   * Derived up here with the hooks rather than beside its use further down,
   * because the query below is gated on the result and this component returns
   * early while the order loads. Safe against a null `order`: `isPickupOrder`
   * answers false for one, which short-circuits the lookup — without that the
   * `_id === undefined` half of the match would find the first vendor in the
   * list and claim it as this order's store.
   */
  const isPickup = isPickupOrder(order);
  const storeVendor = isPickup
    ? vendorList.find(
        (v: any) =>
          vendorRouteId(v) === vendorRouteId(order?.vendorId) ||
          v.userId === order?.vendorId?.userId,
      ) ?? null
    : null;

  /**
   * The vendor's own record — now a fallback, and usually not fetched at all.
   *
   * This used to be unconditional, because it was the only source of the shop's
   * `contactNumber`: `GET /orders/:id` populated `vendorId` with the name and
   * `businessDetails` and stopped there. **The backend has since added
   * `contactNumber` to that populate** (verified on both `/orders` and
   * `/orders/:orderId`, present on all 39 orders on the test account), so the
   * phone now comes off the order and this request is no longer needed for it.
   *
   * What it still answers is `businessLocation`, which the order populate does
   * *not* carry — but the vendor list does, for every vendor, and that list is
   * already cached and shared with the cart and checkout. So this is reduced to
   * what it was always meant to be: the backstop for when the list (capped at
   * 100 vendors) doesn't have the store, which would otherwise leave a
   * collecting customer with no address at all.
   *
   * Net effect: a delivery order makes **zero** requests here, and so does a
   * pickup order whose store is in the list — which is every one of them today.
   *
   * Keyed on the store's Mongo id. It was keyed on `userId` ("V-…") until
   * 24 Sep 2026, when the vendor routes swapped which id they take — a `V-…`
   * now answers 400, which would have left a collecting customer with no
   * address exactly when the list did not have their store. See
   * `lib/vendorId.ts`.
   */
  const orderVendorId = vendorRouteId(order?.vendorId);
  const { data: vendorDetail } = useVendor<any>(orderVendorId, {
    enabled: isPickup && !storeVendor?.businessLocation,
  });

  // What this order's store is called — a branch by its own name. Declared up
  // here, before the loading/error returns, because it is a hook; `/orders`
  // sends the store's `userId` but not `branchName`, so a branch order looks
  // it up once (`useVendorCardTitle`).
  const storeTitle = useVendorCardTitle(
    order?.vendorId && typeof order.vendorId === "object" ? order.vendorId : null,
  );

  const handleDownloadInvoice = async () => {
    if (downloadingInvoice || !order?.orderId) return;
    setDownloadingInvoice(true);
    try {
      await downloadInvoice(
        order.orderId,
        t,
        storeTitle.title || getVendorDisplayName(order.vendorId) || undefined,
      );
      toast.success(t("invoiceDownloaded"));
    } catch (error) {
      toast.error(await extractBlobErrorMessage(error, t("invoiceDownloadFailed")));
    } finally {
      setDownloadingInvoice(false);
    }
  };

  useEffect(() => {
    if (!orderId) return;

    const fetchOrder = async (isInitial = false) => {
      try {
        const res = await apiClient.get(`/orders/${orderId}`);
        const orderData = res.data.data;
        setOrder(orderData);

        // The order just completed while the customer watched: refresh the
        // orders cache, which includes the rating pop-up's view
        // (`OrderRatingPrompt`), so it asks for feedback now and not on its
        // next 30s check. Only on a change seen here, never on the first load.
        if (
          !isInitial &&
          isCompletedStatus(orderData?.orderStatus) &&
          !isCompletedStatus(lastStatusRef.current)
        ) {
          void invalidateOrders();
        }
        lastStatusRef.current = orderData?.orderStatus ?? null;

        if (orderData) {
          const idx = getTimelineStepIndex(orderData);
          // The timeline shortens the moment an order is rejected, so a max
          // carried over from the live path can point past the last step —
          // clamp, or nothing renders as current.
          const lastIdx = getTimelineStepKeys(orderData).length - 1;
          if (isInitial) {
            setMaxStatusIndex(idx);
          } else {
            setMaxStatusIndex((prevMax) => Math.min(Math.max(prevMax, idx), lastIdx));
          }
        }

        // An order is finished only when no money is still owed back. A
        // rejected order mid-refund is NOT finished: `orderStatus` has stopped
        // moving, but `paymentStatus` has not — stopping here would freeze the
        // banner on "Refund In Progress" until the customer reloaded the page.
        if (orderData) {
          if (isOrderFinished(orderData)) {
            stopped = true;
            stopPolling();
          } else {
            const refund = getRefundState(orderData);
            const refundPending = refund === "in_progress" || refund === "processing";
            const slot = getScheduledWindow(orderData);
            if (refundPending) {
              setPollDelay(REFUND_POLL_MS);
            } else if (isAwaitingRelease(orderData.orderStatus)) {
              const untilSlot = slot ? msUntil(slot.start) : null;
              setPollDelay(
                untilSlot !== null && untilSlot <= SCHEDULED_SOON_WINDOW_MS
                  ? SCHEDULED_SOON_POLL_MS
                  : SCHEDULED_POLL_MS,
              );
            } else {
              setPollDelay(LIVE_POLL_MS);
            }
          }
        }
      } catch (err: any) {
        if (isInitial) {
          setError(getApiErrorMessage(err, "Failed to load order"));
        }
      } finally {
        if (isInitial) {
          setLoading(false);
        }
      }
    };

    // Poll for live updates, but ONLY while the tab is visible (a backgrounded
    // tracking tab makes zero requests), and stop entirely once the order is
    // finished — which now includes "and the refund has settled".
    let stopped = false;
    let currentDelay = LIVE_POLL_MS;

    const startPolling = () => {
      if (stopped || intervalRef.current) return;
      intervalRef.current = setInterval(() => fetchOrder(false), currentDelay);
    };
    const stopPolling = () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
    /** Change cadence, re-arming the timer only if it is currently running —
     *  a hidden tab must stay silent. */
    const setPollDelay = (delay: number) => {
      if (delay === currentDelay) return;
      currentDelay = delay;
      if (intervalRef.current) {
        stopPolling();
        startPolling();
      }
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && !stopped) {
        fetchOrder(false);
        startPolling();
      } else {
        stopPolling();
      }
    };

    fetchNowRef.current = () => {
      if (!stopped) void fetchOrder(false);
    };

    // Initial fetch to load page content immediately
    fetchOrder(true);
    if (document.visibilityState === "visible") startPolling();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      fetchNowRef.current = null;
      stopPolling();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
    // langVersion: re-fetch the order in the new language (keeps the current
    // order on screen since loading only toggles on the initial load).
  }, [orderId, langVersion, invalidateOrders]);

  // The rider chat opening or closing means the order moved (a rider was
  // assigned, or the order was delivered / cancelled): re-read it at once, so
  // the timeline and the rider card change together with the chat instead of
  // up to one poll later.
  const { socket } = useSocket();
  const mongoId = order?._id as string | undefined;
  useEffect(() => {
    if (!socket || !mongoId) return;
    const onChatChanged = (event: ChatEventBase) => {
      if (event?.orderId === mongoId) fetchNowRef.current?.();
    };
    socket.on("order-chat:closed", onChatChanged);
    socket.on("order-chat:activated", onChatChanged);
    return () => {
      socket.off("order-chat:closed", onChatChanged);
      socket.off("order-chat:activated", onChatChanged);
    };
  }, [socket, mongoId]);

  // Animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-10");
          }
        });
      },
      { threshold: 0.1 },
    );
    document.querySelectorAll(".bento-card").forEach((card) => {
      card.classList.add(
        "transition-all",
        "duration-700",
        "opacity-0",
        "translate-y-10",
      );
      observer.observe(card);
    });
    return () => observer.disconnect();
  }, [order]);

  if (loading) {
    return (
      <main className="bg-[#f8f9fa] dark:bg-neutral-950 text-foreground dark:text-neutral-100 min-h-screen font-sans overflow-x-hidden transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 md:px-16 py-8 mb-16">
          <div className="animate-pulse space-y-6">
            <div className="h-100 bg-gray-200 dark:bg-neutral-800 rounded-4xl" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-32 bg-gray-200 dark:bg-neutral-800 rounded-3xl" />
              <div className="h-32 bg-gray-200 dark:bg-neutral-800 rounded-3xl" />
            </div>
            <div className="h-64 bg-gray-200 dark:bg-neutral-800 rounded-3xl" />
          </div>
        </div>
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="bg-[#f8f9fa] dark:bg-neutral-950 text-foreground dark:text-neutral-100 min-h-screen font-sans overflow-x-hidden transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 md:px-16 py-8 mb-16 text-center">
          <p className="text-red-500 dark:text-red-400">{error || "Order not found"}</p>
        </div>
      </main>
    );
  }

  // The shop's name, falling back to the owner's only if it has none — see
  // `getVendorDisplayName`. This read `name` directly, which is the *owner*, so
  // the Restaurant card below headed a Leopold order with the person who runs
  // it. The pickup card a few lines down already had the priority right.
  const vendorName = storeTitle.title || getVendorDisplayName(order.vendorId);

  /* `useVendor` holds the previous vendor's record while a new one loads, so it
     is trusted only once it is demonstrably about THIS order's vendor. Without
     the check, moving between two orders could print one shop's address under
     another shop's name for a frame. */
  const orderVendor =
    vendorDetail && vendorRouteId(vendorDetail) === orderVendorId
      ? vendorDetail
      : null;

  /* The list is the preferred source for the address because it is already
     cached — it paints with the rest of the page rather than after a second
     round trip. The detail record backs it up: the list is capped at 100
     vendors, and one falling off the end left a collecting customer with no
     address at all. */
  const storeLocation =
    storeVendor?.businessLocation ?? orderVendor?.businessLocation ?? null;

  /* Straight off the order — the populate carries `contactNumber` as of
     2026-08-15, which is what retired the extra vendor request above. Trimmed
     because the field is free text; `toTelHref` decides separately whether it
     can actually be dialled. */
  const vendorPhone: string | null =
    order.vendorId?.contactNumber?.trim() || null;
  const vendorPhoneHref = toTelHref(vendorPhone);

  // Delivery address
  const deliveryAddress = order.deliveryAddress;
  const addressString = [
    deliveryAddress?.street,
    deliveryAddress?.city,
    deliveryAddress?.state,
    deliveryAddress?.country,
    deliveryAddress?.postalCode,
  ]
    .filter(Boolean)
    .join(", ");

  // Restaurant address – dynamic based on pickupAddress or order status
  const pickupAddress = order.pickupAddress;
  const restaurantAddress = pickupAddress
    ? [
      pickupAddress.street,
      pickupAddress.city,
      pickupAddress.state,
      pickupAddress.country,
      pickupAddress.postalCode,
    ]
      .filter(Boolean)
      .join(", ")
    : order.orderStatus === "PENDING"
      ? t("restaurantAddressPending")
      : t("restaurantAddressComingSoon");

  // Order items and calculations
  const items = order.items || [];
  const totalItems = items.reduce(
    (sum: number, item: any) => sum + (item.itemSummary?.quantity || 0),
    0,
  );
  const payout = order.payoutSummary || {};
  const calc = order.orderCalculation || {};
  const grandTotal = payout.grandTotal || 0;
  // What the customer paid for the items — NOT payoutSummary.vendor.earnings*,
  // which is the restaurant's net take after commission and would neither
  // reconcile with the total nor be any of the customer's business.
  const totalOriginalPrice = calc.totalOriginalPrice || 0;
  const productDiscount = calc.totalProductDiscount || 0;
  const subtotal = totalOriginalPrice - productDiscount;
  // `serviceCharge` arrives net; the total charges it with VAT, which the
  // backend reports as `serviceChargeVatAmount`.
  const serviceCharge = getServiceChargeGross(calc);
  // Through the shared helper rather than reading `serviceChargeVatAmount`
  // directly: `getServiceChargeGross` falls back to the standard rate when that
  // field is absent, and a caption without the same fallback would print "incl.
  // VAT €0.00" beside a gross figure that plainly contains some.
  const serviceChargeVat = getServiceChargeVat(calc);
  const offerDiscount = calc.totalOfferDiscount || 0;
  // Labelled "Welcome offer" when the order says so (same `offer` shape as
  // the checkout; not yet seen on a real order, so absent = ordinary label).
  const isWelcomeOffer =
    order.offer?.isApplied === true && isFirstOrderApplied(order.offer?.offerApplied);
  const deliveryFee = order.delivery?.totalDeliveryCharge || 0;
  // Free delivery: the order keeps the checkout's `delivery.discount` (seen on
  // real orders 20–21 Dec 2026). `totalDeliveryCharge` stays the full fee and
  // `grandTotal` already has the discount taken off.
  const deliveryDiscount = isPickup ? 0 : Math.max(0, Number(order.delivery?.discount?.total) || 0);
  const deliveryAfterDiscount = Math.max(0, deliveryFee - deliveryDiscount);
  const deliveryVat = getDeliveryVat(order.delivery || {});
  // Container deposit (SDR), copied from the checkout when the order was
  // placed. Already inside `grandTotal`: a row of its own, never added again.
  const depositTotal = orderDepositTotal(order);
  // VAT embedded in the items subtotal — shown inline on the subtotal row,
  // matching the app, rather than as a standalone line.
  const subtotalVat = calc.totalTaxAmount || 0;
  // The service fee is shown inside the Subtotal, matching the payment page
  // (27 Oct 2026): the Subtotal ⓘ breaks it out (net + VAT).
  const subtotalShown = subtotal + serviceCharge;
  const subtotalShownVat = subtotalVat + serviceChargeVat;
  // The two ⓘ, from the order's own saved figures so they match the charge.
  const vatBreakdown = subtotalBreakdown({
    items,
    lang: lang === "pt" ? "pt" : "en",
    t,
    service: { gross: serviceCharge, vat: serviceChargeVat, rate: calc.serviceChargeVatRate },
    voucherDiscount: offerDiscount,
    pageSubtotal: subtotalShown,
  });
  const deliveryInfo = deliveryBreakdown({ delivery: order.delivery || {}, t });
  // Copied onto the order when it was placed; a later settings change never
  // alters it (guide §3). Already inside `grandTotal`.
  const smallOrderFee = smallOrderFeeGross(calc);
  const smallOrderFeeVat = calc.smallOrderFeeTax || 0;
  const smallOrderFeeInfo = smallOrderFeeBreakdown({ calc, t });

  // The booked slot is the promise for a scheduled order (guide §5). The
  // internal `scheduledReleaseAt` / `scheduledDispatchAt` are never shown.
  const scheduledWindow = getScheduledWindow(order);
  const scheduledLabel = scheduledWindow
    ? formatScheduledWindow(scheduledWindow, t, lang === "pt" ? "pt" : "en")
    : "";
  const showScheduledSlot =
    !!scheduledLabel && !isOrderFinished(order) && !isTerminatedStatus(order.orderStatus);
  const steps = getOrderStep(order, t, getTerminalReason(order), isPickup, scheduledLabel);
  // The order's own step, with the same label and line (and a vendor's
  // rejection reason) the timeline shows. Not the last step: a delivery
  // timeline always runs to DELIVERED. The dispatch statuses between PREPARING
  // and a rider accepting are not timeline steps, so they get their own line.
  const currentStatus = toTimelineStatus(order.orderStatus);
  const currentStep = steps.find((step) => step.key === currentStatus);
  const findingRider = currentStatus === "AWAITING_PARTNER" || currentStatus === "DISPATCHING";
  const animationLabel = findingRider
    ? t("findingRider")
    : STEP_PRESENTATION[currentStatus] && currentStep
      ? currentStep.label
      : // A status with no step copy (e.g. NO_SHOW → "Not collected").
        (getOrderStatusLabel(order.orderStatus, t) ?? "");
  const animationDescription = findingRider
    ? t("findingRiderDescription")
    : (currentStep?.description ?? "");

  // The live map only while the rider is moving and we know where they are;
  // every other moment shows the status animation (17 Oct 2026). Until the
  // rider's first location arrives, PICKED_UP / ON_THE_WAY show the "on the
  // way" animation rather than an empty map.
  const riderLatitude = order.deliveryPartnerId?.currentSessionLocation?.coordinates?.[1];
  const riderLongitude = order.deliveryPartnerId?.currentSessionLocation?.coordinates?.[0];
  const riderMoving = currentStatus === "PICKED_UP" || currentStatus === "ON_THE_WAY";
  const showLiveMap =
    riderMoving && typeof riderLatitude === "number" && typeof riderLongitude === "number";
  const statusAnimation = (
    <OrderStatusAnimation
      status={order.orderStatus}
      label={animationLabel}
      description={animationDescription}
    />
  );

  // Derived from the payment fields, not `orderStatus` — a refund moves
  // `paymentStatus`/`isPaid` while the order stays REJECTED/CANCELED.
  const refundState = getRefundState(order);
  const paymentStatusDisplay = getPaymentStatusDisplay(order.paymentStatus);

  return (
    <main className="bg-[#f8f9fa] dark:bg-neutral-950 text-foreground dark:text-neutral-100 min-h-screen font-sans overflow-x-hidden transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 md:px-16 py-8 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Above the map, not instead of it: the right column is a fixed
                min-h-175 timeline, so dropping the map would leave the grid
                badly lopsided on desktop. Renders nothing unless a refund is
                actually owed. */}
            <RefundBanner
              state={refundState}
              amount={formatEuro(order.payoutSummary?.grandTotal ?? 0)}
            />

            {/* The slot is the promise: no countdown or ETA for a booked
                order. A delivery can come early (early dispatch), so that
                is said rather than an exact time promised. */}
            {showScheduledSlot && (
              <div
                role="status"
                className="flex items-start gap-4 rounded-3xl border border-transparent border-l-4 border-l-primary bg-card p-6 shadow-md dark:border-neutral-800 dark:border-l-primary"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/20 dark:bg-pink-950/30">
                  <CalendarClock className="h-6 w-6 text-primary dark:text-pink-400" />
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="text-xs font-semibold text-muted-foreground dark:text-neutral-400">
                    {t("scheduledForLabel")}
                  </p>
                  <h3 className="text-xl font-bold text-foreground wrap-break-word dark:text-neutral-50">
                    {scheduledLabel}
                  </h3>
                  <p className="text-sm font-semibold text-muted-foreground dark:text-neutral-400">
                    {t(isPickup ? "scheduledPickupReady" : "scheduledMayArriveEarly")}
                  </p>
                </div>
              </div>
            )}

            {/* The map draws a restaurant→customer route and follows a rider
                along it — neither of which a self-pickup order has. Fed the
                undefined coordinates such an order carries, it silently fell
                back to a hardcoded default and centred the view on the wrong
                continent. Pickup gets the code and the shop's location
                instead: the two things a collecting customer needs. */}
            {isPickup ? (
              <>
                {statusAnimation}
                {order.pickup?.code && (
                  <PickupCodeCard
                    code={order.pickup.code}
                    isReady={order.orderStatus === "READY_FOR_PICKUP"}
                  />
                )}
                <PickupLocationCard
                  storeName={vendorName || t("restaurant")}
                  location={storeLocation}
                />
              </>
            ) : !showLiveMap ? (
              statusAnimation
            ) : (
              <OrderMap
                orderStatus={order.orderStatus}
                pickupLatitude={order.pickupAddress?.latitude}
                pickupLongitude={order.pickupAddress?.longitude}
                pickupAddress={restaurantAddress}
                deliveryLatitude={deliveryAddress?.latitude}
                deliveryLongitude={deliveryAddress?.longitude}
                deliveryAddress={addressString}
                riderLatitude={riderLatitude}
                riderLongitude={riderLongitude}
                riderName={order.deliveryPartnerId ? `${order.deliveryPartnerId.name?.firstName || ""} ${order.deliveryPartnerId.name?.lastName || ""}` : ""}
                etaMinutes={order.delivery?.estimatedTime}
              />
            )}

            {/* The code the rider types in to complete the delivery — the
                delivery-side twin of the pickup code above.

                Gated on the field, not on `orderStatus`, and both halves
                matter. `deliveryOtp.generatedAt` is stamped at `PICKED_UP`,
                one status before `ON_THE_WAY`, so a status check would hide
                the code while the rider is leaving the restaurant. And
                `verifiedAt` lands in the same response that carries
                `DELIVERED`, so this clears itself on the same five-second poll
                that completes the order — a spent code never lingers on a
                delivered order for somebody to read out.

                Inside the delivery branch's sibling rather than the ternary
                itself: a pickup order has no rider and never reaches this. */}
            {!isPickup && order.deliveryOtp?.code && !order.deliveryOtp?.verifiedAt && (
              <DeliveryCodeCard code={order.deliveryOtp.code} />
            )}

            {/* Rider Details Card (Dynamic Live view).
                Phase 12 took two animations off this block: an entrance fade on
                the card and a spring scale on the rider photo. They were spelled
                `animate-fadeIn` and `animate-scaleIn`, which is why §11's
                "no motion in cart, payment or orders" assertion had never seen
                them — it only matched `motion-*` and `reveal-group`. This page
                is where someone checks what they are being charged and where
                their food is; the denylist means it, so it applies here too. */}
            {order.deliveryPartnerId && (() => {
              const rider = order.deliveryPartnerId;
              const riderName = `${rider.name?.firstName || ""} ${rider.name?.lastName || ""}`.trim();
              const riderPhone: string | undefined = rider.contactNumber || undefined;
              const telHref = riderPhone ? toTelHref(riderPhone) : null;
              const delivered = order.orderStatus === "DELIVERED";
              return (
                <div className="@container bg-card rounded-3xl shadow-md p-4 sm:p-6 border border-transparent dark:border-neutral-800 border-l-4 dark:border-l-4 border-[#008080] transition-all duration-500 hover:shadow-lg">
                  {/* Who: photo, name and status, with the whole width so the
                      status reads on one line. */}
                  <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                    <div className="relative h-14 w-14 sm:h-16 sm:w-16 rounded-full overflow-hidden border-2 border-[#008080] bg-gray-100 dark:bg-neutral-950 shrink-0">
                      {rider.profilePhoto ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={rider.profilePhoto} alt="Rider" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#e0f2f1] dark:bg-teal-950/20 text-[#008080]">
                          <Bike className="w-8 h-8" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-xs font-bold text-muted-foreground dark:text-neutral-400 tracking-wide uppercase">
                        {t("yourRider") || "Your Rider"}
                      </p>
                      <h3 className="truncate text-xl font-extrabold text-foreground dark:text-neutral-50">{riderName}</h3>
                      <p className="flex items-start gap-2 text-sm font-semibold leading-5 text-muted-foreground dark:text-neutral-400">
                        <span aria-hidden className="flex h-5 shrink-0 items-center">
                          <span className={`h-2 w-2 rounded-full ${delivered ? "bg-teal-700 dark:bg-teal-400" : "bg-green-500 animate-pulse"}`} />
                        </span>
                        {delivered
                          ? t("orderHasBeenDelivered")
                          : order.orderStatus === "ON_THE_WAY" || order.orderStatus === "PICKED_UP"
                          ? t("riderIsHeadingToYourLocation")
                          : t("riderAssigned")}
                      </p>
                    </div>
                  </div>

                  {/* How to reach them: the number, then call and chat on one
                      row. Laid out by the card's own width (a container query):
                      the card is full width on a tablet but sits in the narrow
                      left column at 1024 px. In a narrow card the number goes
                      above the buttons; in a phone-sized one the call button
                      is the round icon alone, so both fit at 320 px. The chat button decides for itself
                      whether to show (it follows the backend's room — see
                      `RiderChatButton`), so it is always mounted here. */}
                  <div className="mt-4 flex flex-col gap-4 border-t border-border pt-4 @xl:flex-row @xl:items-center @xl:justify-between">
                    {riderPhone ? (
                      <p className="flex items-center gap-2 text-sm font-semibold tabular-nums text-muted-foreground dark:text-neutral-400">
                        <Phone className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden />
                        {riderPhone}
                      </p>
                    ) : (
                      <span aria-hidden />
                    )}
                    <div className="flex items-center gap-3">
                      {telHref && (
                        <a
                          href={telHref}
                          aria-label={`${t("callRider") || "Call Rider"} (${riderPhone})`}
                          title={riderPhone}
                          className="focus-ring flex h-12 w-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#008080] font-extrabold text-white shadow-md transition-all hover:bg-[#006666] hover:shadow-lg active:scale-95 @md:w-auto @md:flex-1 @md:px-6 @xl:flex-none dark:bg-teal-600 dark:hover:bg-teal-700"
                        >
                          <Phone className="h-4 w-4" aria-hidden />
                          <span className="hidden @md:inline">{t("callRider") || "Call Rider"}</span>
                        </a>
                      )}
                      <RiderChatButton
                        orderId={order._id}
                        rider={{ name: riderName, photo: rider.profilePhoto, phone: riderPhone }}
                        className="h-12 flex-1 whitespace-nowrap @xl:flex-none"
                      />
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Restaurant & Delivery Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card rounded-3xl shadow-md p-6 flex gap-4 border border-transparent dark:border-neutral-800">
                <div className="h-12 w-12 rounded-full bg-primary/20 dark:bg-pink-950/30 flex items-center justify-center shrink-0">
                  <Utensils className="w-6 h-6 text-primary dark:text-pink-400" />
                </div>
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-semibold text-muted-foreground dark:text-neutral-400 tracking-wide">
                    {t("restaurant")}
                  </p>
                  <h3 className="text-xl font-bold text-foreground dark:text-neutral-50 break-words">
                    {vendorName || t("restaurant")}
                  </h3>
                  {/* Two facts about the same shop, so each is captioned rather
                      than left as a run of grey lines the customer has to tell
                      apart by shape. `FIELD_LABEL_CLASS` is quieter than
                      the card's own "Restaurant" caption — these sit a level
                      below it. */}
                  <div className="pt-2 space-y-2.5">
                    <div>
                      <p className={FIELD_LABEL_CLASS}>{t("address")}</p>
                      {/* `restaurantAddress` resolves to "address pending" when
                          the order carries no `pickupAddress` — which is always,
                          on a pickup order. The store's real address is the one
                          thing the customer has to have, so it comes from the
                          vendor lookup instead. */}
                      <p className="text-sm font-semibold text-muted-foreground dark:text-neutral-400 leading-relaxed break-words">
                        {isPickup && storeLocation
                          ? formatAddressFull(storeLocation)
                          : restaurantAddress}
                      </p>
                    </div>
                    {/* Beneath the address, because the two answer the same
                        question — how do I reach this shop — and a customer
                        standing outside one that looks shut needs the second
                        answer as much as the first. Rendered as `tel:` so it
                        dials on the device most of them are holding, and left
                        as plain text when the stored value has nothing
                        dialable in it. */}
                    {vendorPhone && (
                      <div>
                        <p className={FIELD_LABEL_CLASS}>{t("phone")}</p>
                        {vendorPhoneHref ? (
                          <a
                            href={vendorPhoneHref}
                            aria-label={`${t("phone")}: ${vendorPhone}`}
                            className="text-sm font-semibold break-all text-primary dark:text-pink-400 hover:underline"
                          >
                            {vendorPhone}
                          </a>
                        ) : (
                          <p className="text-sm font-semibold break-all text-muted-foreground dark:text-neutral-400">
                            {vendorPhone}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Where the order ends up: an address for delivery, a time and a
                  counter for pickup. */}
              <div className="bg-card rounded-3xl shadow-md p-6 flex gap-4 border border-transparent dark:border-neutral-800 border-l-4 dark:border-l-4 border-l-primary dark:border-l-primary">
                <div className="h-12 w-12 rounded-full bg-primary/20 dark:bg-pink-950/30 flex items-center justify-center shrink-0">
                  {isPickup ? (
                    <Clock className="w-6 h-6 text-primary dark:text-pink-400" />
                  ) : (
                    <MapPin className="w-6 h-6 text-primary dark:text-pink-400" />
                  )}
                </div>
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-semibold text-muted-foreground dark:text-neutral-400">
                    {isPickup ? t("pickupTime") : t("deliveryTo")}
                  </p>
                  <h3 className="text-xl font-bold text-foreground dark:text-neutral-50 break-words">
                    {isPickup
                      ? scheduledLabel
                        ? scheduledLabel
                        : order.pickup?.pickupTime
                        ? formatPickupMoment(order.pickup.pickupTime, lang, {
                            today: t("today"),
                            tomorrow: t("tomorrow"),
                          })
                        : "—"
                      : deliveryAddress?.city || t("location")}
                  </h3>
                  <p className="text-sm font-semibold text-muted-foreground dark:text-neutral-400 break-words">
                    {isPickup
                      ? t("collectAtCounter")
                      : addressString || t("addressNotProvided")}
                  </p>
                </div>
              </div>
            </div>

            {/* Order Items & Bill Summary */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-5 bg-card rounded-3xl border border-transparent dark:border-neutral-800 shadow-md p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/20 dark:bg-pink-950/30 rounded-xl">
                    <ShoppingBag className="w-5 h-5 text-primary dark:text-pink-400" />
                  </div>
                  <h4 className="text-sm font-semibold text-muted-foreground dark:text-neutral-400">
                    {t("orderItems")} ({totalItems})
                  </h4>
                </div>
                <div className="space-y-2">
                  {items.map((item: any, idx: number) => (
                    <div key={idx}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="text-primary dark:text-pink-400 font-bold">
                            {item.itemSummary?.quantity}x
                          </span>
                          <span className="text-foreground dark:text-neutral-300 font-semibold">
                            {item.name}
                          </span>
                        </div>
                        <span className="shrink-0 text-right text-foreground dark:text-neutral-250 font-bold">
                          {formatEuro(item.itemSummary?.grandTotal ?? 0)}
                          {lineDeposit(item).total > 0 && (
                            <span className="block text-xs font-medium text-muted-foreground dark:text-neutral-400" title={t("sdrExplanation")}>
                              +{formatEuro(lineDeposit(item).total)} {t("sdrDepositShort")}{" "}
                              <span className="whitespace-nowrap">
                                ({lineDeposit(item).containers} × {formatEuro(lineDeposit(item).unit)})
                              </span>
                            </span>
                          )}
                        </span>
                      </div>
                      {/* The add-ons inside the line's total, as on the payment
                          page; an SDR add-on names its own share of the deposit. */}
                      {item.addons?.length > 0 && (
                        <ul className="mt-1 space-y-1 pl-8">
                          {item.addons.map((addon: any, addonIdx: number) => {
                            const addonDeposit = addonLineDeposit(addon);
                            return (
                              <li
                                key={addon.sku ?? addonIdx}
                                className="flex items-baseline gap-2 text-xs text-muted-foreground dark:text-neutral-400"
                              >
                                <span className="text-primary dark:text-pink-400">+</span>
                                <span className="min-w-0">
                                  {resolveAddonName(addon.name, lang === "pt" ? "pt" : "en")}
                                  {addon.quantity > 1 ? ` ×${addon.quantity}` : ""}
                                  {addonDeposit.total > 0 && (
                                    <span className="whitespace-nowrap" title={t("sdrExplanation")}>
                                      {" · "}+{formatEuro(addonDeposit.total)} {t("sdrDepositShort")}
                                    </span>
                                  )}
                                </span>
                                <span className="ml-auto shrink-0">
                                  {addon.lineTotal > 0 ? formatEuro(addon.lineTotal) : t("addonFree")}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="md:col-span-7 bg-card rounded-3xl border border-transparent dark:border-neutral-800 shadow-md p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-primary/20 dark:bg-pink-950/30 rounded-xl">
                    <ReceiptEuro className="w-5 h-5 text-primary dark:text-pink-400" />
                  </div>
                  <h4 className="text-sm font-semibold text-muted-foreground dark:text-neutral-400 uppercase tracking-wider">
                    {t("billSummary")}
                  </h4>
                </div>
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-3 text-muted-foreground dark:text-neutral-400">
                    <span className="min-w-0">
                      {t("totalPrice")}
                      <span className="ml-1 whitespace-nowrap text-xs text-muted-foreground dark:text-neutral-500">
                        ({t("withoutDiscount")})
                      </span>
                    </span>
                    <span className="shrink-0 whitespace-nowrap">{formatEuro(totalOriginalPrice)}</span>
                  </div>
                  {productDiscount > 0 && (
                    <div className="flex justify-between text-green-600 dark:text-green-400">
                      <span>{t("discount")}</span>
                      <span>-{formatEuro(productDiscount)}</span>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between gap-3 text-muted-foreground dark:text-neutral-400">
                    <span className="min-w-0">
                      {t("subtotal")}
                      <span className="ml-1 whitespace-nowrap text-xs text-muted-foreground dark:text-neutral-500">
                        ({t("inclVat")}&nbsp;{formatEuro(subtotalShownVat)})
                      </span>
                      <span className="ml-1 inline-flex align-middle">
                        <VatInfoButton breakdown={vatBreakdown} label={t("vatBreakdownOpen")} />
                      </span>
                    </span>
                    <span className="shrink-0 whitespace-nowrap">{formatEuro(subtotalShown)}</span>
                  </div>
                  {/* Dropped on pickup rather than shown as €0.00: there was no
                      delivery to charge for, which is a different statement
                      from a delivery that happened to be free. Matches the
                      payment page. */}
                  {!isPickup && (
                    <div className="flex items-baseline justify-between gap-3 text-muted-foreground dark:text-neutral-400">
                      <span className="min-w-0">
                        {t("deliveryFee")}
                        {deliveryAfterDiscount > 0 && (
                          <>
                            <span className="ml-1 whitespace-nowrap text-xs text-muted-foreground dark:text-neutral-500">
                              ({t("inclVat")}&nbsp;{formatEuro(deliveryVat)})
                            </span>
                            <span className="ml-1 inline-flex align-middle">
                              <VatInfoButton breakdown={deliveryInfo} label={t("deliveryBreakdownOpen")} />
                            </span>
                          </>
                        )}
                      </span>
                      <span className="shrink-0 whitespace-nowrap">
                        {deliveryDiscount > 0 && deliveryFee > 0 && (
                          <span className="mr-1.5 line-through opacity-70">{formatEuro(deliveryFee)}</span>
                        )}
                        {deliveryDiscount > 0 && deliveryAfterDiscount === 0
                          ? t("free")
                          : formatEuro(deliveryAfterDiscount)}
                      </span>
                    </div>
                  )}
                  {deliveryDiscount > 0 && (
                    <div className="flex justify-between text-green-600 dark:text-green-400">
                      <span>{t("deliveryDiscount")}</span>
                      <span>-{formatEuro(deliveryDiscount)}</span>
                    </div>
                  )}
                  {smallOrderFee > 0 && (
                    <div className="flex items-baseline justify-between gap-3 text-muted-foreground dark:text-neutral-400">
                      <span className="min-w-0">
                        {t("smallOrderFee")}
                        {smallOrderFeeVat > 0 && (
                          <span className="ml-1 whitespace-nowrap text-xs text-muted-foreground dark:text-neutral-500">
                            ({t("inclVat")}&nbsp;{formatEuro(smallOrderFeeVat)})
                          </span>
                        )}
                        <span className="ml-1 inline-flex align-middle">
                          <VatInfoButton breakdown={smallOrderFeeInfo} label={t("smallOrderFeeBreakdownOpen")} />
                        </span>
                      </span>
                      <span className="shrink-0 whitespace-nowrap">{formatEuro(smallOrderFee)}</span>
                    </div>
                  )}
                  {depositTotal > 0 && (
                    <div className="flex items-baseline justify-between gap-3 text-muted-foreground dark:text-neutral-400">
                      <span className="min-w-0" title={t("sdrExplanation")}>{t("sdrDeposit")}</span>
                      <span className="shrink-0 whitespace-nowrap">{formatEuro(depositTotal)}</span>
                    </div>
                  )}
                  {offerDiscount > 0 && (
                    <div className="flex justify-between text-green-600 dark:text-green-400">
                      <span>{isWelcomeOffer ? t("firstOrderBadge") : t("offerDiscount")}</span>
                      <span>-{formatEuro(offerDiscount)}</span>
                    </div>
                  )}
                  <div className="pt-4 mt-2 border-t border-border flex justify-between items-center">
                    <span className="text-xl font-extrabold text-foreground dark:text-neutral-50">
                      {t("totalAmount")}
                    </span>
                    <span className="text-2xl font-extrabold text-primary dark:text-pink-400">
                      {formatEuro(grandTotal)}
                    </span>
                  </div>
                </div>
                <div className="mt-6 bg-[#edeeef] dark:bg-neutral-950 p-4 rounded-2xl flex items-center justify-between transition-colors duration-200">
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-muted-foreground dark:text-neutral-400">
                      {t("paymentMethod")}
                    </span>
                    <span className="text-foreground dark:text-neutral-300 font-extrabold">
                      {order.paymentMethod || t("notAvailable")}
                    </span>
                  </div>
                  {/* No status from the backend means no badge. It used to
                      fall back to the word "PAID", which invented the answer to
                      the one question this badge exists to answer. */}
                  {paymentStatusDisplay && (
                    <span
                      className={`px-3 py-1 text-xs font-bold rounded-full border ${paymentStatusDisplay.className}`}
                    >
                      {paymentStatusDisplay.labelKey
                        ? t(paymentStatusDisplay.labelKey)
                        : paymentStatusDisplay.rawLabel}
                    </span>
                  )}
                </div>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleDownloadInvoice}
                  disabled={downloadingInvoice}
                  className="mt-4 w-full gap-2 rounded-2xl font-bold active:scale-95"
                >
                  {downloadingInvoice ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                  <span>{t("downloadInvoice")}</span>
                </Button>
                {/* Below the invoice, and outlined rather than filled: this is
                    the only destructive action on the page. */}
                {canCancelOrder(order) && (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setCancelDialogOpen(true)}
                    className="mt-3 w-full gap-2 rounded-2xl border-red-200 font-bold text-red-600 hover:bg-red-50 hover:text-red-600 active:scale-95 dark:border-red-900/40 dark:text-red-400 dark:hover:bg-red-950/20"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>{t("cancelOrder")}</span>
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Timeline */}
          <aside className="lg:col-span-5 bg-card rounded-3xl border border-transparent dark:border-neutral-800 shadow-md p-6 h-full min-h-175 transition-colors duration-200">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-xl font-extrabold text-foreground dark:text-neutral-50">
                  {t("orderStatus")}
                </h2>
                <div className="flex items-center gap-2 mt-1 text-muted-foreground dark:text-neutral-400 text-xs font-semibold">
                  <span className="font-bold">{order.orderId}</span>
                  <span>•</span>
                  <span>{new Date(order.createdAt).toLocaleString()}</span>
                </div>
              </div>
              {/* Was a <button> inside a <Link> — invalid HTML, and the anchor
                  was already what navigated. The link now carries the shape and
                  the shared focus ring. */}
              <Link href="/help-center" className="focus-ring rounded-full active:scale-95">
                <span className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm text-primary-foreground shadow-lg transition-all sm:h-10">
                  <Headphones className="w-4 h-4" />
                  <span className="font-bold">{t("support")}</span>
                </span>
              </Link>
            </div>

            <div className="relative space-y-0 px-2">
              {steps.map((step: any, idx: number) => {
                const isCompleted = idx < maxStatusIndex;
                const isCurrent = idx === maxStatusIndex;
                const Icon = step.icon;
                return (
                  <div
                    key={step.key}
                    className="relative flex gap-6 pb-8 last:pb-0"
                  >
                    {idx < steps.length - 1 && (
                      <div
                        className={`absolute left-5 top-10 bottom-0 w-0.5 ${isCompleted ? "bg-primary dark:bg-pink-600" : "bg-[#e3bdc3] dark:bg-neutral-800"
                          } ${isCurrent && idx !== steps.length - 1 ? "border-l-2 border-dashed border-[#e3bdc3] dark:border-neutral-800" : ""}`}
                      />
                    )}
                    <div
                      className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center shadow-md ${isCompleted || isCurrent
                        ? "bg-primary dark:bg-pink-600 text-white"
                        : "bg-[#f3f4f5] dark:bg-neutral-950 text-muted-foreground dark:text-neutral-500 border border-[#e3bdc3] dark:border-neutral-800"
                        } ${isCurrent ? "border-4 border-primary/20 dark:border-pink-950/40" : ""}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h4
                        className={`text-xl font-bold ${isCompleted || isCurrent
                          ? "text-foreground dark:text-neutral-50"
                          : "text-muted-foreground dark:text-neutral-500"
                          } ${isCurrent ? "text-primary dark:text-pink-400" : ""}`}
                      >
                        {step.label}
                      </h4>
                      <p
                        className={`text-base ${isCompleted || isCurrent ? "text-muted-foreground dark:text-neutral-400" : "text-[#e3bdc3] dark:text-neutral-600"}`}
                      >
                        {step.description}
                      </p>
                      {/* The pulsing "in progress" chip belongs only on a step
                          the order is still working through. It used to test
                          `!== "DELIVERED"`, which left it pulsing on a
                          collected pickup order — telling a customer holding
                          their food that something was still happening. */}
                      {isCurrent && !isCompletedStatus(step.key) && !isTerminatedStatus(step.key) && (
                        <span className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 bg-primary/20 dark:bg-pink-950/40 text-primary dark:text-pink-400 rounded-full text-xs font-bold">
                          <span className="w-1.5 h-1.5 bg-primary dark:bg-pink-500 rounded-full animate-pulse" />
                          {t("inProgress")}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </div>

      {/* The response carries the new status, refundStatus and cancelReason, so
          the timeline, banner and payment badge all repaint from it — no need
          to wait for the next poll tick, which then stops the polling itself. */}
      <CancelOrderDialog
        orderId={cancelDialogOpen ? order.orderId : null}
        order={order}
        onStale={async () => {
          try {
            const res = await apiClient.get(`/orders/${order.orderId}`);
            if (res.data?.data) {
              setOrder(res.data.data);
              setMaxStatusIndex(getTimelineStepIndex(res.data.data));
            }
          } catch {
            // The next poll picks it up.
          }
          await invalidateOrders();
        }}
        onClose={() => setCancelDialogOpen(false)}
        onCancelled={async (updated) => {
          if (updated) {
            setOrder(updated);
            // The timeline shortens to end on CANCELED, so a max index carried
            // over from the live path would point past the last step and
            // nothing would render as current. Set, not max: the terminal step
            // is always the last one, so it is the furthest this order will
            // ever get.
            setMaxStatusIndex(getTimelineStepIndex(updated as any));
          }
          // This page owns its order in local state; /orders keeps its own
          // cached list. Without this the customer cancels here, navigates
          // back, and finds the order still in Ongoing offering to cancel it
          // again. Outside the `if`: the list is wrong whether or not the
          // response carried a body.
          await invalidateOrders();
        }}
      />
    </main>
  );
}
