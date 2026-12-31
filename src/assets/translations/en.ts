const en = {
  addAddress: "Add Address",
  locationPromptTitle: "Allow Location Access",
  locationPromptDescription:
    "Discover the best restaurants, local stores, and get accurate delivery times in your area.",
  shareLocation: "Share Location",
  notNow: "Not Now",

  searchPlaceholder: "Search stores, restaurants, or cuisines...",

  account: "Account",
  profile: "Profile",
  logout: "Logout",
  // Replaces the button's own label while the sign-out is in flight.
  loggingOut: "Logging out...",

  notifications: "Notifications",
  cart: "Cart",

  login: "Login",

  welcome: "Welcome",
  home: "Home",
  settings: "Settings",
  loadingSponsorshipBanners: "Loading sponsorship banners...",
  authTokenMissing: "Authentication token is missing. Please log in again.",
  browseLatestSponsorshipBanners:
    "Browse the latest sponsorship banners from the API.",
  noSponsorshipBannersAvailable: "No sponsorship banners available right now.",
  unableToLoadSponsorshipBanners: "Unable to load sponsorship banners.",

  sponsorship: "Sponsorship",
  sponsorships: "Sponsorships",
  opensInNewTab: "opens in a new tab",
  shopOnDeligo: "Shop On DeliGo",

  unableToLoadShopCategories:
    "Unable to load shop categories. Please try again.",

  noShopCategoriesAvailable: "No shop categories available.",
  whatsOnYourMind: "What's on your mind?",
  viewAll: "View All",
  unableToLoadCategories: "Unable to load categories. Please try again.",
  unableToLoadCuisines: "Unable to load cuisines. Please try again.",
  nearYou: "Near You",

  noVendorsFoundFor: "No vendors found for",
  noVendorsFoundForCategory: "No vendors found for this category.",

  calculating: "Calculating...",
  // The backend's delivery estimate on a vendor card (lib/deliveryEstimate.ts).
  deliveryMinutesRange: "{min}–{max} min",
  deliveryMinutes: "{min} min",
  durationHours: "{h}h",
  durationHoursMinutes: "{h}h {m}m",
  durationDay: "{n} day",
  durationDays: "{n} days",
  durationDaysRange: "{min}–{max} days",
  durationWeek: "{n} week",
  durationWeeks: "{n} weeks",
  durationWeeksRange: "{min}–{max} weeks",

  openNow: "Open Now",
  closed: "Closed",
  editAddress: "Edit Address",
  addNewAddress: "Add New Address",

  myCurrentLocation: "My Current Location",
  currentLocationDescription:
    "Use your device's GPS to update your delivery location instantly.",
  useCurrentLocation: "Use Current Location",
  detecting: "Detecting location…",
  locationUpdated: "Location updated!",
  locationAccessDenied:
    "Location access denied. Please enable it in your browser settings.",
  couldNotDetectLocation: "Could not detect your location. Please try again.",
  geolocationNotSupported: "Geolocation is not supported by your browser.",

  confirmLocation: "Confirm Location",
  confirmLocationDescription:
    "Select a label and save your location for future orders",

  searchAreaPlaceholder: "Search for area, street name...",

  useGps: "Use GPS",
  fullMap: "Full Map",

  updating: "Updating...",
  updateLocation: "Update Location",

  locationConfirmed: "LOCATION CONFIRMED",
  addressDetails: "Address Details",
  addressDetailsDescription:
    "Fill in the details to save this address for future deliveries.",

  labelAddressAs: "Label Address As",
  work: "Work",
  other: "Other",

  // Address-type labels. Kept separate from the generic `home`/`work`/`other`
  // keys because `home` means "homepage" elsewhere (pt: "Início"), which is the
  // wrong word for a place you live.
  addressTypeHome: "Home",
  addressTypeWork: "Work",
  addressTypeOther: "Other",
  addressTypeCurrentLocation: "Current Location",

  // Shown only when "Other" is chosen. The API requires a non-empty
  // `customAddressType` for OTHER and rejects the save without one.
  customAddressTypeLabel: "Name this address",
  customAddressTypePlaceholder: "e.g. Gym, Parents' house",
  customAddressTypeRequired: "Name this address to save it as Other.",

  addressAddedSuccess: "Address added successfully!",
  addressUpdatedSuccess: "Address updated successfully!",
  addressNotLoaded: "Address not loaded yet. Please try again.",

  streetAddress: "Street Address *",
  enterStreetAddress: "Enter street address",

  houseApartmentFloor: "House / Apartment / Floor",
  apartmentPlaceholder: "Apt 4B, Floor 2",

  city: "City *",
  enterCity: "Enter city",

  postalCode: "Postal Code *",
  enterPostalCode: "Enter postal code",

  gpsCoordinates: "GPS Coordinates",

  latitude: "Latitude",
  longitude: "Longitude",

  saving: "Saving...",
  // In-flight label for buttons that submit a request (account deletion,
  // order cancellation). Sits with `saving`/`processing` as a generic verb.
  submitting: "Submitting...",
  updateAddress: "Update Address",
  saveAddress: "Save Address",
  cartBreadcrumb: "Home / Active Carts",

  myShoppingCart: "My Shopping Cart",

  // Button on the cart-expiry notification. Not `myShoppingCart`, which is a
  // page heading — a button says what pressing it does.
  viewCart: "View Cart",
  // Store page cart bar: "2 items in cart", "Loaded Hot Dog & 1 more".
  cartBarItem: "item in cart",
  cartBarItems: "items in cart",
  // {n} = number of other lines.
  cartBarAndMore: "& {n} more",
  // The bar's ✕, then the pill that confirms it: "Remove" over "2 items".
  cartBarRemoveAria: "Remove this store's items from your cart",
  cartBarRemove: "Remove",
  cartBarRemoveOne: "1 item",
  // {n} = number of items (quantity) that will be removed.
  cartBarRemoveMany: "{n} items",
  cartBarConfirmHint: "Press Remove to confirm, or Cancel to keep them.",

  itemsInCart: "item(s) in your cart",

  yourCartIsEmpty: "Your cart is empty",

  addProductsToContinue: "Add some products to continue.",
  sku: "SKU",

  // Vendor-level cart selection. Only one store's items can be checked out at a
  // time, so selection is a store-level action — individual products cannot be
  // activated or deactivated, only removed.
  selectStoreForCheckout: "Select for Checkout",
  storeSelectedForCheckout: "Selected for Checkout",
  storeSelected: "Selected",
  storeNotSelected: "Not selected",
  showProducts: "Show products",
  hideProducts: "Hide products",
  // Label on the checkout button while this store is NOT the active one.
  selectStoreToCheckout: "Select this store to checkout",
  // The caption under that button, and the toast if it's pressed anyway. Names
  // the Activate control, which is what actually resolves the situation.
  activateToCheckout: "Press the Activate button to be able to checkout this order",
  storeSelectedToast: "\"{store}\" selected for checkout",
  couldNotChangeStoreSelection: "Could not change store selection",
  orderNoLongerInCart: "This order is no longer in your cart.",

  // The store card's activate action. It only appears on an order that isn't
  // selected, so there is one caption and no deactivate wording to go with it.
  activateOrder: "Activate",
  activateOrderTooltip: "Activate Order",

  // Deleting a whole store's basket, not one product.
  deleteOrder: "Delete Order",
  deleteOrderConfirm:
    "Remove every product from “{store}” from your cart? This cannot be undone.",
  orderDeletedToast: "“{store}” removed from your cart",
  couldNotDeleteOrder: "Could not delete the order",

  // The homepage's accessible name. Rendered sr-only: the top of that page is
  // sponsor artwork, so there is nothing to title visibly.
  homeHeading: "Deligo — fresh delivery right to your door",
  remove: "Remove",
  // Accessible names for the round quantity steppers, which show only a
  // glyph. Screen readers otherwise announce them as unlabelled buttons.
  decrease: "Decrease quantity",
  increase: "Increase quantity",

  qty: "Qty",

  removeFromCart: "Remove",
  removeFromCartConfirm:
    "Are you sure you want to remove \u201c{product}\u201d from your cart?",
  // The product card's stepper. It shows the line quantity as a bare number,
  // so the accessible name has to say both what the number is and that
  // pressing it opens the controls.
  changeQuantity: "Change quantity of \u201c{product}\u201d",
  removedFromCart: "Removed \u201c{product}\u201d from your cart",
  new: "New",

  goToCheckout: "Go to Checkout",

  back: "Back",

  reviewYourCart: "Review Your Cart",
  completeOrderDetails: "Complete your order details before checkout",

  store: "Store",
  products: "Products",
  deliveryAvailable: "Delivery Available",

  noProductsFound: "No products found",
  vendorHasNoProducts: "This vendor currently has no products in your cart.",

  orderSummary: "Order Summary",
  reviewOrderDetails: "Review your order details",

  originalPrice: "Original Price",
  productDiscount: "Product Discount",
  vat: "VAT",
  vatIncl: "VAT (incl.)",
  withoutDiscount: "without discount",
  incl: "incl.",
  inclVat: "Incl. VAT",
  vatBreakdownOpen: "See VAT details",
  vatBreakdownTitle: "VAT details",
  vatBreakdownIntro: "All prices include VAT. This shows how much of each price is VAT.",
  vatRate: "VAT {rate}%",
  vatBreakdownDone: "Got it",
  breakdownPrice: "Price",
  breakdownVatColumn: "of which VAT",
  breakdownAfterVoucher: "After voucher",
  breakdownVoucherLine: "Subtotal {subtotal} − voucher {voucher} = {total}",
  vatAfterVoucher: "Your voucher is applied first, so VAT is calculated on the discounted prices.",
  vatFeesAtPayment: "Service and delivery fees are added at the payment step.",
  deliveryBreakdownOpen: "See delivery fee details",
  deliveryBreakdownTitle: "Delivery fee details",
  deliveryDistanceNote: "Priced by distance: {km} km from the store to your address.",
  finalPrice: "Final Price",
  serviceCharge: "Service Fee",
  total: "Total",

  deliveryInstructions: "Delivery Instructions",
  deliveryInstructionsPlaceholder: "Enter your delivery instructions",

  // Self-pickup. The backend's own pickup-time rejections arrive already
  // translated, so there are deliberately no keys for those messages here —
  // see the PICKUP_TIME_* keys in the checkout error handling.
  selfPickup: "Self Pickup",
  selectPickupTime: "Select pickup time",
  confirmPickupTime: "Confirm Pickup Time",
  pickupTimeRequired: "Choose a pickup time to continue",
  storeClosedForPickup: "This store is closed for pickup today",
  today: "Today",
  // Half-hour slot picker.
  // Named for its role, not its wording: "pickupTime" already exists as the
  // detail-row label, and two keys one capital letter apart with near-identical
  // values is a swap nobody would ever notice — in pt they differ only in case.
  pickupSheetTitle: "Pick-up time",
  timeSlot: "Time slot",
  pickupTimesInLisbon: "Times shown in Portugal time (Lisbon).",
  tomorrow: "Tomorrow",
  selectPickupDay: "Choose a day",
  noSlotsToday: "Closed for the rest of today",
  noSlotsThisDay: "No pickup slots on this day",
  // Slot picker fed by the server (scheduled-orders plan, Phase 3).
  noSlotsOnDay: "No times available on this day",
  seeDay: "See {day}",
  slotsLoadFailed: "We couldn't load the available times.",
  vendorNotAcceptingOrdersRestaurant: "This restaurant is not taking orders right now.",
  vendorNotAcceptingOrdersStore: "This store is not taking orders right now.",
  vendorNotAcceptingOrdersPartner: "This partner is not taking orders right now.",
  timesInStoreZone: "Times shown in the store's local time.",
  orderAheadMinutes: "Order at least {n} min ahead.",
  // Scheduled orders, tracking and cancel (scheduled-orders plan, Phase 6).
  scheduled: "Scheduled",
  orderScheduledStep: "Order Scheduled",
  scheduledMayArriveEarly: "Your order may arrive a little early.",
  scheduledPickupReady: "It will be ready for this time.",
  cancelFullRefund: "You will be refunded the full amount, {amount}.",
  cancelNoRefund: "The partner has already accepted this order. If you cancel now, you will not be refunded.",
  refundProcessing: "Refund Being Processed",
  refundProcessingDescription: "Your refund is being processed. Contact support if it takes long.",
  // Small order fee (scheduled-orders plan, Phase 5).
  smallOrderFee: "Small order fee",
  smallOrderFeeNudge: "Add {amount} more to avoid the {fee} small order fee",
  smallOrderFeeAddedAtPayment: "Added at payment for orders under {threshold}.",
  smallOrderFeeExplain: "Charged when the items in an order add up to less than the minimum. Delivery, service fee, deposits and vouchers don't count towards it.",
  smallOrderFeeBreakdownOpen: "Show the small order fee breakdown",
  invoiceSmallOrderFee: "Small order fee (incl. VAT)",
  // Scheduled orders in checkout (scheduled-orders plan, Phase 4).
  fulfilmentType: "Delivery type",
  deliveryTime: "Delivery time",
  deliverAsap: "As soon as possible",
  scheduleForLater: "Schedule for later",
  selectDeliveryTime: "Select delivery time",
  deliveryTimeRequired: "Choose a delivery time to continue",
  confirmDeliveryTime: "Confirm Delivery Time",
  asapUnavailableClosed: "Closed right now, so delivery can only be scheduled.",
  asapUnavailablePaused: "Temporarily paused, so delivery can only be scheduled.",
  noDeliverySlots: "No delivery times are available right now.",
  scheduledFor: "Scheduled for {slot}",
  scheduledForLabel: "Scheduled for",
  slotNoLongerAvailable: "The time you chose can no longer be booked. Nothing was charged.",
  storeStoppedTakingOrders: "The store can't take this order right now. Nothing was charged; you can schedule it for later.",
  scheduleLaterNotice: "You can still add items to your cart and schedule the order for later.",
  chooseAnotherTime: "Choose another time",
  orderScheduledTitle: "Order scheduled",
  orderScheduledBody: "Scheduled for {slot}. It will be prepared for that time.",
  pickupDetails: "Pickup Details",
  collectFrom: "Collect from",
  pickupTime: "Pickup Time",
  collectAtCounter: "Collect your order at the counter",
  yourPickupCode: "Your Pickup Code",
  showCodeAtCounter: "Show this code at the counter when your order is ready",
  orderReadyShowCode: "Your order is ready — show this code at the counter",
  readyForPickupSelf: "Your order is ready at the counter",
  // The delivery-side twin of `yourPickupCode`. No "ready" variant to pair with
  // `orderReadyShowCode`: a pickup code exists long before the food does, while
  // this one only appears once a rider is already carrying the order.
  yourDeliveryCode: "Your Delivery Code",
  giveCodeToRider: "Give this code to your rider when your order arrives",
  copyCode: "Copy code",
  copyFailed: "Could not copy to clipboard",
  getDirections: "Get directions",
  orderCollected: "Collected",
  // The order page while the system looks for a rider (AWAITING_PARTNER /
  // DISPATCHING) — not a timeline step of its own.
  // SDR — Portugal's container deposit (sdr.md). Amounts are composed in JSX:
  // t() has no placeholders.
  sdrDeposit: "Container deposit (SDR)",
  sdrDepositShort: "deposit",
  sdrPerItem: "deposit per item",
  sdrPlusDeposit: "plus deposit",
  sdrAddedAtPayment: "Added to your total at payment",
  // 409 CHECKOUT_TOTALS_CHANGED: nothing was charged, the summary was re-priced.
  checkoutTotalsChanged: "The total was updated since this page opened. Check the new amount, then pay again.",
  sdrContainerDepositAtPayment: "container deposit, added at payment",
  sdrExplanation: "A deposit charged per container under Portugal's deposit return system (SDR).",
  findingRider: "Finding a rider",
  findingRiderDescription: "Your order will be picked up as soon as a rider accepts it",
  orderCollectedDescription: "You collected your order from the store",

  processing: "Processing...",
  proceedToCheckout: "Proceed to Checkout",

  termsAndConditions: "By continuing you agree to our terms and conditions.",
  deliveryDetails: "Delivery Details",
  change: "Change",

  deliveryFrom: "Delivery From",
  deliveryTo: "Delivery To",

  open: "Open",

  distanceAndTime: "Distance & Time",
  deliveryDistance: "Delivery distance",
  estimatedTime: "Est. time",
  selectDeliveryAddress: "Select delivery address",
  failedToChangeAddress: "Failed to change delivery address",

  yourOrder: "Your Order",
  addMoreItems: "Add more items",

  basePrice: "Base price",

  paymentSummary: "Payment Summary",

  itemsTotal: "Items Total",
  totalPrice: "Total Price",
  subtotal: "Subtotal",
  discount: "Discount",
  deliveryFee: "Delivery Fee",
  totalToPay: "Total to Pay",

  free: "FREE",
  // Price label of a €0 add-on (modal, checkout, payment summary).
  addonFree: "Free",
  // Tooltip on a required add-on's disabled − in the checkout.
  addonRequiredHint: "Required: at least {min} from this group must stay",

  applyVoucherCode: "Apply voucher code",
  useAnotherCode: "Use another code",
  enterVoucherCode: "Enter voucher code",
  apply: "Apply",
  offerApplied: "Applied",
  applying: "Applying...",
  removingVoucher: "Removing...",
  failedToRemoveVoucher: "Could not remove the voucher. Please try again.",
  availableOffers: "Available Offers",
  noOffersAvailable: "No offers available for this order",
  deliveryDiscount: "Delivery discount",
  freeDeliveryOffer: "Free delivery",
  freeDeliveryBack: "Free delivery is back on your order",
  offerBack: "{offer} is back on your order",
  codeReplacesFreeDelivery: "You have free delivery. Another offer or code replaces it, so your total may go up.",
  freeDeliveryOver: "Free delivery on orders over {amount}",
  offerDiscount: "Offer Discount",

  orderTotal: "Order Total",

  paymentMethod: "Payment Method",

  debitCreditCard: "Debit/Credit Card",

  paymentFailed: "Payment Failed",

  placeOrder: "Place Order",

  needHelpWithOrder: "Need help with your order?",
  contactSupport: "Contact Support",

  secureCheckout: "Secure Checkout",

  notificationsSubtitle: "Stay updated on your orders and local offers.",

  all: "All",
  unread: "Unread",
  orders: "Orders",
  promos: "Promos",

  loadingNotifications: "Loading notifications...",
  retry: "Retry",
  failedToLoadOrders: "We could not load your orders. Please try again.",
  error: "Error",

  noNotifications: "No notifications to show.",

  justNow: "Just now",
  yesterday: "Yesterday",
  minutesAgo: "mins ago",
  hoursAgo: "hours ago",
  daysAgo: "days ago",
  trackOrder: "Track Order",
  rateOrder: "Rate Order",
  alreadySubmitted: "Feedback Submitted",
  rateYourOrder: "Rate your order",
  ratePromptSubtitle: "Your order is complete. How did it go?",
  foodReview: "Food Review",
  deliveryReview: "Delivery Review",
  overallRating: "Overall Rating",
  // Added in Phase 3, when the modal became one score per product. `{count}`
  // is substituted by the caller — `t()` takes a key and nothing else.
  rateStars: "Rate {count} out of 5",
  reviewPlaceholder: "Add a note (optional)",
  productReviewLabel: "Review for {product}",
  deliveryReviewLabel: "Review for the rider",
  // Shown before the request, not after a rejection: a partial product
  // submission cannot be completed later, because nothing flags an individual
  // product as rated and re-sending one is a duplicate the server refuses.
  rateEveryItem: "Rate every item, or leave them all blank and rate the rider.",
  productsAlreadyRated: "You have already rated the items in this order.",
  deliveryAlreadyRated: "You have already rated the rider for this order.",
  failedToSubmitRating: "Failed to submit rating. Please try again.",
  thankYou: "Thank You!",
  ratingsSubmitted: "Your feedback helps us improve.",
  submitReview: "Submit Review",
  cancel: "Cancel",
  orderAgain: "Order Again",

  order: "Order",
  promo: "Promo",
  security: "Security",
  delivered: "Delivered",

  allCategories: "All Categories",
  browseAllCategories: "Browse every category available in DeliGo.",
  // Accessible name for the vendor page's sticky category bar. Never rendered
  // as visible text — the bar shows the vendor's own category names.
  productCategories: "Product categories",
  // Heading for the trailing group: products that are not in any category
  // their vendor owns. They are shown here rather than hidden or filed under
  // a category that is not the vendor's.
  otherCategory: "Other",

  backToHome: "Back to home",
  underTenMin: "Under 10 min",

  noVendorsFound: "No vendors found",

  previous: "Previous",
  next: "Next",
  // Pagination caption, composed in JSX as: Page {n} of {n} — {n} total.
  // t() has no interpolation, so the sentence is assembled from these pieces.
  page: "Page",
  of: "of",
  totalNotifications: "total",
  allVendors: "All Vendors",

  browseAllVendors: "Browse all stores and restaurants available on DeliGo.",

  moreInfo: "More Info",

  noItemsFoundInCategory: "No items found in this category.",

  off: "OFF",
  // Product modal discount line: "Save 0.60 € (5% Off)". `{amount}` and
  // `{value}` are filled in by the caller.
  saveAmount: "Save {amount}",
  percentOff: "{value} Off",

  deliciousMenuItem: "Delicious item from our menu.",
  pleaseContactVendor: "Please contact the vendor",
  share: "Share",
  shareVia: "Share via",
  copyLink: "Copy Link",
  linkCopied: "Link copied!",

  mapUnavailable: "Map unavailable",
  locationNotAvailable: "Location not available",

  closedNow: "Closed now",
  // A store on one of its weekly closing days (availability reason CLOSED_DAY).
  closedToday: "Closed today",
  currentlyClosed: "Currently Closed",
  hoursNotSet: "Hours not set",
  // Opening-hours list on the vendor page (plan.md Part 3, Phase 13).
  storeOpeningHours: "Opening hours",
  seeAllHours: "See all hours",
  hideAllHours: "Hide hours",

  preparationTime: "Preparation Time",
  minutes: "minutes",

  address: "Address",
  addressNotProvided: "Address not provided",

  contactInformation: "Contact Information",

  phone: "Phone",
  email: "Email",
  nifNumber: "NIF Number",

  otherDetails: "Other details",
  legalEntityName: "Legal entity name",

  euComplianceNotice:
    "The partner commits to only offer products that comply with the applicable rules of European Union law.",

  loadingVendorDetails: "Loading vendor details...",
  notProvided: "Not provided",
  errorLoadingVendorDetails: "Failed to load vendor details",
  vendor: "Vendor",
  product: "Product",

  customizeYourOrder: "Customize your order",
  chooseToppingsAndExtras: "Choose toppings & extras in the next step",

  details: "Details",

  freshlyPreparedWithPremiumIngredients:
    "Freshly prepared with premium ingredients.",

  addToCart: "Add To Cart",
  productInCartCount: "{count} in your cart",
  productHasAddons: "Add-ons",
  editProfile: "Edit Profile",
  vouchers: "Vouchers",
  rewardPoints: "Reward Points",

  deligoPro: "DeliGo Pro",
  deligoProDescription:
    "Unlock free delivery and exclusive deals on every order.",
  learnMore: "Learn More",

  ordersAndPayments: "Orders & Payments",
  preferencesAndMore: "Preferences & More",

  version: "Version",
  ordersDescription: "View and track your current or past orders",

  paymentMethods: "Payment Methods",
  paymentMethodsDescription: "Manage your saved cards and payment accounts",

  card: "Card",
  savedCards: "Saved Cards",
  acceptedPaymentMethods: "Accepted Payment Methods",
  noSavedCards: "No saved cards yet",
  noSavedCardsHint: "Cards you choose to save at checkout will appear here.",
  failedToLoadSavedCards: "Could not load your saved cards",
  saveThisCard: "Save this card",
  saveThisCardSubtitle: "Pay faster next time with one tap",
  instantOrderNote: "Your order will be placed instantly — no redirect needed.",
  deselectCardHint:
    "Tap the selected card again to pay with a different card.",
  payNow: "Pay Now",
  // RedUniq payment in progress (8 Oct 2026) — see lib/paymentAction.ts
  paymentInProgressTitle: "You already started a payment",
  paymentInProgressBody: "Continue where you left off, or cancel it and start again.",
  paymentInProgressAmount: "Amount:",
  continuePayment: "Continue payment",
  cancelAndStartNew: "Cancel and start a new payment",
  confirmCancelPaymentTitle: "Cancel the payment in progress?",
  confirmCancelPaymentBody: "If you already paid on REDUNIQ, please wait instead: we're still confirming it. Cancelling lets you choose a new payment.",
  keepPayment: "Keep payment",
  cancelPayment: "Cancel payment",
  // Releasing a payment whose result is unknown: the backend keeps watching it.
  confirmCancelUnknownPaymentBody: "We couldn't confirm this payment. If it still goes through, your order will be created automatically, so check your orders before paying again.",
  viewThatPayment: "View that payment",
  previousPaymentCancelled: "Previous payment cancelled. You can pay again now.",
  paymentVerifyingTitle: "We're confirming a payment",
  paymentVerifyingBody: "A payment for this order is being confirmed. To avoid charging you twice, please check again in a moment.",
  checkAgain: "Check again",
  openingSecurePayment: "Opening secure payment…",
  paymentServiceUnreachable: "We couldn't reach the payment service. Please try again.",
  paymentCouldNotStart: "We couldn't start the payment. Please try again.",
  // Payment result after REDUNIQ (8 Oct 2026) — components/payment/PaymentResult.tsx
  checkingPayment: "Checking your payment…",
  checkingStepReturned: "Back from REDUNIQ",
  checkingStepConfirming: "Confirming your payment",
  checkingStepOrder: "Placing your order",
  stillConfirmingShort: "Still confirming. This can take a few seconds.",
  orderPlacedTitle: "Payment confirmed: your order is placed",
  orderPlacedBody: "Taking you to your order…",
  paymentNotFinishedTitle: "Your payment isn't finished yet",
  paymentNotFinishedBody: "You came back before completing the payment. Continue it, or choose another way to pay.",
  chooseAnotherWayToPay: "Choose another way to pay",
  paymentFailedTitle: "Payment didn't go through",
  paymentFailedBody: "You weren't charged for this attempt. Your basket is saved.",
  paymentCancelledTitle: "Payment cancelled",
  paymentCancelledBody: "No money was taken. Your basket is waiting for you.",
  stillConfirmingTitle: "Still confirming your payment",
  stillConfirming: "This is taking longer than usual. We'll update your orders as soon as it's confirmed. Please don't pay again.",
  paymentNotFoundTitle: "We couldn't find this payment",
  paymentNotFoundBody: "Check your orders to see if it went through, or go back to your cart.",
  paymentUnreachableTitle: "We couldn't reach the payment service",
  paymentUnreachableBody: "Your connection or our payment service may be down. Please don't pay again: check again in a moment, or look in your orders.",
  backToCart: "Back to cart",
  // Checkout blocked by another payment (8 Oct 2026) — CheckoutPage.tsx
  checkoutBlockedTitle: "You have a payment in progress",
  checkoutBlockedBody: "Finish it or cancel it before starting a new checkout. Your cart is safe.",
  checkoutSettlingTitle: "Your previous order was placed",
  checkoutSettlingBody: "Getting your cart ready for a new checkout… This can take a moment.",
  checkoutPreparingTitle: "Getting your cart ready",
  checkoutPreparingBody: "Your previous payment was closed. We're preparing a new checkout… This can take up to a minute.",
  checkoutStuckTitle: "We couldn't start your checkout yet",
  checkoutStuckBody: "Your previous payment is still being finalised. Please try again in a moment.",
  viewOrder: "View order",
  expiresOn: "Expires",
  removeCard: "Remove card",
  removeCardConfirm:
    "This card will be removed from your account. You can save it again next time you pay by card.",
  cardRemoved: "Card removed.",
  failedToRemoveCard: "Could not remove the card. Please try again.",

  referrals: "Referrals",
  referralsDescription: "Earn rewards by inviting your friends to DeliGo",

  savedAddresses: "Saved Addresses",
  manageAddresses: "Manage Addresses",
  favoriteOrders: "Favorite Orders",
  accountSettings: "Account Settings",
  helpCenter: "Help Center",
  availableCountries: "Available Countries",

  myProfile: "My Profile",
  viewAccountDetails: "View your account details",

  firstName: "First Name",
  lastName: "Last Name",
  emailAddress: "Email Address",
  mobileNumber: "Mobile Number",
  nifTaxId: "NIF",
  deliveryAddress: "Delivery Address",

  optional: "optional",
  otpVerifiedTitle: "Verified successfully",
  otpVerifiedBody: "Your code has been verified.",
  otpVerifiedSecure: "Verified and secure",
  shareFailed: "Couldn't share this item. Please try again.",
  shareItemIntro: "Found this on DeliGo:",
  riderInstructions: "Rider Instructions",
  riderInstructionsPlaceholder: "e.g. Leave at the door, ring the bell twice",
  required: "required",
  chooseUpTo: "Choose up to",
  // Required add-on groups: "Choose at least 1 · up to 2" / "Choose 1".
  chooseAtLeast: "Choose at least",
  upTo: "up to",
  chooseExactly: "Choose",
  // Toast after "Add to cart": "Test Sauces: choose at least 1".
  groupChooseAtLeast: "choose at least",
  selectVariationFirst: "Choose an option above before adding to cart",
  readMore: "Read more",
  showLess: "Show less",
  selectRequiredAddons: "Please select the required options",
  increaseQuantity: "Increase quantity",
  decreaseQuantity: "Decrease quantity",
  failedToUpdateAddon: "Failed to update add-on",
  noAddressSaved: "No address saved",

  manageAccountInfo: "Manage your account information and preferences",

  basicInformation: "Basic Information",

  searchAddressPlaceholder: "Search for your address...",

  labelAs: "Label as",

  houseApartmentFloorPlaceholder: "e.g. 123, 4th Floor, Door B",

  uploadingImage: "Uploading image...",
  saveChanges: "Save Changes",
  sendOtp: "Send OTP",
  sending: "Sending...",
  otp: "OTP",
  verify: "Verify",
  verifying: "Verifying...",
  // Portugal-only, the country code is required rather than assumed, and the
  // API rejects the spacing the number is normally written with — so the
  // placeholder shows the shape that always works.
  invalidPortugueseNumber:
    "Start with the country code — +351 followed by 9 digits.",
  changeNotSavedUntilVerified:
    "Not saved yet — verify this change with the code to apply it.",
  profileSavedContactNotVerified:
    "Profile saved. Your new email or phone number was not applied — verify it with the code first.",
  firstNameRequired: "Please enter your first name.",
  myOrders: "My Orders",

  trackOrdersDescription:
    "Track your active orders and view your order history.",

  ongoing: "Ongoing",
  history: "History",

  noOngoingOrders: "No ongoing orders",

  previousOrdersMessage: "Your previous orders will appear here",

  chefPreparingMeal: "Chef is preparing your meal",

  waitingRestaurantConfirmation: "Waiting for confirmation",

  accepted: "Accepted",
  pending: "Pending",
  loadingMap: "Loading map...",

  restaurant: "Partner",

  restaurantPlaceholder: "Restaurant",
  locationPlaceholder: "Location",

  restaurantAddressPending:
    "The pickup address will appear after order confirmation",

  restaurantAddressComingSoon: "Address coming soon",

  // Inline count ("3 items · €9.23"). The heading form is `orderItems`.
  item: "item",
  items: "items",
  orderItems: "Order Items",

  billSummary: "Bill Summary",

  totalAmount: "Total Amount",

  downloadInvoice: "Download Invoice",
  invoiceDownloaded: "Invoice downloaded",
  invoiceDownloadFailed: "Could not download the invoice",

  reorder: "Re-order",
  reorderAddedToCart: "Items added to your cart",
  reorderFailed: "Could not re-order these items",

  // Closed vendors, per kind. Portuguese decides the shape: "o restaurante" is
  // masculine, "a loja" feminine, so the sentence changes and not just a noun.
  // Offers: the free item a buy-and-reward offer gives (Sep 2026 API).
  freeWithOffer: "Free",
  freeItem: "Free item",
  chooseYourFreeItem: "Choose your free item",
  buyAndRewardSummary: "Buy {buy}, get {free} free",
  rewardReceived: "You got {item} free",

  storeClosedTitleRestaurant: "This restaurant is closed",
  storeClosedTitleStore: "This store is closed",
  storeClosedTitlePartner: "This partner is closed",
  storeClosedNoticeRestaurant:
    "You can browse the menu, but ordering is unavailable until it reopens.",
  storeClosedNoticeStore:
    "You can browse the products, but ordering is unavailable until it reopens.",
  storeClosedNoticePartner:
    "You can browse what they offer, but ordering is unavailable until it reopens.",
  storeClosedCannotOrderRestaurant:
    "This restaurant is closed right now — you can't order from it yet.",
  storeClosedCannotOrderStore:
    "This store is closed right now — you can't order from it yet.",
  storeClosedCannotOrderPartner:
    "This partner is closed right now — you can't order from it yet.",

  // Store availability (scheduled-orders plan, Phase 2). `{time}` is the store's
  // local clock time, `{day}` a short date ("Thu 5 Nov"). Lower case: these sit
  // after "Closed ·" / "Paused ·" and are capitalised at the start of a sentence.
  paused: "Paused",
  currentlyPaused: "Temporarily Paused",
  opensAtTime: "opens at {time}",
  opensTomorrowAt: "opens tomorrow at {time}",
  opensOnDayAt: "opens {day} at {time}",
  backAtTime: "back at {time}",
  backTomorrowAt: "back tomorrow at {time}",
  backOnDayAt: "back {day} at {time}",
  orderingResumesIn: "Ordering resumes in",
  hourShort: "h",
  storePausedTitleRestaurant: "This restaurant is temporarily paused",
  storePausedTitleStore: "This store is temporarily paused",
  storePausedTitlePartner: "This partner is temporarily paused",
  storePausedNoticeRestaurant:
    "You can browse the menu, but ordering is paused until it resumes.",
  storePausedNoticeStore:
    "You can browse the products, but ordering is paused until it resumes.",
  storePausedNoticePartner:
    "You can browse what they offer, but ordering is paused until it resumes.",
  storePausedCannotOrderRestaurant:
    "This restaurant is temporarily paused — you can't order from it right now.",
  storePausedCannotOrderStore:
    "This store is temporarily paused — you can't order from it right now.",
  storePausedCannotOrderPartner:
    "This partner is temporarily paused — you can't order from it right now.",

  closingSoon: "We're Closing Soon",
  orderWithin: "Order within",
  minShort: "min",
  secShort: "sec",

  orderStatus: "Order Status",

  support: "Support",

  inProgress: "In Progress",
  yourRider: "Your Rider",
  riderHeadingYourWay: "Rider is heading to your location",
  callRider: "Call Rider",
  riderAssigned: "Rider assigned",
  recenterMap: "Recenter Map",
  cancelled: "Cancelled",
  rejected: "Rejected",
  // The API calls this ending `NO_SHOW`, which describes the customer. The
  // label describes the order, which is what the customer is looking at.
  notCollected: "Not Collected",
  // Heading fallback on the Track Order delivery card when the address has no
  // city. Without this key it rendered the literal lowercase word "location".
  location: "Location",
  orderWasCancelled: "Order was cancelled",
  orderWasRejected: "Your order was rejected",
  orderHasBeenDelivered: "Order has been delivered",
  riderIsHeadingToYourLocation: "Rider is heading to your location",

  orderPending: "Order Pending",
  waitingRestaurantResponse: "Waiting for the partner to respond",

  orderAccepted: "Order Accepted",
  restaurantAcceptedOrder: "Your order was accepted",

  preparing: "Preparing",
  restaurantPreparingMeal: "Your order is being prepared",

  readyForPickup: "Ready for Pickup",
  orderReadyForPickup: "Your order is ready for pickup",

  pickedUp: "Picked Up",
  riderPickedUpOrder: "Rider has picked up your order",

  onTheWay: "On the way",
  riderHeadingLocation: "Rider is heading to your location",

  orderDelivered: "Order has been delivered",

  refundInProgress: "Refund Pending",
  refundInProgressDescription:
    "We will return the full amount ({amount}). You'll get an email once the refund is done.",
  refundCompleted: "Refund Completed",
  refundCompletedDescription:
    "Your payment has been successfully refunded to your account.",
  refundNotEligible: "No Refund",
  refundNotEligibleDescription:
    "The partner had already accepted this order when it was cancelled, so it is not eligible for a refund.",

  cancelOrder: "Cancel Order",
  cancelOrderTitle: "Cancel this order?",
  cancelOrderDescription:
    "If the partner has not accepted your order yet, you will be refunded. Once they have accepted it, no refund is due.",
  cancelReason: "Reason",
  cancelReasonPlaceholder: "Tell us why you are cancelling",
  cancelReasonQuestion: "Why do you want to cancel this order?",
  // These four are the reason *sent to the API*, not just labels — the string
  // is stored on the order and shown back to both the customer and the vendor.
  // See `lib/cancelReason`.
  cancelReasonChangedMind: "Changed my mind",
  cancelReasonMistake: "Ordered by mistake",
  cancelReasonTooLong: "Taking too long",
  cancelReasonOther: "Other",
  keepOrder: "Keep Order",
  confirmCancelOrder: "Cancel Order",
  orderCanceled: "Your order has been cancelled",
  cancelOrderFailed: "Could not cancel this order",

  notAvailable: "N/A",

  // Payment-status badge labels, upper-case as a set. Note `paymentFailed`
  // already exists as the "Payment Failed" page title — a different thing.
  paid: "PAID",
  refunded: "REFUNDED",
  paymentPending: "PENDING",
  failed: "FAILED",

  creditDebitCard: "Credit/Debit Card",
  visaMastercardMaestro: "Visa, Mastercard, Maestro",

  googlePay: "Google Pay",
  fastSecureCheckout: "Fast, secure checkout",

  applePay: "Apple Pay",
  oneTapCheckout: "One-tap checkout",

  otherMethods: "Other Methods",
  otherMethodsSubtitle: "MB WAY, PayPal, etc.",

  recommended: "Recommended",

  paymentInfoSecure: "Your payment information is encrypted and secure",
  yourReferralCode: "Your Referral Code",

  shareCode: "Share Code",

  friendsReferred: "Friends Referred",
  // Referral rewards are points since the loyalty rewrite (Oct 2026), not euros.
  pointsEarned: "Points Earned",
  yourInvites: "Your Invites",
  invitedOn: "Invited {date}",
  invitePending: "Pending",
  inviteCompleted: "Completed",
  inviteExpired: "Expired",
  plusPoints: "+{points} pts",
  noInvitesYet: "No invites yet",
  noInvitesYetBody: "Share your code with friends to get started.",
  failedToLoadReferrals: "Could not load your referrals. Please try again.",
  breadcrumb: "Breadcrumb",

  howItWorks: "How It Works",

  shareYourCode: "Share Your Code",
  shareYourCodeDescription:
    "Send your referral code to friends and family through social media, email or text.",

  theySignUp: "They Sign Up",
  theySignUpDescription:
    "Your friend creates a new account using your unique referral code during registration.",

  // Reward Points modal (profile tile). Claims show here as "Reward claimed"
  // rows: there is no separate list of claims (30 Oct 2026).
  availablePoints: "Available points",
  pointsUnit: "pts",
  pointsTotalEarned: "Total earned",
  pointsTotalSpent: "Total spent",
  pointsHistory: "Points history",
  pointsExpiringSoon: "Up to {points} points expire by {date}.",
  pointsExpiresOn: "Expires {date}",
  pointsLotExpired: "Expired",
  pointsTypeOrder: "Points for a completed order",
  pointsTypeWelcome: "Welcome bonus",
  pointsTypeReferral: "Referral reward",
  pointsTypeAdjustment: "Adjustment or refund",
  pointsTypeRedeem: "Reward claimed",
  pointsTypeExpired: "Points expired",
  pointsTypeOther: "Points",
  noPointsYet: "No points yet",
  noPointsYetBody: "You earn points with every completed order.",
  failedToLoadPoints: "Could not load your points balance.",
  failedToLoadPointsHistory: "Could not load your points history.",
  openRewardPoints: "Open reward points",
  // Redeem tab of the Reward Points modal.
  redeemTab: "Redeem",
  redeem: "Redeem",
  done: "Done",
  failedToLoadRewards: "Could not load the rewards.",
  noRewardsYet: "No rewards available right now",
  noRewardsYetBody: "Check back soon — new rewards are added from time to time.",
  rewardPayAtPickup: "{price} at pickup",
  rewardFree: "Free",
  rewardProgress: "Your points towards this reward",
  rewardNeedMorePoints: "You need {points} more points",
  rewardCostsPoints: "Points",
  rewardBalanceAfter: "Balance after",
  rewardPayAtOffice: "Pay at the office",
  rewardPickupDay: "Pickup day",
  rewardPickupTime: "Pickup time",
  rewardPickupNote: "Collect it at the DeliGo office, Monday to Friday, {open}–{close}.",
  rewardChooseDayAndTime: "Choose a day and time",
  rewardConfirmClaim: "Confirm and redeem",
  rewardPickupDateInvalid: "That pickup time has passed. Please choose a later one.",
  rewardNoLongerAvailable: "This reward is no longer available.",
  rewardNotEnoughPoints: "You don't have enough points for this reward.",
  rewardClaimConflict: "Your points changed while redeeming. Please try again.",
  rewardClaimFailed: "Could not redeem this reward. Please try again.",
  rewardClaimedTitle: "Reward claimed!",
  rewardPickupOn: "Pickup",
  rewardPointsSpent: "Points spent",
  rewardCollectNote: "Collect it at the DeliGo office on your scheduled date. Please note the date: the app does not keep a list of your claims.",
  youEarnPoints: "You Earn Points",
  youEarnPointsDescription:
    "You earn {points} points when your friend completes their first order.",

  loadingReferralData: "Loading referral data...",
  selectCountry: "Select Country",

  selectCountryDescription:
    "Choose your location to start ordering the best food near you.",

  upcomingCountries: "Upcoming Countries",

  upcoming: "Upcoming",

  liveChat: "Live Chat",
  realTimeSupport: "Chat with support",
  emailUs: "Email Us",
  callUs: "Call Us",
  contactSupportTitle: "How can we help?",
  contactSupportDescription: "Chat with our team now, or reach us by email or phone.",
  supportPaymentPrefill: "Payment problem",
  generalFaqs: "FAQs",
  generalFaqsDescription: "Find answers, track orders, and more",

  orderIssues: "Order Issues",
  orderIssuesDescription: "Track, modify, or report problems",

  paymentsRefunds: "Payments & Refunds",
  paymentsRefundsDescription: "Billing questions and refund status",

  accountProfile: "Account & Profile",
  accountProfileDescription: "Manage account settings",

  popularQuestions: "Popular Questions",

  browseTopics: "Browse Topics",

  reportAnIssue: "Report an Issue",
  selectOrderToReport: "Select an order to report an issue",
  noOrdersToReport: "No orders yet",
  browseStores: "Browse stores",
  // The left half of the prefilled sentence, e.g. "Order Issue: #ORD-XXXX".
  supportPrefillOrderIssue: "Order Issue",

  paymentsHelpSubtitle:
    "Get help with your payments and refunds. Select a topic below to chat with our support team.",
  refundStatus: "Refund Status",
  unrecognizedCharge: "Unrecognized Charge",
  requestInvoice: "Request Invoice",
  supportPrefillPayment: "Payment Question",

  accountHelpSubtitle: "Common questions about your account",
  manageAccount: "Manage Account",
  goToSettings: "Go to Settings",
  goToSettingsDescription: "Manage security, notifications, and more",
  editProfileDescription: "Update your name and phone number",
  stillNeedHelp: "Still need help?",

  // 🔴 Verbatim from the mobile app, by explicit request. Three of the four are
  // false for this client — see the note at the top of `AccountHelpPage`.
  faqPasswordQuestion: "How do I reset my password?",
  faqPasswordAnswer:
    "You can reset your password by going to the Login screen and clicking 'Forgot Password'.",
  faqChangeEmailQuestion: "Can I change my email address?",
  faqChangeEmailAnswer:
    "Currently, you cannot change your registered email address directly in the app. Please contact support.",
  faqDeleteAccountQuestion: "How do I delete my account?",
  faqDeleteAccountAnswer:
    "Go to Settings > Delete Account. Please note this action is irreversible.",
  faqUpdateProfileQuestion: "How do I update my profile?",
  faqUpdateProfileAnswer:
    "You can update your name and phone number in the 'Edit Profile' section.",

  faqTrackOrderQuestion: "How can I track my order?",
  faqTrackOrderAnswer:
    "You can track your order in real-time by going to the Orders tab and selecting your active order. From there, you'll see a live map with your rider's location and an estimated delivery time.",

  faqDeliveryChargesQuestion: "What are the delivery charges?",
  faqDeliveryChargesAnswer:
    "Delivery charges vary based on distance and demand in your area. The exact delivery fee will always be displayed before checkout.",

  faqVoucherQuestion: "How do I apply a voucher?",
  faqVoucherAnswer:
    "Enter your voucher code during checkout and the discount will be automatically applied if the voucher is valid.",

  // Support chat. The three age suffixes are the compact form inside a message
  // bubble ("5m", "3h") — deliberately not `minutesAgo`/`hoursAgo`, which are
  // the long form the notifications list uses and has room for.
  aiAgent: "AI Agent",
  supportTeam: "Support Team",
  activeNow: "Active now",
  noMessagesYet: "No messages yet",
  supportEmptyHint: "Send us a message and our team will get back to you.",
  loadOlderMessages: "Load older messages",
  typeAMessage: "Type a message...",
  send: "Send",
  attachFile: "Attach a photo",
  removeAttachment: "Remove attachment",
  attachment: "Attachment",
  attachmentTypeNotSupported: "Only PNG, JPEG and WEBP images can be attached.",
  attachmentTooLarge: "That file is larger than 5 MB. Please attach a smaller one.",
  attachmentUploadFailed: "Could not upload that file. Please try again.",
  messageSendFailed: "Message not sent. Please try again.",
  supportAgeMinute: "m",
  supportAgeHour: "h",
  supportAgeDay: "d",

  settingsDescription:
    "Manage your app experience, account details, and preferences.",

  appSettings: "App Settings",

  darkMode: "Dark Mode",
  darkModeDescription: "Adjust app appearance",

  notificationsDescription: "Enable order updates and promos",

  locationServices: "Location Services",
  locationServicesDescription: "For faster delivery address detection",

  language: "Language",

  orderPreferences: "Order Preferences",

  defaultDeliveryTime: "Default Delivery Time",
  asap: "ASAP",

  dietaryPreferences: "Dietary Preferences",
  noneSet: "None set",
  comingSoon: "Coming soon",

  legal: "Legal",

  termsOfService: "Terms of Service",
  privacyPolicy: "Privacy Policy",
  // Portugal's national complaints book, at livroreclamacoes.pt. Kept in
  // English here rather than left as "Livro de Reclamações", since an English
  // reader searching the footer for where to complain will not recognise the
  // Portuguese name.
  complaintsBook: "Complaints Book",

  about: "About",

  deleteAccount: "Delete Account",
  deleteAccountDescription: "Permanently delete your account",
  deleteAccountWarning: "We are sorry to see you go. Please fill out the form below to request account deletion. Your data will be permanently removed within 24 hours after verification.",
  fullName: "Full Name",
  contactNumber: "Contact Number",
  requestDeletion: "Request Deletion",
  returnToHome: "Return to Home",
  pleaseFillFields: "Please fill in all fields.",
  requestSubmitted: "Request Submitted",
  deleteAccountRequestReceived: "Your account deletion request has been received. Our team will verify your information, and your account will be permanently deleted within 24 hours.",
  close: "Close",
  goBackHome: "Go Back Home",

  loadingAddresses: "Loading addresses...",

  // Badge on the address the customer has selected. Named for the field it
  // reflects (`isActive`), not the retired `PRIMARY` address *type* — the two
  // are unrelated and sharing the word conflated them.
  active: "ACTIVE",

  noSavedAddressesFound: "No saved addresses found.",

  vouchersDescription: "Save more on your favorite meals with DeliGo vouchers.",
  available: "Available",
  expired: "Expired",
  loadingOffers: "Loading offers...",
  noExpiredVouchers: "No expired vouchers",
  noExpiredVouchersDescription:
    "All your used or timed-out vouchers will appear here. Currently, you are all caught up!",
  noAvailableVouchers: "No available vouchers.",
  copied: "Copied",
  // Vouchers: an offer without a code (5 Dec 2026).
  voucherNoCodeNeeded: "No code needed",
  voucherAppliedAutomatically: "Applied automatically at checkout",
  copy: "Copy",
  termsAndConditionsApply: "T&C Apply",
  failedToCopyCode: "Failed to copy code",
  failedToLoadOffers: "Failed to load offers",
  expiresInOneDay: "Expires in 1 day",
  expiresIn: "Expires in",
  days: "days",
  loginFastReliable:
    "Fast, reliable food delivery with a simple sign-in experience.",
  welcomeBack: "Welcome Back",
  loginOrCreateAccount: "Login or create an account",

  mobile: "Mobile",

  // The line under "Login or create an account", which changes with the tab and
  // the step. It used to be four hardcoded English strings in `useLoginFlow`,
  // so a Portuguese customer read the whole login flow's instructions in
  // English. The email variant is the one that carries the spam warning: an OTP
  // mail is a one-off from an unfamiliar sender, which is exactly what filters
  // hold back, and a customer who never thinks to look there just concludes the
  // login is broken.
  loginHintMobile: "Use your phone number to request a login OTP.",
  loginHintEmail: "Use your email address to request a login OTP.",
  loginHintOtpMobile: "Enter the OTP sent to your phone.",
  loginHintOtpEmail:
    "Enter the OTP sent to your email. If it isn't there, check your spam folder.",
  // The words of `loginHintOtpEmail` the login page shows in bold. Must
  // appear in that line exactly as written here.
  loginHintSpamFolder: "spam folder",

  enterOtp: "Enter OTP",

  selectCountryCode: "Select country code",
  chooseCountryAndDialCode: "Choose your country and dial code",

  referralCodeOptional: "Referral code (optional)",

  sendingOtp: "Sending OTP...",

  changeDetails: "Change details",

  verifyOtp: "Verify OTP",
  verifyingOtp: "Verifying...",

  resendOtp: "Resend OTP",
  phoneRequiredTitle: "Add your mobile number to order",
  phoneRequiredBody: "The store and your rider need a number that works to reach you. Verify it with a code we send by SMS — your cart stays as it is.",
  phoneUnverifiedBody: "Your mobile number isn't verified yet. Send yourself a code by SMS to confirm it — your cart stays as it is.",
  phoneRequiredToOrder: "Verify your mobile number to place this order.",
  phoneCodeSent: "Code sent by SMS.",
  phoneVerifiedCanOrder: "Mobile number verified. You can place your order.",
  resendingOtp: "Resending OTP...",

  otpSentTo: "OTP sent to",

  // Replaces the generic `otpSentTo` caption on phone sends, which name their
  // channel; email sends have none.
  otpSentViaSms: "Code sent by SMS to",
  otpErrorDeliveryFailed: "We couldn't send the code. Please check the number or email and try again in a moment.",
  otpErrorAttemptsExceeded: "Too many wrong codes. For your security, sign-in is paused for 15 minutes. You can try again at {time}.",
  otpErrorAttemptsExceededShort: "Too many wrong codes. Please wait 15 minutes and try again.",
  loginErrorPhoneCountry: "Only Portuguese (+351) mobile numbers can be used.",
  socialLinkTitle: "Link your {provider} account",
  socialLinkSubtitle: "This email already has a DeliGo account",
  socialLinkHint: "We sent a 6-digit code to {email}. Enter it to link {provider} to your existing account.",
  socialLinkHintNoEmail: "We sent a 6-digit code to the email on your DeliGo account. Enter it to link {provider} to that account.",
  socialLinkVerify: "Verify & link {provider}",
  socialLinkCodeSent: "Code sent. Check your email, including the spam folder.",

  // Login form errors we word ourselves (17 Oct 2026). The server's own text
  // for a bad number was a generic "Validation failed. Please check the
  // highlighted fields…", with nothing highlighted.
  loginErrorPhoneRequired: "Enter your mobile number.",
  loginErrorPhoneInvalid: "Enter a valid Portuguese mobile number — 9 digits, e.g. 912 345 678.",
  loginErrorEmailRequired: "Enter your email address.",
  loginErrorEmailInvalid: "Enter a valid email address, e.g. name@example.com.",
  loginErrorRequestOtpFirst: "Request a new OTP first.",
  loginErrorEnterOtp: "Enter the OTP sent to you.",
  loginErrorNoSession: "We couldn't sign you in. Please request a new code and try again.",
  // Resend lock. The time is composed in JSX after this ("Resend OTP in 4:59").
  resendOtpIn: "Resend OTP in",
  // Send OTP pressed again for the same number or email while the last code
  // is still within its resend lock: no new code is sent.
  otpAlreadySent: "We already sent a code. Enter it below, or request a new one when the timer ends.",

  // Social login. `orWith` labels the rule separating the OTP form from the
  // provider buttons.
  orWith: "or with",
  continueWithGoogle: "Continue with Google",
  continueWithFacebook: "Continue with Facebook",
  socialLoginFailed: "Sign-in failed. Please try again.",
  // Facebook only returns an email if the account has a *confirmed* one on
  // file. That is a common state for phone-first accounts and is not something
  // we can fix, so the copy offers a way forward instead of just failing.
  socialEmailRequired:
    "We could not get your email address from that account. Allow email access and try again, or log in with your phone number.",
  socialAccountAlreadyLinked:
    "That account is already connected to another DeliGo user.",
  socialUnavailable: "This sign-in option is temporarily unavailable.",

  byContinuingAgree: "By continuing, you agree to our",

  selectLanguage: "Select Language",

  english: "English",
  portuguese: "Português",

  deviceLimitExceeded: "Device Limit Exceeded",
  deviceLimitExceededDescription:
    "You have reached your maximum device limit. Do you want to remove an existing session and log in here?",

  removeSession: "Remove",
  portugues: "Português",
  // Plain letters, bolded by CSS in Footer.tsx — see the note in pt.ts.
  footerDescription:
    "DeliGo is a technology marketplace platform that connects customers, merchants, and independent couriers.",
  aboutSlogan:
    "𝗗𝗲𝗹𝗶𝗚𝗼 𝗶𝘀 𝗮 𝘁𝗲𝗰𝗵𝗻𝗼𝗹𝗼𝗴𝘆 𝗺𝗮𝗿𝗸𝗲𝘁𝗽𝗹𝗮𝗰𝗲 𝗽𝗹𝗮𝘁𝗳𝗼𝗿𝗺 𝘁𝗵𝗮𝘁 𝗰𝗼𝗻𝗻𝗲𝗰𝘁𝘀 𝗰𝘂𝘀𝘁𝗼𝗺𝗲𝗿𝘀, 𝗺𝗲𝗿𝗰𝗵𝗮𝗻𝘁𝘀, 𝗮𝗻𝗱 𝗶𝗻𝗱𝗲𝗽𝗲𝗻𝗱𝗲𝗻𝘁 𝗰𝗼𝘂𝗿𝗶𝗲𝗿𝘀.",
  company: "Company",
  aboutUs: "About Us",
  partnerWithUs: "Partner with us",
  fleetManager: "Fleet Manager",

  contactUs: "Contact Us",
  faqs: "FAQs",

  getTheApp: "Get the app",
  mobileExperience: "Enjoy the full experience on your mobile device.",

  allRightsReserved: "All rights reserved.",

  aboutDeligo: "About DeliGo",

  aboutHeroSubtitle: "Delivering Convenience, Connecting Communities",

  aboutParagraph1:
    "DeliGo is a next-generation digital platform that brings together food delivery, grocery shopping, courier services, logistics solutions, and future mobility services into one powerful ecosystem. We are committed to transforming how people, businesses, and communities connect by providing fast, reliable, and technology-driven services across Portugal and beyond.",

  aboutParagraph2:
    "More than a delivery company, DeliGo is a technology platform built to solve everyday challenges. Whether it's delivering a meal within minutes, helping local merchants reach more customers, supporting businesses with logistics solutions, or creating new earning opportunities for drivers and delivery partners, DeliGo is designed to make life easier and business more efficient.",

  aboutParagraph3:
    "Our platform combines innovation, intelligent logistics, real-time tracking, secure digital payments, and customer-focused service to ensure a seamless experience for everyone who uses DeliGo.",

  whatMakesDeligoDifferent: "What Makes DeliGo Different?",

  allInOneServiceEcosystem: "All-in-One Service Ecosystem",

  comprehensiveSuite:
    "A comprehensive suite of integrated everyday services tailored for modern needs:",

  technologyDrivenOperations: "Technology-Driven Operations",

  technologyDrivenOperationsDescription:
    "Advanced software and automation help optimize deliveries, routes, driver performance, and customer experiences.",
  empoweringLocalBusinesses: "Empowering Local Businesses",
  empoweringLocalBusinessesDescription:
    "We help restaurants, supermarkets, pharmacies, retailers, and local merchants grow their sales through digital transformation and wider customer reach.",

  realTimeVisibility: "Real-Time Visibility",
  realTimeVisibilityDescription:
    "Customers and businesses can track orders, deliveries, and fleet operations in real time.",

  flexibleEarningOpportunities: "Flexible Earning Opportunities",
  flexibleEarningOpportunitiesDescription:
    "DeliGo creates income opportunities for delivery partners, drivers, fleet owners, and independent contractors.",

  smartLogisticsNetwork: "Smart Logistics Network",
  smartLogisticsNetworkDescription:
    "Our intelligent dispatch and route optimization systems reduce delivery times and improve efficiency.",

  businessGrowthPartner: "Business Growth Partner",
  businessGrowthPartnerDescription:
    "We provide merchants and enterprise clients with powerful tools, analytics, marketing support, and logistics solutions to help them scale.",

  customerCentricInnovation: "Customer-Centric Innovation",
  customerCentricInnovationDescription:
    "Every feature we build is designed to improve convenience, reliability, affordability, and user satisfaction.",

  dataDrivenDecisionMaking: "Data-Driven Decision Making",
  dataDrivenDecisionMakingDescription:
    "Our platform uses analytics and performance insights to continuously improve service quality and operational efficiency.",

  scalableInfrastructure: "Scalable Infrastructure",
  scalableInfrastructureDescription:
    "DeliGo is built with a modern technology architecture capable of supporting rapid expansion across multiple cities and countries.",

  sustainabilityCommitment: "Sustainability Commitment",
  sustainabilityCommitmentDescription:
    "We are committed to supporting environmentally responsible delivery operations and the future adoption of electric mobility solutions.",

  communityImpact: "Community Impact",
  communityImpactDescription:
    "By connecting customers, merchants, and service providers, DeliGo helps strengthen local economies and create long-term economic opportunities.",
  ourVision: "Our Vision",

  ourVisionDescription:
    "To become one of Europe's most trusted and innovative delivery, logistics, and mobility ecosystems, creating smarter connections between people, businesses, and communities.",

  ourCoreValues: "Our Core Values",

  ourMission: "Our Mission",

  innovation: "Innovation",
  innovationDescription: "Continuously developing smarter solutions.",

  reliability: "Reliability",
  reliabilityDescription: "Delivering on our promises every time.",

  integrity: "Integrity",
  integrityDescription:
    "Building trust through transparency and accountability.",

  customerSuccess: "Customer Success",
  customerSuccessDescription:
    "Putting customers at the center of everything we do.",

  excellence: "Excellence",
  excellenceDescription:
    "Striving for the highest standards in service and operations.",

  sustainability: "Sustainability",
  sustainabilityDescription:
    "Supporting responsible growth and environmental awareness.",

  missionItem1: "Simplify everyday life through technology.",

  missionItem2: "Deliver exceptional customer experiences.",

  missionItem3: "Empower local businesses to thrive digitally.",

  missionItem4: "Create sustainable earning opportunities.",

  missionItem5: "Build a reliable and intelligent logistics network.",

  missionItem6: "Drive innovation in mobility and delivery services.",

  missionItem7: "Expand across European markets with scalable solutions.",

  deligoPromise: "DELIGO PROMISE",

  deligoPromiseTagline: "Fast. Reliable. Connected.",

  deligoPromiseDescription:
    "At DeliGo, we don't just deliver products. We deliver convenience, opportunity, growth, and meaningful connections that improve everyday life. Our goal is to become the platform people trust whenever they need something delivered, transported, or connected.",

  foodDelivery: "Food Delivery",

  groceryDelivery: "Grocery Delivery",

  courierParcelServices: "Courier & Parcel Services",

  lastMileLogistics: "Last-Mile Logistics",

  fleetManagementSolutions: "Fleet Management Solutions",

  deligoRideMobilityPlatform: "DeliGo Ride Mobility Platform",

  searchFaqs: "Search FAQs...",

  driverPartnerFaqs: "Driver & Delivery Partner FAQs",

  rideFleetManagement: "Ride & Fleet Management",

  securityPrivacyInnovation: "Security, Privacy & Innovation",

  questionsLabel: "Questions",

  deligoTagline: "DeliGo – Delivering Convenience, Empowering Communities.",

  // Hero & Search

  contactTitle: "Contact Us",

  // Category Titles

  rideFleetFaqs: "Ride & Fleet Management",
  securityInnovationFaqs: "Security, Privacy & Innovation",

  tagline: "DeliGo – Delivering Convenience, Empowering Communities.",

  // General FAQs (5 items)
  general_q5: "Is DeliGo available on Android and iOS?",
  general_a5: "Yes, DeliGo is available on both Android and iOS platforms.",

  // Merchant FAQs (6 items)
  merchant_q6: "Does DeliGo help promote my business?",
  merchant_a6:
    "Yes. DeliGo offers marketing campaigns, featured listings, promotions, and digital visibility opportunities.",

  // Ride & Fleet FAQs (6 items)
  ride_q1: "What is DeliGo Ride?",
  ride_a1:
    "DeliGo Ride is an upcoming ride-hailing service that connects passengers with licensed drivers through a secure mobile platform.",
  ride_q2: "Will DeliGo Ride offer airport transfers?",
  ride_a2: "Yes. Airport transfers and scheduled rides will be available.",
  ride_q3: "How will passenger safety be ensured?",
  ride_a3:
    "Safety features include driver verification, GPS tracking, ride monitoring, emergency assistance, and customer support.",
  ride_q4: "What is DeliGo Fleet Management?",
  ride_a4:
    "A smart platform designed to help businesses manage vehicles, drivers, routes, performance, and operational efficiency.",
  ride_q5: "Who can use DeliGo Fleet Management?",
  ride_a5:
    "Logistics companies, transportation providers, delivery businesses, and enterprise fleets.",
  ride_q6: "Does DeliGo provide vehicle tracking?",
  ride_a6:
    "Yes. Real-time vehicle tracking and performance monitoring are available through the fleet dashboard.",

  // Security & Innovation FAQs (6 items)
  security_q4: "What future services will DeliGo introduce?",
  security_a4:
    "Future services include DeliGo Ride, electric mobility solutions, advanced logistics services, fleet technology, and AI-powered delivery optimization.",
  security_q5: "What makes DeliGo different?",
  security_a5:
    "DeliGo combines delivery, logistics, mobility, and fleet management services into one integrated platform, creating a complete ecosystem for customers and businesses.",
  security_q6: "How can I stay updated about DeliGo?",
  security_a6:
    "Visit our website, follow our social media channels, or subscribe to our updates and newsletters.",
  contactPageTitle: "Contact DeliGo",
  contactPageSubtitle:
    "We'd love to hear from you. Whether you have a question, need support, want to partner with us, or simply want to learn more about DeliGo, our team is here to help.",

  // Contact Cards
  contactCallTitle: "Call Us",
  contactCallDetail1: "+351 21 757 0184",
  contactCallDetail2: "+351 932 164 451",
  contactEmailTitle: "Email Us",
  contactEmailDetail1: "contact@deligo.pt",
  contactEmailDetail2: "geral@deligo.pt",
  contactVisitTitle: "Visit Us",
  contactVisitDetail1: "Rua Joaquim Agostinho 16C",
  contactVisitDetail2: "1750-126 Lisbon, Portugal",
  contactWebsiteTitle: "Website",
  contactWebsiteDetail1: "www.deligo.pt",

  // Location Section
  contactLocationTitle: "Visit Our Office",
  contactLocationDescription:
    "Located in Lisbon, Portugal, DeliGo is building the future of delivery, logistics, mobility, and digital commerce.",
  contactAddressLine1: "Rua Joaquim Agostinho 16C",
  contactAddressLine2: "1750-126 Lisbon, Portugal",
  contactEmailButton: "Email Us",
  contactWhatsAppButton: "WhatsApp Us",

  // CTA Section
  contactCtaTitle: "Need Help?",
  contactCtaDescription:
    "Our team is ready to assist you with any questions, support requests, partnerships, or business inquiries.",

  privacyHeroTitle: "Privacy Policy",
  privacyHeroDescription:
    'This Privacy Policy explains how DeliGo ("DeliGo", "we", "us", or "our") collects, uses, discloses, and safeguards your information when you use our websites, apps, and services.',

  // Sidebar / Nav links
  privacyNavWhoWeAre: "Who we are",
  privacyNavDataCollect: "Data we collect",
  privacyNavHowWeUse: "How we use",
  privacyNavLegalBases: "Legal bases",
  privacyNavSharing: "Sharing",
  privacyNavCookies: "Cookies",
  privacyNavRetention: "Retention",
  privacyNavRights: "Your rights",
  privacyNavSecurity: "Security",
  privacyNavInternational: "International transfers",
  privacyNavChildren: "Children",
  privacyNavChanges: "Changes",
  privacyNavDeletion: "Delete Account",
  privacyNavContact: "Contact us",

  // Section: Who we are
  privacyWhoWeAreTitle: "1) Who we are",
  privacyWhoWeAreText:
    'DeliGo LDA is the data controller for personal data processed via our websites, apps and platforms (collectively, the "Services"). Registered office: [add company address]. Contact: info@deligoeu.com. If you access DeliGo through a business or fleet partner, that partner may be an independent controller for its own processing.',

  // Section: Data we collect
  privacyDataCollectTitle: "2) Data we collect",
  privacyDataYouProvideTitle: "Information you provide",
  privacyDataYouProvideItems: [
    "Account details (name, email, phone, password).",
    "Profile and verification data (ID, TVDE/driver licence, vehicle docs, vendor/business info).",
    "Addresses, delivery instructions, support messages, reviews.",
    "Payment details (tokenized by our payment processors; we don't store full card numbers).",
  ],
  privacyDataAutoTitle: "Information we collect automatically",
  privacyDataAutoItems: [
    "Device and log data (IP, browser, OS version, app version, timestamps, crash logs).",
    "Usage data (pages viewed, features used, referral URLs, campaign attribution).",
    "Approximate or precise location when you allow location services (for rides/deliveries).",
    "Cookies, pixels and similar technologies (see Cookies).",
  ],
  privacyDataThirdPartyNote:
    "We may also receive data from third parties (e.g., identity verification services, payment providers, fleet or business partners) where lawful.",

  // Section: How we use
  privacyHowUseTitle: "3) How we use your information",
  privacyHowUseItems: [
    "Provide and operate the Services (account creation, orders, rides, deliveries, payouts).",
    "Verify identity, eligibility and compliance (e.g., driver/vendor onboarding).",
    "Process payments, prevent fraud and ensure platform safety.",
    "Communicate with you (service messages, support, policy updates, marketing with consent where required).",
    "Improve and personalize the Services, analytics and performance monitoring.",
    "Comply with legal obligations and enforce our Terms.",
  ],

  // Section: Legal bases
  privacyLegalBasesTitle: "4) Legal bases for processing (GDPR/EU)",
  privacyLegalBasesItems: [
    "Contract: To deliver the Services you request (e.g., rides, deliveries, account & payouts).",
    "Legitimate interests: Platform safety, fraud prevention, analytics, product improvement, limited direct marketing.",
    "Consent: Where required for marketing, cookies/analytics, or precise location sharing.",
    "Legal obligation: Tax, accounting, regulatory, and safety requirements.",
  ],

  // Section: Sharing
  privacySharingTitle: "5) When we share your information",
  privacySharingItems: [
    "Service providers (processors): Cloud hosting, analytics, customer support tools, ID verification, and payment processors—bound by contracts to protect your data.",
    "Transaction parties: Drivers, couriers, vendors, fleet or business admins to fulfill your order/ride.",
    "Legal and safety: Law enforcement, regulators, or to protect rights, safety and property.",
    "Corporate events: In mergers, acquisitions or reorganization, with reasonable notice.",
  ],

  // Section: Cookies
  privacyCookiesTitle: "6) Cookies & similar technologies",
  privacyCookiesText:
    "We use essential cookies to run our site, and optional analytics/marketing cookies to understand usage and improve performance. You can control non-essential cookies via our cookie banner or your browser settings. Blocking some cookies may affect functionality.",

  // Section: Retention
  privacyRetentionTitle: "7) Data retention",
  privacyRetentionText:
    "We keep personal data only as long as necessary for the purposes described above—typically for the life of your account and for a period required by law (e.g., tax and accounting). When data is no longer needed, we securely delete or anonymize it.",

  // Section: Security
  privacySecurityTitle: "8) Security",
  privacySecurityText:
    "We implement administrative, technical, and physical safeguards (encryption in transit, access controls, logging, least-privilege, regular reviews). No method of transmission or storage is 100% secure; we work continuously to enhance our protections.",

  // Section: International transfers
  privacyInternationalTitle: "9) International data transfers",
  privacyInternationalText:
    "Where data is transferred outside the EEA/UK, we use lawful transfer mechanisms such as the European Commission's Standard Contractual Clauses and additional safeguards as appropriate.",

  // Section: Your rights
  privacyRightsTitle: "10) Your privacy rights",
  privacyRightsLead: "Depending on your location, you may have the right to:",
  privacyRightsItems: [
    "Access, correct, or delete your personal data.",
    "Object to or restrict certain processing, and withdraw consent where we rely on consent.",
    "Receive a portable copy of your data.",
    "Lodge a complaint with your local data protection authority.",
  ],
  privacyRightsContact:
    "To exercise rights, contact us at privacy@deligoeu.com. We may need to verify your identity.",

  // Section: Account Deletion
  privacyDeletionTitle: "11) Account Deletion",
  privacyDeletionText:
    "You have the right to request deletion of your DeliGo account and associated personal data. Once your account is deleted, you may lose access to services, history, and stored information.",
  privacyDeletionRequestText:
    "To request account deletion, please visit our dedicated page:",
  privacyDeletionButton: "Request Account Deletion",
  privacyDeletionNote:
    "Note: Some data may be retained for legal, tax, or regulatory purposes.",

  // Section: Children
  privacyChildrenTitle: "12) Children’s privacy",
  privacyChildrenText:
    "Our Services are not intended for individuals under 16. We do not knowingly collect personal data from children. If you believe a child has provided us data, please contact us to remove it.",

  // Section: Changes
  privacyChangesTitle: "13) Changes to this policy",
  privacyChangesText:
    'We may update this Privacy Policy from time to time. We will post the updated version on this page and adjust the "Last updated" date above. Significant changes may be notified via email or in-app notice.',
  privacyChangesDataProtectionTitle: "Data Protection Authority",
  privacyChangesDataProtectionText:
    "If you are in the EEA, you can contact your local authority. In Portugal: Comissão Nacional de Proteção de Dados (CNPD).",
  // Data you provide (4 items)
  privacyDataYouProvide1: "Account details (name, email, phone, password).",
  privacyDataYouProvide2:
    "Profile and verification data (ID, TVDE/driver licence, vehicle docs, vendor/business info).",
  privacyDataYouProvide3:
    "Addresses, delivery instructions, support messages, reviews.",
  privacyDataYouProvide4:
    "Payment details (tokenized by our payment processors; we don't store full card numbers).",

  // Data auto (4 items)
  privacyDataAuto1:
    "Device and log data (IP, browser, OS version, app version, timestamps, crash logs).",
  privacyDataAuto2:
    "Usage data (pages viewed, features used, referral URLs, campaign attribution).",
  privacyDataAuto3:
    "Approximate or precise location when you allow location services (for rides/deliveries).",
  privacyDataAuto4: "Cookies, pixels and similar technologies (see Cookies).",

  // How we use (6 items)
  privacyHowUse1:
    "Provide and operate the Services (account creation, orders, rides, deliveries, payouts).",
  privacyHowUse2:
    "Verify identity, eligibility and compliance (e.g., driver/vendor onboarding).",
  privacyHowUse3: "Process payments, prevent fraud and ensure platform safety.",
  privacyHowUse4:
    "Communicate with you (service messages, support, policy updates, marketing with consent where required).",
  privacyHowUse5:
    "Improve and personalize the Services, analytics and performance monitoring.",
  privacyHowUse6: "Comply with legal obligations and enforce our Terms.",

  // Legal bases (4 items)
  privacyLegalBases1:
    "Contract: To deliver the Services you request (e.g., rides, deliveries, account & payouts).",
  privacyLegalBases2:
    "Legitimate interests: Platform safety, fraud prevention, analytics, product improvement, limited direct marketing.",
  privacyLegalBases3:
    "Consent: Where required for marketing, cookies/analytics, or precise location sharing.",
  privacyLegalBases4:
    "Legal obligation: Tax, accounting, regulatory, and safety requirements.",

  // Sharing (4 items)
  privacySharing1:
    "Service providers (processors): Cloud hosting, analytics, customer support tools, ID verification, and payment processors—bound by contracts to protect your data.",
  privacySharing2:
    "Transaction parties: Drivers, couriers, vendors, fleet or business admins to fulfill your order/ride.",
  privacySharing3:
    "Legal and safety: Law enforcement, regulators, or to protect rights, safety and property.",
  privacySharing4:
    "Corporate events: In mergers, acquisitions or reorganization, with reasonable notice.",

  // Your rights (4 items)
  privacyRights1: "Access, correct, or delete your personal data.",
  privacyRights2:
    "Object to or restrict certain processing, and withdraw consent where we rely on consent.",
  privacyRights3: "Receive a portable copy of your data.",
  privacyRights4:
    "Lodge a complaint with your local data protection authority.",
  // Terms Page
  termsHeroTitle: "Terms and Conditions",
  termsIntroTitle: "Customer Terms & Conditions",
  termsIntroDescription:
    "By using DeliGo products and services as a customer, you agree to the applicable terms below. Choose a category to view the detailed terms for that product.",
  termsCategoriesHeading: "Categories",
  termsCustomerSectionTitle: "Customer Terms & Conditions",
  termsCustomerSectionDescription:
    "Please read these terms carefully. They govern your use of DeliGo services as a customer.",
  termsContactSupportHelper:
    "Have questions? Contact our support team anytime.",
  termsContactSupportButton: "Contact Support",

  // Category names
  categoryRides: "Rides",
  categoryMicromobility: "Micromobility",
  categoryDeliGoDrive: "DeliGo Drive",
  categoryDelivery: "Delivery",
  categoryInsurance: "Insurance",
  categoryDeliGoBusiness: "DeliGo Business",
  categoryVendors: "Vendors",
  categoryOther: "Other",

  // Terms category detail pages
  termsBackToCategories: "Back to Terms",
  termsCategorySupplementNote:
    "These terms supplement DeliGo's general Customer Terms & Conditions, which also apply to this service.",
  termsViewGeneralTerms: "View general Customer Terms",
  termsCatRidesBody:
    "These terms govern your use of DeliGo Rides. They cover booking a trip, fare estimates and final pricing, driver and rider conduct, cancellations, and the safety expectations that apply during every journey.",
  termsCatMicromobilityBody:
    "These terms govern DeliGo Micromobility services such as scooters and e-bikes. They cover unlocking and ending a ride, parking rules, battery and vehicle care, local traffic regulations, and your responsibility for safe operation.",
  termsCatDriveBody:
    "These terms apply to drivers using DeliGo Drive. They cover onboarding and eligibility, accepting trips, earnings and payouts, rating standards, and the conduct expected while completing rides or deliveries.",
  termsCatDeliveryBody:
    "These terms govern DeliGo food and parcel Delivery. They cover placing orders, delivery time estimates, handling and handoff, missing or incorrect items, and the refund process when something goes wrong.",
  termsCatInsuranceBody:
    "These terms describe the Insurance coverage that may apply to eligible trips and deliveries. They explain what is and is not covered, how to report an incident, and the steps required to make a claim.",
  termsCatBusinessBody:
    "These terms apply to DeliGo Business accounts. They cover team and expense management, centralized billing, employee usage policies, and the administrative controls available to your organization.",
  termsCatVendorsBody:
    "These terms govern Vendors and partner stores on DeliGo. They cover menu and pricing accuracy, order preparation standards, food safety and packaging, commissions, and payout schedules.",
  termsCatOtherBody:
    "These terms cover additional DeliGo products and services not listed in the other categories. For anything not addressed here, our general Customer Terms & Conditions apply.",

  // Term cards
  termAccountRegistrationTitle: "Account Registration",
  termAccountRegistrationText:
    "To use DeliGo services, you must create an accurate account. You are responsible for maintaining the confidentiality of your login credentials. DeliGo reserves the right to suspend accounts with false information.",
  termPaymentsFeesTitle: "Payments & Fees",
  termPaymentsFeesText:
    "All payments are processed securely. By using DeliGo, you agree to pay all fees associated with your orders, rides, or deliveries. DeliGo may charge a service fee, which will be clearly shown before checkout.",
  termCancellationsRefundsTitle: "Cancellations & Refunds",
  termCancellationsRefundsText:
    "Cancellation policies vary by service (rides, food, etc.). Refunds are issued at DeliGo's discretion based on the specific circumstances. Please review the cancellation policy before confirming an order.",
  termDeliveryStandardsTitle: "Delivery & Service Standards",
  termDeliveryStandardsText:
    "DeliGo strives to provide timely and accurate services. However, we are not liable for delays caused by weather, traffic, or other force majeure events. Estimated delivery times are not guaranteed.",
  termProhibitedConductTitle: "Prohibited Conduct",
  termProhibitedConductText:
    "You agree not to misuse DeliGo services, including fraud, harassment, or violating any laws. DeliGo may terminate your account for such behavior without prior notice.",
  termPrivacyTitle: "Privacy & Data Protection",
  termPrivacyText:
    "Your personal data is handled according to our Privacy Policy and applicable laws (GDPR). DeliGo will never sell your data to third parties without your explicit consent.",
  termDisputeResolutionTitle: "Dispute Resolution",
  termDisputeResolutionText:
    "Any disputes shall first be attempted to be resolved amicably through DeliGo support. If unresolved, disputes will be subject to the laws of Portugal and exclusive jurisdiction of its courts.",
  termAmendmentsTitle: "Amendments",
  termAmendmentsText:
    "DeliGo may update these Terms from time to time. Continued use of the platform after changes constitutes acceptance. You will be notified of material changes via email or in-app notification.",
  filter: "Filter",
  clearAll: "Clear all",
  clearSearch: "Clear search",

  // Orders page search (searches Ongoing and History together).
  searchOrdersLabel: "Search your orders",
  searchOrdersPlaceholder: "Search by order ID, item, or partner",
  noMatchingOrders: "No matching orders here.",
  // Composed with a number in JSX — "3 in History" — because t() does not
  // interpolate. Kept as fragments for that reason, not as full sentences.
  inHistory: "in History",
  inOngoing: "in Ongoing",
  noResultsFound: "No results found.",

  // en.ts
  faqTitle: "Frequently Asked Questions",
  faqSubtitle: "Everything you need to know about DeliGo",
  faqSearchPlaceholder: "Search for questions...",
  faqQuestions: "questions",

  // Category titles
  generalQuestions: "About DeliGo",
  customerFaqs: "Customer FAQs",
  merchantFaqs: "Merchant FAQs",
  driverFaqs: "Courier FAQs",
  paymentSecurityFaqs: "Payments & Security",
  liabilityFaqs: "Liability & Responsibility",

  // General (4)
  general_q1: "What is DeliGo?",
  general_a1:
    "DeliGo is a technology marketplace and intermediary platform that connects customers, merchants, service providers, and independent couriers through a digital ecosystem. The platform enables users to discover, order, purchase, and receive products and services from independent third parties.",
  general_q2: "Does DeliGo sell products?",
  general_a2:
    "No. DeliGo does not own, manufacture, prepare, store, or sell any products. All products available through the platform are offered and sold by independent merchants.",
  general_q3: "Does DeliGo provide delivery services?",
  general_a3:
    "No. DeliGo does not provide transportation, courier, or delivery services. Deliveries are performed by independent couriers who use the platform.",
  general_q4: "What is DeliGo's role?",
  general_a4:
    "DeliGo acts solely as a technology provider and digital intermediary. The platform facilitates communication, order management, payment processing, and transaction support between customers, merchants, service providers, and independent couriers.",

  // Customer (7)
  customer_q1: "How do I create a DeliGo account?",
  customer_a1:
    "You can register through the DeliGo mobile application or website using your email address or mobile number.",
  customer_q2: "How do I place an order?",
  customer_a2:
    "Browse available merchants on the platform, select products or services, add them to your cart, and complete the checkout process.",
  customer_q3: "Who am I purchasing from?",
  customer_a3:
    "You are purchasing directly from the merchant or service provider listed on the platform. DeliGo is not the seller of any products or services.",
  customer_q4: "How can I track my order?",
  customer_a4:
    "Customers can monitor order status and delivery progress through the DeliGo platform when tracking information is available.",
  customer_q5: "What payment methods are accepted?",
  customer_a5:
    "Available payment methods may include credit cards, debit cards, digital wallets, bank transfers, and cash options where supported by merchants.",
  customer_q6: "Can I cancel an order?",
  customer_a6:
    "Cancellation availability depends on the merchant's policies and the order status at the time of the request.",
  customer_q7: "Who should I contact regarding product quality issues?",
  customer_a7:
    "Product quality, availability, preparation, packaging, and product-related concerns are the responsibility of the merchant supplying the product.",

  // Merchant (5)
  merchant_q1: "Who can join DeliGo?",
  merchant_a1:
    "Restaurants, grocery stores, supermarkets, pharmacies, bakeries, retail shops, florists, and other eligible businesses may apply to join the platform.",
  merchant_q2: "How do I become a merchant partner?",
  merchant_a2:
    "Businesses can register through the DeliGo Merchant Portal and submit the required business documentation for verification.",
  merchant_q3: "What benefits do merchants receive?",
  merchant_a3:
    "Merchants gain access to customers, digital order management, reporting tools, promotional opportunities, and marketplace visibility.",
  merchant_q4: "Who sets product prices?",
  merchant_a4:
    "Merchants are responsible for determining their own pricing, promotions, product availability, and business policies.",
  merchant_q5: "How are payments settled?",
  merchant_a5:
    "Payments are processed through the platform and settled according to the applicable merchant agreement.",

  // Courier (5)
  driver_q1: "Who are DeliGo couriers?",
  driver_a1:
    "Couriers are independent individuals or businesses that use the DeliGo platform to connect with delivery opportunities.",
  driver_q2: "Are couriers employed by DeliGo?",
  driver_a2:
    "No. Couriers operate independently and are not employees, agents, or representatives of DeliGo.",
  driver_q3: "How can I become a courier partner?",
  driver_a3:
    "Applicants can register through the DeliGo Courier Portal and submit the required documents for verification.",
  driver_q4: "What documents are required?",
  driver_a4:
    "Requirements may include identification documents, driving licenses, vehicle documents, insurance, and any permits required by local laws.",
  driver_q5: "Can I choose my own working hours?",
  driver_a5:
    "Yes. Independent couriers generally have flexibility regarding when and how often they use the platform.",

  // Payments & Security (3)
  security_q1: "Is my payment information secure?",
  security_a1:
    "DeliGo uses industry-standard security measures and secure payment technologies to help protect payment information.",
  security_q2: "Does DeliGo store credit card information?",
  security_a2:
    "Payment information is processed through authorized payment providers and handled in accordance with applicable security standards and privacy regulations.",
  security_q3: "How does DeliGo protect personal data?",
  security_a3:
    "DeliGo processes personal data in accordance with its Privacy Policy and applicable data protection laws, including GDPR where applicable.",

  // Liability (3)
  liability_q1: "Who is responsible for products sold on DeliGo?",
  liability_a1:
    "The merchant supplying the product is responsible for product quality, safety, legality, pricing, availability, and compliance with applicable regulations.",
  liability_q2: "Who is responsible for deliveries?",
  liability_a2:
    "Independent couriers are responsible for delivery and transportation services they provide through the platform.",
  liability_q3: "Is DeliGo responsible for disputes between users?",
  liability_a3:
    "DeliGo may assist with dispute resolution where appropriate but is not a party to transactions between customers, merchants, service providers, or couriers.",
  // Hero
  aboutTitle: "About DeliGo",
  aboutSubtitle: "Neutral Digital Marketplace & Super App Ecosystem",

  // Technology Marketplace Model
  techMarketplaceTitle: "1. Technology Marketplace Model",
  techMarketplaceText:
    "DeliGo operates exclusively as a neutral digital marketplace designed to dynamically connect independent customers, merchants, and self-employed couriers through a unified, high-performance ecosystem. This modern model establishes an open framework where every participant retains structural autonomy while benefiting from the shared network infrastructure.",

  regulatoryClarificationTitle:
    "Important Regulatory and Operational Clarification",
  regulatoryClarificationText:
    "DeliGo is not a seller, retailer, logistics provider, or delivery contractor. The platform does not sell corporate products, stock inventory, or provide transport services directly. Instead, it functions strictly as a digital intermediary that facilitates secure, high-efficiency commercial transactions and real-time handshakes between independent marketplace parties.",

  // Multi-Service Super App
  superAppTitle: "2. Multi-Service Super App Architecture",
  superAppIntro:
    "The DeliGo platform is natively engineered to scale seamlessly beyond traditional logistics, evolving into a centralized everyday multi-service ecosystem across European markets:",
  superAppServices: [
    "Food Delivery: Dynamic interactive menu interfaces and localized restaurant marketplace networks.",
    "Grocery Delivery: High-volume item curation, inventory sync windows, and neighborhood retail options.",
    "Pharmacy Delivery: Secure operational pipelines tailored for essential personal care and medical fulfillment.",
    "Courier & Parcel Services: Dedicated peer-to-peer and point-to-point courier request engines.",
    "Last-Mile Logistics & Fleet Management: Scalable routing infrastructures customized for enterprise fleet partners.",
    "Ride-Hailing Services & Mobility: On-demand urban transit technology designed to simplify inner-city navigation.",
  ],
  superAppFooter: "One unified app interface. Multiple everyday solutions.",

  // Merchant Empowerment
  merchantTitle: "3. Merchant Empowerment Toolkit",
  merchantBullets: [
    "Intuitive digital storefront creation and branding tools.",
    "Robust order management and operational tracking panels.",
    "Advanced business analytics and behavior dashboard frameworks.",
    "In-app marketing, promotional execution, and visibility mechanics.",
    "Direct customer engagement and loyalty maximization modules.",
  ],

  // Independent Courier Framework
  courierTitle: "4. Independent Courier Framework",
  courierBullets: [
    "Autonomous schedule control and dynamic active-status settings.",
    "Full preference settings for localized delivery areas and neighborhood corridors.",
    "Flexible earning models aligned with independent lifestyle requirements.",
  ],

  // Advanced Technology Infrastructure
  advancedTechTitle: "5. Advanced Technology Infrastructure",

  aiSmartMatching: "AI-Powered Smart Matching Engine",
  aiSmartMatchingText:
    "Using predictive machine learning models, DeliGo mathematically maps customer demand metrics against current merchant capacities and optimal courier geolocations. This automated optimization minimizes terminal wait times, optimizes delivery path length, and drives marketplace operational velocity.",

  realTimeTransparency: "Real-Time Transparency Architecture",
  realTimeTransparencyText:
    "Full behavioral trust is achieved across the platform ecosystem through the real-time tracking of every active order variable. Stakeholders receive instant notifications, fluid map updates reflecting courier movements, and cryptographically sound, unalterable digital transactional ledgers.",

  dataIntelligence: "Data-Driven Marketplace Intelligence",
  dataIntelligenceText:
    "By transforming raw platform signals into actionable, anonymized market intelligence datasets, DeliGo assists partner merchants in identifying macro trends, managing localized inventory levels, and securing data-driven long-term profitability.",

  // Scalability, Sustainability & Security
  scalabilityTitle: "6. Scalability, Sustainability & Security",

  expansionStrategy: "European Expansion Strategy",
  expansionStrategyText:
    "Built upon a microservices cloud architecture, DeliGo is optimized for immediate deployment across diverse cross-border metropolitan regions, allowing for swift adaptation to localized legal frameworks while maintaining standardized, high-caliber platform performance.",

  sustainableInfra: "Sustainable Digital Infrastructure",
  sustainableInfraText:
    "Environmental conscientiousness is explicitly coded into platform route planning. By deploying smart multi-order routing algorithms, DeliGo effectively minimizes carbon overheads, truncates unnecessary travel distances, and prioritizes alternative energy transportation modes and electric mobility integration.",

  secureProtocols: "Secure Digital Marketplace Protocols",
  secureProtocolsText:
    "Complete platform protection is engineered across every touchpoint through standard encrypted payment checkouts, secure independent identity validation protocols, layered data privacy controls, and proactive fraud prevention algorithms.",

  // Corporate Contacts
  contactsTitle: "Corporate Contacts & Communications",
  website: "Official Website: www.deligo.pt",
  supportEmail: "Corporate Support Email: contact@deligo.pt",
  headquarters:
    "Headquarters Address: Rua Joaquim Agostinho 16C, 1750-126 Lisboa, Portugal",
  whatsapp: "Corporate WhatsApp: +351 932 164 451",
  telephone: "Office Telephone: +351 217 570 184",

  // 2. Multi-Service Super App Architecture
  superAppService1:
    "Food Delivery: Dynamic interactive menu interfaces and localized restaurant marketplace networks.",
  superAppService2:
    "Grocery Delivery: High-volume item curation, inventory sync windows, and neighborhood retail options.",
  superAppService3:
    "Pharmacy Delivery: Secure operational pipelines tailored for essential personal care and medical fulfillment.",
  superAppService4:
    "Courier & Parcel Services: Dedicated peer-to-peer and point-to-point courier request engines.",
  superAppService5:
    "Last-Mile Logistics & Fleet Management: Scalable routing infrastructures customized for enterprise fleet partners.",
  superAppService6:
    "Ride-Hailing Services & Mobility: On-demand urban transit technology designed to simplify inner-city navigation.",

  // 3. Merchant Empowerment Toolkit
  merchantBullet1: "Intuitive digital storefront creation and branding tools.",
  merchantBullet2: "Robust order management and operational tracking panels.",
  merchantBullet3:
    "Advanced business analytics and behavior dashboard frameworks.",
  merchantBullet4:
    "In-app marketing, promotional execution, and visibility mechanics.",
  merchantBullet5:
    "Direct customer engagement and loyalty maximization modules.",

  // 4. Independent Courier Framework
  courierBullet1:
    "Autonomous schedule control and dynamic active-status settings.",
  courierBullet2:
    "Full preference settings for localized delivery areas and neighborhood corridors.",
  courierBullet3:
    "Flexible earning models aligned with independent lifestyle requirements.",

  // --- Phase 1: static UI copy (Issue_solve_plan.md) ---
  featured: "FEATURED",
  deleteLabel: "Delete",
  deleteAddress: "Delete Address",
  deleteAddressConfirm:
    "Are you sure you want to delete this address? This action cannot be undone.",
  goBack: "Go Back",
  referenceLabel: "Reference",
  weekendSpecial: "Weekend Special",
  weekendSpecialOffer: "Get 10 € off orders over 50 €",
  unlockExclusiveFeatures: "Unlock Exclusive Features",
  unlockExclusiveFeaturesDesc:
    "Use the app regularly and place more orders to unlock and enjoy these exclusive features.",

  // The four DeliGo Pro perks. Hardcoded in the component until now, which is
  // why a Portuguese customer was reading them in English.
  proFreeDelivery: "Free Delivery",
  proFreeDeliveryDesc: "Enjoy free delivery on every order",
  proExclusiveVouchers: "Exclusive Vouchers",
  proExclusiveVouchersDesc: "Access member-only discount codes",
  proPrioritySupport: "Priority Support",
  proPrioritySupportDesc: "Skip the queue with dedicated support",
  proBonusRewardPoints: "Bonus Reward Points",
  proBonusRewardPointsDesc: "Earn 2× points on every purchase",
  // Dismisses a panel that only tells you things — there is nothing to cancel.
  ok: "Ok",
  selectedLocation: "Selected Location",
  onThisPage: "On this page",
  priceDetailsOfCart: "Price details of your cart",
  grandTotal: "Grand Total",
  subtotalExclServiceFee: "Subtotal (excl. Service Fee)",
  notSignedIn: "Not signed in.",
  notSignedInExplore:
    "You can explore the map and pick a location, but you need to",
  notSignedInSaveSuffix: "to save your address.",
  logInLink: "log in",

  // --- Phase 3: toasts, errors, empty/loading & route messages ---
  locationNotDetected: "Location not detected yet. Please wait or use GPS.",
  streetRequired: "Street address is required.",
  houseApartmentFloorRequired: "House / apartment / floor is required.",
  cityRequired: "City is required.",
  locationSavedLocally: "Location saved locally!",
  failedToSaveLocation: "Failed to save location.",
  pleaseLogInToSaveAddress: "Please log in to save your address.",
  userNotLoaded: "User not loaded. Please refresh.",
  enterNewEmailToUpdate: "Please enter a new email address to update",
  otpSentToNewEmail: "OTP sent to your new email address",
  pleaseEnterOtp: "Please enter OTP",
  emailUpdatedSuccessfully: "Email updated successfully",
  enterNewMobileToUpdate: "Please enter a new mobile number to update",
  otpSentToNewMobile: "OTP sent to your new mobile number",
  mobileUpdatedSuccessfully: "Mobile number updated successfully",
  userIdNotFound: "User ID not found",
  profileUpdatedSuccessfully: "Profile updated successfully!",
  referralCodeCopied: "Referral code copied to clipboard",
  failedToCopyReferralCode: "Failed to copy referral code",
  referralInfoCopied: "Referral information copied to clipboard",
  failedToShareReferralCode: "Failed to share referral code",
  // Referral Share Code menu (17 Oct 2026). The message is composed in JSX:
  // "<intro> MR.X7FXX — <outro>: https://…/login?ref=MR.X7FXX".
  shareViaWhatsApp: "WhatsApp",
  shareViaEmail: "Email",
  copyShareMessage: "Copy message",
  shareMoreOptions: "More options…",
  referralShareSubject: "Join me on DeliGo",
  referralShareIntro: "Join DeliGo with my referral code",
  referralShareOutro: "enter it when you sign up",
  // Shown instead of the code until the profile is complete — both names, a
  // verified email and a verified phone — with one line per missing item.
  referralCompleteProfileTitle: "Complete your profile to get your referral code:",
  referralMissingFirstName: "Add your first name",
  referralMissingLastName: "Add your last name",
  referralMissingEmail: "Add your email",
  referralVerifyEmail: "Verify your email",
  referralMissingPhone: "Add your phone number",
  referralVerifyPhone: "Verify your phone number",
  referralCodeComingSoon: "Your referral code is being created. Check back soon.",
  completeProfile: "Complete profile",
  pleaseLogInToAddToCart: "Please log in to add items to your cart.",
  updateCart: "Update cart",
  cartItemUpdated: "Cart updated!",
  cartQuantityChanged: "This item's quantity in your cart is different now. Check the number and try again.",
  itemAddedToCart: "Item added to cart successfully!",
  failedToAddToCart: "Could not read your cart. Please try again.",
  vendorInfoMissing: "Vendor information missing",
  provideAtLeastOneRating: "Please provide at least one rating.",
  currentLocationLoadedOnMap: "Current location loaded on map.",
  addressNotFound: "Address not found",
  failedToLoadSearchResults: "Failed to load search results.",
  searchPromptTitle: "Search Deligo",
  searchPromptHint:
    "Type the name of a restaurant, store or dish to see results.",
  sortRelevance: "Relevance",
  // Search: the vendors row above the dish results (Sep 2026).
  placesSectionTitle: "Stores & restaurants",
  dishesSectionTitle: "Dishes",
  searchResultsFor: "Search results for",
  searchingFor: "Searching for",
  resultLabel: "result",
  resultsLabel: "results",
  loadMore: "Load more",
  noResultsHint: "Try a different word, or check the spelling.",
  sortLabel: "Sort",
  sortPriceLowToHigh: "Price: low to high",
  sortPriceHighToLow: "Price: high to low",
  sortRatingHighToLow: "Rating: high to low",
  allCuisines: "All",
  priceLabel: "Price",
  priceMin: "Min",
  priceMax: "Max",
  nearMe: "Near me",
  anyDistance: "Any distance",
  nearMeUnavailable:
    "Set a delivery address or allow location access to filter by distance.",
  inStockOnly: "In stock only",
  halalCertifiedRestaurants: "Halal-certified restaurants",
  clearFilters: "Clear filters",
  useMyLocation: "Use my location",
  locationDenied: "Location access was denied.",
  failedToOpenItem: "Could not open this item. Please try again.",
  prefixMatchHint:
    "Search matches the start of a word — “izza” will not find “Pizza”.",
  noCheckoutIdProvided: "No checkout ID provided",
  failedToLoadProfile: "Failed to load profile",
  profileNotFound: "Profile not found",
  unnamedUser: "Unnamed User",
  somethingWentWrong: "Something went wrong",
  errorPageDesc:
    "An unexpected error occurred while loading this page. You can try again or head back to the homepage.",
  tryAgain: "Try again",
  criticalError: "A critical error occurred. Please try again.",
  pageNotFound: "Page Not Found",
  notFoundDesc:
    "Oops! It looks like you've stumbled upon a dead end. The page you're searching for seems to have been misplaced or moved to a different location.",
  backToHomeCap: "Back to Home",
  loading: "Loading...",
  loadingSearch: "Loading search...",
  markAllAsRead: "Mark all as read",
  deliveryAddresses: "Delivery Addresses",
  activeAddressUpdated: "Active address updated successfully",
  failedToUpdateActiveAddress: "Failed to update active address",
  addressDeleted: "Address deleted successfully",
  failedToDeleteAddress: "Failed to delete address",

  // --- Invoice PDF (src/lib/invoice.ts) ---
  // Kept as a separate `invoice*` set rather than reusing the cart/checkout
  // labels: the PDF has fixed column widths, so a wording change made for a
  // screen must not silently reflow the printed table.
  // The heading in the document's top-right corner. "Receipt", not "Invoice":
  // this is proof of a payment already taken, not a request for one.
  invoiceTitle: "Receipt",
  invoiceTagline: "Fast and reliable food delivery",
  invoiceOrderId: "Order ID",
  invoiceDate: "Date",
  invoiceShippedTo: "Shipped to",
  invoicePayment: "Payment",
  invoiceNo: "No.",
  invoiceItem: "Item",
  invoiceQty: "Qty",
  invoicePrice: "Price",
  invoiceTotal: "Total",
  invoiceTotalPrice: "Total Price",
  invoiceDiscount: "Discount",
  invoiceSubtotal: "Subtotal (incl. VAT)",
  invoiceOfferDiscount: "Offer discount",
  invoiceServiceFee: "Service Fee (incl. VAT)",
  invoiceDeliveryFee: "Delivery fee (incl. VAT)",
  invoicePay: "Pay",
  invoiceAddress: "Address",
  invoicePhone: "Phone",
  invoiceEmail: "Email",
  invoiceWebsite: "Website",
  invoicePageOf: "Page {page} of {total}",
  invoiceFilePrefix: "invoice",

  // ---------------------------------------------------------------------------
  // Legal & Compliance (/legal) — the statutory Terms + GDPR text for
  // Pixel Miracle LDA. Source of truth: GDR_complience.md at the repo root.
  // The Portuguese text is the authoritative one; keep the two in step.
  // ---------------------------------------------------------------------------
  // NOTE: `legal` already exists further up this file — don't re-add it here.
  // The `legal*` prefix on the keys below is an internal namespace only; the
  // page and route are named GDPR Compliance.
  gdprCompliance: "GDPR Compliance",
  gdprComplianceHeroTitle: "GDPR Compliance",
  gdprComplianceHeroDescription:
    "The Terms and Conditions governing your use of DeliGo, and how we collect, use and protect your personal data under the GDPR.",
  legalEntityLabel: "Entity",
  legalEntityValue: "Pixel Miracle LDA",
  legalJurisdictionLabel: "Jurisdiction",
  legalJurisdictionValue: "Portugal (EU)",
  legalLastUpdatedLabel: "Last updated",
  legalLastUpdatedValue: "August 2026",
  legalPart1Label: "Part 1",
  legalPart1Title: "Terms and Conditions of Service",
  legalPart2Label: "Part 2",
  legalPart2Title: "Privacy and Data Protection Policy (GDPR)",

  legalNavCompany: "Company & Service",
  legalNavAccount: "Account & Eligibility",
  legalNavOrders: "Orders & Payments",
  legalNavInvoicing: "Certified Invoicing",
  legalNavCancellations: "Cancellations & Refunds",
  legalNavDisputes: "Disputes & Complaints",
  legalNavController: "Data Controller & DPO",
  legalNavDataCategories: "Data We Collect",
  legalNavLegalBases: "Legal Bases",
  legalNavSharing: "Sharing With Third Parties",
  legalNavRights: "Your Rights",
  legalNavRetention: "Retention & Security",
  legalNavContactDpo: "Contact our DPO",

  legalCompanyTitle: "1. Company Identification and Purpose of the Service",
  legalCompanyIntro:
    "These Terms and Conditions govern the use of the DeliGo digital platform, lawfully operated by Pixel Miracle LDA, a private limited company headquartered in Portugal.",
  legalCompanyRole:
    "DeliGo acts as a technology-based intermediation platform (marketplace), connecting:",
  legalCompanyParty1: "users (end customers);",
  legalCompanyParty2:
    "partner establishments (restaurants, shops and commercial partners);",
  legalCompanyParty3: "self-employed couriers or logistics companies,",
  legalCompanyPurpose:
    "for the ordering and delivery of meals, food products and consumer goods.",

  legalAccountTitle: "2. Account Registration and Eligibility",
  legalAccountEligibilityTitle: "Eligibility",
  legalAccountEligibilityText:
    "To create an account and make purchases on DeliGo, the user must be at least 18 years of age or have full legal capacity under Portuguese law.",
  legalAccountAccuracyTitle: "Accuracy of Data",
  legalAccountAccuracyText:
    "The user undertakes to provide truthful, accurate, current and complete information during registration (name, tax number (NIF), phone number, e-mail and delivery address).",
  legalAccountSecurityTitle: "Account Security",
  legalAccountSecurityText:
    "The user is solely responsible for maintaining the confidentiality of their access credentials and for all activity carried out under their account.",

  legalOrdersTitle: "3. Orders, Prices and Payments",
  legalOrdersIntro:
    "The presentation of products and prices in the DeliGo application constitutes an invitation to treat. By submitting an order, the user expressly accepts the total amounts presented, broken down as follows:",
  legalTableComponent: "Price Component",
  legalTableVatRate: "Applicable VAT Rate (Mainland Portugal)",
  legalTableIssuer: "Invoice-Issuing Entity",
  legalTableRow1Component: "Products / Meals",
  legalTableRow1Vat: "13% (or 6% / 23% depending on the type of good)",
  legalTableRow1Issuer: "Commercial Partner / Restaurant",
  legalTableRow2Component: "Delivery Fee",
  legalTableRow2Vat: "23% (Standard Rate)",
  legalTableRow2Issuer: "DeliGo (Pixel Miracle LDA)",
  legalTableRow3Component: "Service / Platform Fee",
  legalTableRow3Vat: "23% (Standard Rate)",
  legalTableRow3Issuer: "DeliGo (Pixel Miracle LDA)",
  legalPaymentMethodsTitle: "Payment Methods",
  legalPaymentMethodsText:
    "Payments are made electronically through payment service providers authorised by the Bank of Portugal (MB WAY, Multibanco, Credit/Debit Card). The charge is applied immediately upon confirmation of the order.",

  legalInvoicingTitle: "4. Tax-Certified Invoicing (AT Compliance)",
  legalInvoicingIntro:
    "In accordance with the rules of the Portuguese Tax and Customs Authority (Autoridade Tributária e Aduaneira — AT), DeliGo and its partner establishments issue automated certified electronic invoices (Invoice / Invoice-Receipt) bearing:",
  legalInvoicingQr: "a two-dimensional code (QR Code);",
  legalInvoicingAtcud: "a unique document code (ATCUD).",
  legalInvoicingNif:
    "Should you wish to have your tax number (NIF) included on the invoice, you must ensure it is recorded in your profile or entered at the time of checkout.",

  legalCancelTitle: "5. Cancellations, Refunds and Right of Withdrawal",
  legalCancelPerishableTitle: "Perishable Products (Meals)",
  legalCancelPerishableText:
    "Under Article 17 of Decree-Law No. 24/2014 of 14 February, the right of withdrawal (14 days) does not apply to the supply of goods made to the consumer's specifications or liable to deteriorate rapidly (hot meals and food products).",
  legalCancelUserTitle: "Cancellation by the User",
  legalCancelUserText:
    "You may cancel an order free of charge only before the restaurant accepts the order or begins preparing it. Once preparation has begun, the full amount may be charged.",
  legalCancelDefectsTitle: "Missing or Defective Items",
  legalCancelDefectsText:
    "Should the order contain missing or incorrect items, or items in poor hygienic condition, you must report this immediately through in-app support. DeliGo reserves the right to issue the corresponding refund following verification.",

  legalDisputesTitle: "6. Alternative Dispute Resolution and Complaints Book",
  legalDisputesIntro:
    "In compliance with Portuguese consumer protection legislation:",
  legalDisputesComplaintsBook:
    "DeliGo provides direct access to the Electronic Complaints Book (Livro de Reclamações Eletrónico) through the platform and in the mobile application.",
  legalDisputesAdr:
    "In the event of a consumer dispute, you may refer the matter to Alternative Consumer Dispute Resolution (ADR) bodies, such as CNIACC or the Lisbon Consumer Dispute Arbitration Centre.",

  legalControllerTitle: "1. Data Controller and DPO",
  legalControllerText:
    "The entity responsible for processing the personal data collected through the DeliGo application is Pixel Miracle LDA.",
  legalControllerDpoText:
    "For any questions regarding data protection, or to exercise your legal rights under the General Data Protection Regulation (GDPR — Regulation (EU) 2016/679), you may contact our Data Protection Officer (DPO) by e-mail at:",

  legalDataTitle: "2. Categories of Data Collected and Purposes",
  legalDataIntro:
    "DeliGo collects and processes the following categories of personal data, strictly necessary for the provision of the service:",
  legalDataIdentityTitle: "Identification and Contact Data",
  legalDataIdentityText:
    "Name, e-mail address, phone number, tax number (NIF, for tax and invoicing purposes) and profile photograph (optional).",
  legalDataLocationTitle: "Location and Geolocation Data",
  legalDataLocationText:
    "Precise real-time GPS location during use of the application, for calculating delivery time, selecting nearby restaurants and tracking the courier.",
  legalDataFinancialTitle: "Financial and Transaction Data",
  legalDataFinancialText:
    "Order history, transaction details and encrypted payment tokens.",
  legalDataFinancialNote:
    "Card data is never stored on our servers — it is processed by licensed payment gateways.",
  legalDataTechnicalTitle: "Technical and Device Data",
  legalDataTechnicalText:
    "IP address, mobile device model, operating system and cookie/analytics identifiers.",

  legalBasesTitle: "3. Legal Bases for Processing",
  legalBasesIntro:
    "DeliGo's processing of personal data rests on the following legal bases, under Article 6 GDPR:",
  legalBasesContractTitle: "Performance of a Contract",
  legalBasesContractText:
    "Necessary to process orders, carry out deliveries and provide customer support.",
  legalBasesObligationTitle: "Compliance with Legal Obligations",
  legalBasesObligationText:
    "Issuance of certified invoices (AT) and compliance with tax and accounting rules in Portugal.",
  legalBasesConsentTitle: "User Consent",
  legalBasesConsentText:
    "Sending direct marketing communications and newsletters, and continued access to background geolocation data. This may be withdrawn at any time in the application settings.",
  legalBasesInterestTitle: "Legitimate Interest",
  legalBasesInterestText:
    "Improving application security, fraud prevention, and optimising routes and algorithm performance.",

  legalSharingTitle: "4. Sharing Data with Third Parties",
  legalSharingIntro:
    "Your personal data is shared with third parties only to the extent strictly necessary for the operation of the services:",
  legalSharingCouriersTitle: "Couriers and Logistics Companies",
  legalSharingCouriersText:
    "First name, delivery address and a temporary phone contact only, for the purpose of completing the delivery.",
  legalSharingPartnersTitle: "Commercial Partners (Restaurants)",
  legalSharingPartnersText:
    "Order details and first name, for preparing the order.",
  legalSharingAuthoritiesTitle: "Public and Tax Authorities",
  legalSharingAuthoritiesText:
    "The Tax and Customs Authority (AT) and police or judicial bodies, under strict legal obligation.",
  legalSharingProcessorsTitle: "IT and Payment Processors",
  legalSharingProcessorsText:
    "EU-based cloud hosting providers, SMS and notification services, and payment gateways regulated by the Bank of Portugal.",

  legalRightsTitle: "5. Data Subject Rights (Under the GDPR)",
  legalRightsIntro:
    "Under the General Data Protection Regulation, and subject to the supervision of the Portuguese National Data Protection Commission (CNPD), you have the following rights:",
  legalRightsAccessTitle: "Right of Access",
  legalRightsAccessText:
    "To obtain confirmation of, and a copy of, the personal data held by DeliGo.",
  legalRightsRectificationTitle: "Right to Rectification",
  legalRightsRectificationText:
    "To correct inaccurate or outdated data directly in the application or by e-mail.",
  legalRightsErasureTitle: "Right to Erasure (“Right to be Forgotten”)",
  legalRightsErasureText:
    "To request the permanent deletion of your account and associated data, except for data DeliGo is legally obliged to retain for tax purposes.",
  legalRightsPortabilityTitle: "Right to Data Portability",
  legalRightsPortabilityText:
    "To receive your data in a structured, commonly used and machine-readable format.",
  legalRightsObjectionTitle: "Right to Object and to Restriction",
  legalRightsObjectionText:
    "To object to processing for direct marketing purposes at any time.",
  legalRightsComplaintTitle: "Right to Lodge a Complaint",
  legalRightsComplaintText:
    "To lodge a complaint with the national supervisory authority in Portugal: Comissão Nacional de Proteção de Dados (CNPD).",

  legalRetentionTitle: "6. Data Retention and Security",
  legalRetentionText:
    "Personal data is retained for the period strictly necessary to fulfil the purposes described, or for the mandatory legal retention periods — for example, 10 years for tax documents and invoices under Portuguese law.",
  legalSecurityText:
    "All transmitted data is encrypted using advanced security protocols (SSL/TLS).",

  // location is required before searching
  searchNeedsLocationTitle: "Tell us where you are",
  searchNeedsLocationHint:
    "Search shows what can reach you, so it needs a delivery address or your location first.",
  searchLocationDeniedHint:
    "Location is blocked in your browser. Add a delivery address instead, or allow location and try again.",
  branchTag: "Branch",
  storeOutOfAreaTitle: "This store doesn't deliver to your location",
  storeOutOfAreaHint:
    "Its menu is only available to addresses it can reach. Change your delivery address to order from it.",
  productOutOfAreaTitle: "Not available in your area",
  productOutOfAreaHint:
    "This item is on a menu that does not deliver to your current address.",
  // Order notes: rider instructions and a note for the restaurant/store (15 Oct 2026)
  instructions: "Instructions",
  edit: "Edit",
  noInstructions: "None",
  noteForVendorRestaurant: "Note for the restaurant",
  noteForVendorStore: "Note for the store",
  noteForVendorPartner: "Note for the partner",
  noteForVendorPlaceholderRestaurant: "e.g. No onions, extra sauce",
  noteForVendorPlaceholderStore: "e.g. Call me if an item is unavailable",
  noteForVendorPlaceholderPartner: "e.g. Anything they should know about your order",
  // First-Order (welcome) offers — `lib/firstOrderOffer.ts`. `{amount}` is
  // already formatted with `formatEuro`.
  firstOrderBadge: "Welcome offer",
  firstOrderOncePerCustomer: "Once per customer",
  firstOrderTeaserEstimate: "About {amount} off your first order here, applied at checkout.",
  firstOrderTeaserCode: "Use code {code} at checkout to save about {amount}.",
  firstOrderTeaserLocked: "Your first order here comes with a welcome offer. Add a few more items to unlock it.",
  firstOrderTeaserVerifyPhone: "Verify your phone number to get the welcome offer on your first order here.",
  firstOrderVerifyPhoneAction: "Verify phone",
  firstOrderApplied: "Welcome offer applied",
  firstOrderDropped: "Your welcome offer no longer applies to this order, so the total has gone up. Please check it before paying.",
  firstOrderPhoneRequired: "Verify your phone number to use this welcome offer.",
  firstOrderAlreadyUsed: "You have already used this welcome offer.",
  firstOrderNotEligible: "Not available for this order",
  firstOrderCardBadge: "{amount} off 1st order",
  firstOrderCardTitle: "Welcome offer for new customers: {amount} off your first order here.",
  firstOrderCardTitleGeneric: "Welcome offer for new customers on their first order here.",
  firstOrderCardMin: "Minimum order {min}.",
  // Rider chat (plan.md Phase 4)
  chatWithRider: "Chat with rider",
  chatHistory: "Chat history",
  riderChatReconnecting: "Reconnecting…",
  riderTyping: "typing…",
  riderChatClosedFinished: "This order is finished. The chat is closed.",
  riderChatClosedRiderChanged: "The rider changed. A new chat opens when the new rider is assigned.",
  riderChatEmptyTitle: "Say hello to your rider",
  riderChatEmptyHint: "Messages here go only to the rider delivering this order.",
  riderChatNotSent: "Not sent",
  riderChatDiscard: "Delete",
  riderChatRead: "Read",
  riderChatSent: "Sent",
  riderChatSending: "Sending",
  riderChatTooLong: "Messages can be up to 2000 characters.",
  riderChatErrorRoomChanged: "The chat was updated. Please try again.",
  riderChatErrorUnavailable: "Chat isn't available for this order right now.",
  riderChatErrorNotParticipant: "You can no longer chat about this order.",
  riderChatErrorNotFound: "Order not found.",
  riderChatUnread: "{count} unread messages",
  riderChatNewMessages: "{count} new messages",
  riderChatUnreadOne: "1 unread message",
  riderChatNewMessageOne: "1 new message",
};

export default en;
