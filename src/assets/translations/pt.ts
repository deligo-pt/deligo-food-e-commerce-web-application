const pt = {
  addAddress: "Adicionar Morada",
  locationPromptTitle: "Permitir Acesso à Localização",
  locationPromptDescription:
    "Descubra os melhores restaurantes, lojas locais e obtenha tempos de entrega precisos na sua área.",
  shareLocation: "Partilhar Localização",
  notNow: "Agora Não",

  searchPlaceholder: "Pesquisar lojas, restaurantes ou cozinhas...",

  account: "Conta",
  profile: "Perfil",
  logout: "Sair",
  // Substitui o texto do próprio botão enquanto a sessão está a ser terminada.
  loggingOut: "A terminar sessão...",

  notifications: "Notificações",
  cart: "Carrinho",

  login: "Entrar",

  welcome: "Bem-vindo",
  home: "Início",
  settings: "Configurações",
  loadingSponsorshipBanners: "Carregando banners de patrocínio...",
  authTokenMissing:
    "O token de autenticação está ausente. Faça login novamente.",
  browseLatestSponsorshipBanners:
    "Explore os banners de patrocínio mais recentes da API.",
  noSponsorshipBannersAvailable:
    "Nenhum banner de patrocínio disponível no momento.",
  unableToLoadSponsorshipBanners:
    "Não foi possível carregar os banners de patrocínio.",

  sponsorship: "Patrocínio",
  sponsorships: "Patrocínios",
  opensInNewTab: "abre num novo separador",
  shopOnDeligo: "Comprar no DeliGo",

  unableToLoadShopCategories:
    "Não foi possível carregar as categorias da loja. Tente novamente.",

  noShopCategoriesAvailable: "Nenhuma categoria disponível.",
  whatsOnYourMind: "O que você está pensando?",
  viewAll: "Ver Todos",
  unableToLoadCategories:
    "Não foi possível carregar as categorias. Tente novamente.",
  unableToLoadCuisines:
    "Não foi possível carregar as cozinhas. Tente novamente.",
  nearYou: "Perto de Você",

  noVendorsFoundFor: "Nenhum fornecedor encontrado para",
  noVendorsFoundForCategory:
    "Nenhum fornecedor encontrado para esta categoria.",

  calculating: "Calculando...",
  // A estimativa de entrega do backend num cartão de loja (lib/deliveryEstimate.ts).
  deliveryMinutesRange: "{min}–{max} min",
  deliveryMinutes: "{min} min",
  durationHours: "{h}h",
  durationHoursMinutes: "{h}h {m}min",
  durationDay: "{n} dia",
  durationDays: "{n} dias",
  durationDaysRange: "{min}–{max} dias",
  durationWeek: "{n} semana",
  durationWeeks: "{n} semanas",
  durationWeeksRange: "{min}–{max} semanas",

  openNow: "Aberto Agora",
  closed: "Fechado",
  editAddress: "Editar Morada",
  addNewAddress: "Adicionar Nova Morada",

  myCurrentLocation: "A Minha Localização Atual",
  currentLocationDescription:
    "Utilize o GPS do seu dispositivo para atualizar a morada de entrega instantaneamente.",
  useCurrentLocation: "Usar Localização Atual",
  detecting: "A detetar localização…",
  locationUpdated: "Localização atualizada!",
  locationAccessDenied:
    "Acesso à localização negado. Ative-o nas definições do seu browser.",
  couldNotDetectLocation:
    "Não foi possível detetar a sua localização. Tente novamente.",
  geolocationNotSupported: "A geolocalização não é suportada pelo seu browser.",

  confirmLocation: "Confirmar Localização",
  confirmLocationDescription:
    "Selecione uma etiqueta e salve sua localização para futuros pedidos",

  searchAreaPlaceholder: "Pesquisar área, nome da rua...",

  useGps: "Usar GPS",
  fullMap: "Mapa Completo",

  updating: "Atualizando...",
  updateLocation: "Atualizar Localização",

  locationConfirmed: "LOCALIZAÇÃO CONFIRMADA",
  addressDetails: "Detalhes da Morada",
  addressDetailsDescription:
    "Preencha os detalhes para guardar esta morada para futuras entregas.",

  labelAddressAs: "Rotular Morada Como",

  work: "Trabalho",
  other: "Outro",

  // Rótulos de tipo de endereço. Separados das chaves genéricas
  // `home`/`work`/`other` porque `home` significa "página inicial" noutros
  // sítios ("Início"), o que não serve para o sítio onde se vive.
  addressTypeHome: "Casa",
  addressTypeWork: "Trabalho",
  addressTypeOther: "Outro",
  addressTypeCurrentLocation: "Localização Atual",

  customAddressTypeLabel: "Nome desta morada",
  customAddressTypePlaceholder: "ex.: Ginásio, Casa dos pais",
  customAddressTypeRequired: "Indique um nome para guardar como Outro.",

  addressAddedSuccess: "Morada adicionada com sucesso!",
  addressUpdatedSuccess: "Morada atualizada com sucesso!",
  addressNotLoaded: "Morada ainda não carregada. Tente novamente.",

  streetAddress: "Rua *",
  enterStreetAddress: "Introduza a rua",

  houseApartmentFloor: "Casa / Apartamento / Andar",
  apartmentPlaceholder: "Apto 4B, Andar 2",

  city: "Cidade *",
  enterCity: "Digite a cidade",

  postalCode: "Código Postal *",
  enterPostalCode: "Introduza o código postal",

  gpsCoordinates: "Coordenadas GPS",

  latitude: "Latitude",
  longitude: "Longitude",

  saving: "Salvando...",
  // Estado em curso para botões que submetem um pedido (eliminação de conta,
  // cancelamento de encomenda). Fica junto de `saving`/`processing`.
  submitting: "A submeter...",
  updateAddress: "Atualizar Morada",
  saveAddress: "Guardar Morada",
  cartBreadcrumb: "Início / Carrinhos Ativos",

  myShoppingCart: "Meu Carrinho de Compras",

  viewCart: "Ver Carrinho",
  // Barra do carrinho na página da loja: "2 artigos no carrinho", "Cachorro-quente e mais 1".
  cartBarItem: "artigo no carrinho",
  cartBarItems: "artigos no carrinho",
  // {n} = número de outros artigos.
  cartBarAndMore: "e mais {n}",
  // O ✕ da barra e o botão que o confirma: "Remover" sobre "2 artigos".
  cartBarRemoveAria: "Remover os artigos desta loja do carrinho",
  cartBarRemove: "Remover",
  cartBarRemoveOne: "1 artigo",
  // {n} = número de artigos (quantidade) a remover.
  cartBarRemoveMany: "{n} artigos",
  cartBarConfirmHint: "Prima Remover para confirmar ou Cancelar para os manter.",

  itemsInCart: "item(ns) no seu carrinho",

  yourCartIsEmpty: "Seu carrinho está vazio",

  addProductsToContinue: "Adicione alguns produtos para continuar.",
  sku: "SKU",

  // Seleção de loja no carrinho. Só é possível finalizar a compra de uma loja de
  // cada vez, por isso a seleção é ao nível da loja — os produtos individuais não
  // podem ser ativados nem desativados, apenas removidos.
  selectStoreForCheckout: "Selecionar para Finalizar",
  storeSelectedForCheckout: "Selecionado para Finalizar",
  storeSelected: "Selecionado",
  storeNotSelected: "Não selecionado",
  showProducts: "Mostrar produtos",
  hideProducts: "Ocultar produtos",
  // Etiqueta do botão de checkout enquanto esta loja NÃO é a ativa.
  selectStoreToCheckout: "Selecione esta loja para fazer checkout",
  // A legenda por baixo desse botão, e o toast se for clicado mesmo assim.
  // Refere o botão Ativar, que é o que resolve efetivamente a situação.
  activateToCheckout:
    "Clique no botão Ativar para poder fazer checkout deste pedido",
  storeSelectedToast: "\"{store}\" selecionado para finalizar a compra",
  couldNotChangeStoreSelection: "Não foi possível alterar a seleção da loja",
  orderNoLongerInCart: "Este pedido já não está no seu carrinho.",

  // Ação de ativar no cartão da loja. Só aparece num pedido que não está
  // selecionado, por isso há uma única legenda e nenhuma de desativar.
  activateOrder: "Ativar",
  activateOrderTooltip: "Ativar Pedido",

  // Eliminar o pedido inteiro de uma loja, não apenas um produto.
  deleteOrder: "Eliminar Pedido",
  deleteOrderConfirm:
    "Remover todos os produtos de “{store}” do seu carrinho? Esta ação não pode ser anulada.",
  orderDeletedToast: "“{store}” removido do seu carrinho",
  couldNotDeleteOrder: "Não foi possível eliminar o pedido",

  // Nome acessível da página inicial, apresentado apenas a leitores de ecrã.
  homeHeading: "Deligo — entrega fresca à sua porta",
  remove: "Remover",
  // Nomes acessíveis dos botões redondos de quantidade, que mostram apenas um
  // ícone.
  decrease: "Diminuir quantidade",
  increase: "Aumentar quantidade",

  qty: "Qtd",

  removeFromCart: "Remover",
  removeFromCartConfirm:
    "Tem a certeza de que pretende remover \u201c{product}\u201d do seu carrinho?",
  // O seletor de quantidade no cartão do produto. Mostra apenas o número, pelo
  // que o nome acessível tem de dizer o que é e que ao premir abre os
  // controlos.
  changeQuantity: "Alterar a quantidade de \u201c{product}\u201d",
  removedFromCart: "\u201c{product}\u201d removido do seu carrinho",
  new: "Novo",

  goToCheckout: "Ir para Checkout",

  back: "Voltar",

  reviewYourCart: "Revise Seu Carrinho",
  completeOrderDetails: "Complete os detalhes do seu pedido antes do checkout",

  store: "Loja",
  products: "Produtos",
  deliveryAvailable: "Entrega Disponível",

  noProductsFound: "Nenhum produto encontrado",
  vendorHasNoProducts:
    "Este vendedor atualmente não possui produtos no seu carrinho.",

  orderSummary: "Resumo do Pedido",
  reviewOrderDetails: "Reveja os detalhes do seu pedido",

  originalPrice: "Preço Original",
  productDiscount: "Desconto do Produto",
  vat: "IVA",
  vatIncl: "IVA (incl.)",
  withoutDiscount: "sem desconto",
  incl: "incl.",
  inclVat: "Incl. IVA",
  vatBreakdownOpen: "Ver detalhes do IVA",
  vatBreakdownTitle: "Detalhes do IVA",
  vatBreakdownIntro: "Todos os preços incluem IVA. Aqui vê quanto de cada preço é IVA.",
  vatRate: "IVA {rate}%",
  vatBreakdownDone: "Entendido",
  breakdownPrice: "Preço",
  breakdownVatColumn: "dos quais IVA",
  breakdownAfterVoucher: "Após o voucher",
  breakdownVoucherLine: "Subtotal {subtotal} − voucher {voucher} = {total}",
  vatAfterVoucher: "O seu voucher é aplicado primeiro, por isso o IVA é calculado sobre os preços com desconto.",
  vatFeesAtPayment: "As taxas de serviço e de entrega são adicionadas no passo de pagamento.",
  deliveryBreakdownOpen: "Ver detalhes da taxa de entrega",
  deliveryBreakdownTitle: "Detalhes da taxa de entrega",
  deliveryDistanceNote: "Calculada pela distância: {km} km da loja até à sua morada.",
  finalPrice: "Preço Final",
  serviceCharge: "Taxa de Serviço",
  total: "Total",

  deliveryInstructions: "Instruções de entrega",
  deliveryInstructionsPlaceholder: "Indique as instruções de entrega",

  // Recolha na loja. As rejeições de horário vindas do backend já chegam
  // traduzidas, por isso não existem chaves para essas mensagens aqui.
  selfPickup: "Recolha na Loja",
  selectPickupTime: "Selecionar hora de recolha",
  confirmPickupTime: "Confirmar Hora de Recolha",
  pickupTimeRequired: "Escolha uma hora de recolha para continuar",
  storeClosedForPickup: "Esta loja está fechada para recolhas hoje",
  today: "Hoje",
  // Seletor de intervalos de 30 minutos.
  // Ver a nota em en.ts: nome pela função, não pelo texto.
  pickupSheetTitle: "Hora de recolha",
  timeSlot: "Intervalo",
  pickupTimesInLisbon: "Horário de Portugal (Lisboa).",
  tomorrow: "Amanhã",
  selectPickupDay: "Escolha um dia",
  noSlotsToday: "Fechado para o resto do dia",
  noSlotsThisDay: "Sem horários de recolha neste dia",
  // Seletor de horários vindo do servidor (plano de encomendas agendadas, Fase 3).
  noSlotsOnDay: "Sem horários disponíveis neste dia",
  seeDay: "Ver {day}",
  slotsLoadFailed: "Não foi possível carregar os horários disponíveis.",
  vendorNotAcceptingOrdersRestaurant: "Este restaurante não está a aceitar encomendas neste momento.",
  vendorNotAcceptingOrdersStore: "Esta loja não está a aceitar encomendas neste momento.",
  vendorNotAcceptingOrdersPartner: "Este parceiro não está a aceitar encomendas neste momento.",
  timesInStoreZone: "Horários na hora local da loja.",
  orderAheadMinutes: "Encomende com pelo menos {n} min de antecedência.",
  // Encomendas agendadas, acompanhamento e cancelamento (Fase 6).
  scheduled: "Agendado",
  orderScheduledStep: "Pedido Agendado",
  scheduledMayArriveEarly: "A sua encomenda pode chegar um pouco mais cedo.",
  scheduledPickupReady: "Estará pronta para esta hora.",
  cancelFullRefund: "Será reembolsado do valor total, {amount}.",
  cancelNoRefund: "O parceiro já aceitou este pedido. Se cancelar agora, não será reembolsado.",
  refundProcessing: "Reembolso em Processamento",
  refundProcessingDescription: "O seu reembolso está a ser processado. Contacte o suporte se demorar.",
  // Taxa de pedido mínimo (plano de encomendas agendadas, Fase 5).
  smallOrderFee: "Taxa de pedido mínimo",
  smallOrderFeeNudge: "Adicione mais {amount} para evitar a taxa de pedido mínimo de {fee}",
  smallOrderFeeAddedAtPayment: "Adicionada no pagamento a encomendas abaixo de {threshold}.",
  smallOrderFeeExplain: "Cobrada quando os artigos de uma encomenda somam menos do que o mínimo. Entrega, taxa de serviço, depósitos e vouchers não contam.",
  smallOrderFeeBreakdownOpen: "Ver o detalhe da taxa de pedido mínimo",
  invoiceSmallOrderFee: "Taxa de pedido mínimo (IVA incl.)",
  // Encomendas agendadas no checkout (plano de encomendas agendadas, Fase 4).
  fulfilmentType: "Tipo de entrega",
  deliveryTime: "Hora de entrega",
  deliverAsap: "O mais rápido possível",
  scheduleForLater: "Agendar para mais tarde",
  selectDeliveryTime: "Selecionar hora de entrega",
  deliveryTimeRequired: "Escolha uma hora de entrega para continuar",
  confirmDeliveryTime: "Confirmar Hora de Entrega",
  asapUnavailableClosed: "Fechado de momento, por isso a entrega só pode ser agendada.",
  asapUnavailablePaused: "Temporariamente em pausa, por isso a entrega só pode ser agendada.",
  noDeliverySlots: "Não há horários de entrega disponíveis de momento.",
  scheduledFor: "Agendado para {slot}",
  scheduledForLabel: "Agendado para",
  slotNoLongerAvailable: "A hora escolhida já não pode ser reservada. Nada foi cobrado.",
  storeStoppedTakingOrders: "A loja não pode aceitar esta encomenda neste momento. Nada foi cobrado; pode agendá-la para mais tarde.",
  scheduleLaterNotice: "Pode adicionar ao carrinho na mesma e agendar a encomenda para mais tarde.",
  chooseAnotherTime: "Escolher outra hora",
  orderScheduledTitle: "Encomenda agendada",
  orderScheduledBody: "Agendada para {slot}. Será preparada para essa hora.",
  pickupDetails: "Detalhes da Recolha",
  collectFrom: "Recolher em",
  pickupTime: "Hora de Recolha",
  collectAtCounter: "Levante o seu pedido no balcão",
  yourPickupCode: "O Seu Código de Recolha",
  showCodeAtCounter:
    "Mostre este código no balcão quando o seu pedido estiver pronto",
  orderReadyShowCode: "O seu pedido está pronto — mostre este código no balcão",
  readyForPickupSelf: "O seu pedido está pronto no balcão",
  // O par de `yourPickupCode` do lado da entrega. Sem variante "pronto" a
  // acompanhar `orderReadyShowCode`: o código de recolha existe muito antes da
  // comida, este só aparece quando um estafeta já leva o pedido.
  yourDeliveryCode: "O Seu Código de Entrega",
  giveCodeToRider: "Dê este código ao estafeta quando o seu pedido chegar",
  copyCode: "Copiar código",
  copyFailed: "Não foi possível copiar",
  getDirections: "Obter direções",
  orderCollected: "Recolhido",
  // A página do pedido enquanto o sistema procura um estafeta (AWAITING_PARTNER
  // / DISPATCHING) — não é um passo da cronologia.
  // SDR — o depósito de embalagens em Portugal (sdr.md). Os valores são
  // compostos no JSX: t() não tem marcadores.
  sdrDeposit: "Depósito de embalagem (SDR)",
  sdrDepositShort: "depósito",
  sdrPerItem: "de depósito por artigo",
  sdrPlusDeposit: "mais depósito",
  sdrAddedAtPayment: "Adicionado ao total no pagamento",
  // 409 CHECKOUT_TOTALS_CHANGED: nada foi cobrado, o resumo foi recalculado.
  checkoutTotalsChanged: "O total foi atualizado desde que abriu esta página. Confirme o novo valor e pague novamente.",
  sdrContainerDepositAtPayment: "de depósito de embalagem, adicionado no pagamento",
  sdrExplanation: "Depósito cobrado por embalagem, ao abrigo do sistema de depósito e reembolso (SDR).",
  findingRider: "A procurar um estafeta",
  findingRiderDescription: "O seu pedido será recolhido assim que um estafeta o aceitar",
  orderCollectedDescription: "Recolheu o seu pedido na loja",

  processing: "Processando...",
  proceedToCheckout: "Prosseguir para o Checkout",

  termsAndConditions:
    "Ao continuar você concorda com nossos termos e condições.",
  deliveryDetails: "Detalhes da Entrega",
  change: "Alterar",

  deliveryFrom: "Entrega De",
  deliveryTo: "Entrega Para",

  open: "Aberto",

  distanceAndTime: "Distância e Tempo",
  deliveryDistance: "Distância de entrega",
  estimatedTime: "Tempo estimado",
  selectDeliveryAddress: "Selecionar morada de entrega",
  failedToChangeAddress: "Falha ao alterar a morada de entrega",

  yourOrder: "Seu Pedido",
  addMoreItems: "Adicionar mais itens",

  basePrice: "Preço base",

  paymentSummary: "Resumo do Pagamento",

  itemsTotal: "Total dos Itens",
  totalPrice: "Preço Total",
  subtotal: "Subtotal",
  discount: "Desconto",

  deliveryFee: "Taxa de Entrega",
  totalToPay: "Total a Pagar",

  free: "GRÁTIS",
  // Preço de um complemento a 0 € (modal, checkout, resumo do pagamento).
  addonFree: "Grátis",
  addonRequiredHint: "Obrigatório: pelo menos {min} deste grupo tem de ficar",

  applyVoucherCode: "Aplicar código promocional",
  useAnotherCode: "Usar outro código",
  enterVoucherCode: "Digite o código promocional",
  apply: "Aplicar",
  offerApplied: "Aplicada",
  applying: "A aplicar...",
  removingVoucher: "A remover...",
  failedToRemoveVoucher: "Não foi possível remover o voucher. Tente novamente.",
  availableOffers: "Ofertas Disponíveis",
  noOffersAvailable: "Não há ofertas disponíveis para este pedido",
  deliveryDiscount: "Desconto na entrega",
  freeDeliveryOffer: "Entrega gratuita",
  freeDeliveryBack: "A entrega gratuita voltou à sua encomenda",
  offerBack: "{offer} voltou à sua encomenda",
  codeReplacesFreeDelivery: "Tem entrega gratuita. Outra oferta ou código substitui-a, por isso o total pode aumentar.",
  freeDeliveryOver: "Entrega gratuita em encomendas acima de {amount}",
  offerDiscount: "Desconto de Oferta",

  orderTotal: "Total do Pedido",

  paymentMethod: "Método de Pagamento",

  debitCreditCard: "Cartão de Débito/Crédito",

  paymentFailed: "Pagamento Falhou",

  placeOrder: "Fazer Pedido",

  needHelpWithOrder: "Precisa de ajuda com seu pedido?",
  contactSupport: "Contactar Suporte",

  secureCheckout: "Checkout Seguro",

  notificationsSubtitle:
    "Mantenha-se atualizado sobre os seus pedidos e ofertas locais.",

  all: "Todas",
  unread: "Não lidas",
  orders: "Pedidos",
  promos: "Promoções",

  loadingNotifications: "A carregar notificações...",
  retry: "Tentar novamente",
  failedToLoadOrders: "Não foi possível carregar os seus pedidos. Tente novamente.",
  error: "Erro",

  noNotifications: "Nenhuma notificação para mostrar.",

  justNow: "Agora mesmo",
  yesterday: "Ontem",
  minutesAgo: "min atrás",
  hoursAgo: "h atrás",
  daysAgo: "dias atrás",

  trackOrder: "Rastrear Pedido",
  rateOrder: "Avaliar Pedido",
  alreadySubmitted: "Feedback Enviado",
  rateYourOrder: "Avalie seu pedido",
  ratePromptSubtitle: "O seu pedido foi concluído. Como correu?",
  foodReview: "Avaliação da Comida",
  deliveryReview: "Avaliação da Entrega",
  overallRating: "Avaliação Geral",
  rateStars: "Avaliar {count} em 5",
  reviewPlaceholder: "Adicione uma nota (opcional)",
  productReviewLabel: "Avaliação de {product}",
  deliveryReviewLabel: "Avaliação do estafeta",
  rateEveryItem:
    "Avalie todos os artigos, ou deixe-os todos em branco e avalie o estafeta.",
  productsAlreadyRated: "Já avaliou os artigos deste pedido.",
  deliveryAlreadyRated: "Já avaliou o estafeta deste pedido.",
  failedToSubmitRating: "Não foi possível enviar a avaliação. Tente novamente.",
  thankYou: "Obrigado!",
  ratingsSubmitted: "O seu feedback ajuda-nos a melhorar.",
  submitReview: "Enviar Avaliação",
  cancel: "Cancelar",
  orderAgain: "Pedir Novamente",

  order: "Pedido",
  promo: "Promoção",
  security: "Segurança",
  delivered: "Entregue",

  allCategories: "Todas as Categorias",
  browseAllCategories: "Explore todas as categorias disponíveis na DeliGo.",
  productCategories: "Categorias de produtos",
  otherCategory: "Outros",

  backToHome: "Voltar para a página inicial",

  underTenMin: "Menos de 10 min",

  noVendorsFound: "Nenhum vendedor encontrado",

  previous: "Anterior",
  next: "Seguinte",
  // Legenda da paginação, composta em JSX: Página {n} de {n} — {n} no total.
  // t() não faz interpolação, por isso a frase é montada a partir destas peças.
  page: "Página",
  of: "de",
  totalNotifications: "no total",

  allVendors: "Todos os Vendedores",

  browseAllVendors:
    "Explore todas as lojas e restaurantes disponíveis na DeliGo.",
  moreInfo: "Mais Informações",

  noItemsFoundInCategory: "Nenhum item encontrado nesta categoria.",

  // "secções" is pt-PT; the Brazilian "seções" is wrong for this market.

  // pt-PT weekday abbreviations: Seg Ter Qua Qui Sex Sáb Dom.

  off: "DESCONTO",
  // Product modal discount line: "Poupe 0,60 € (5% de Desconto)". `{amount}`
  // and `{value}` are filled in by the caller.
  saveAmount: "Poupe {amount}",
  percentOff: "{value} de Desconto",

  deliciousMenuItem: "Item delicioso do nosso menu.",

  pleaseContactVendor: "Por favor contacte o vendedor",
  share: "Partilhar",
  shareVia: "Partilhar via",
  copyLink: "Copiar Ligação",
  linkCopied: "Ligação copiada!",

  mapUnavailable: "Mapa indisponível",
  locationNotAvailable: "Localização indisponível",

  closedNow: "Fechado agora",
  // A store on one of its weekly closing days (availability reason CLOSED_DAY).
  closedToday: "Fechado hoje",
  currentlyClosed: "Fechado de Momento",
  hoursNotSet: "Horário não definido",
  // Opening-hours list on the vendor page (plan.md Part 3, Phase 13).
  storeOpeningHours: "Horário",
  seeAllHours: "Ver todo o horário",
  hideAllHours: "Esconder horário",

  preparationTime: "Tempo de Preparação",
  minutes: "minutos",

  address: "Morada",
  addressNotProvided: "Morada não fornecida",

  contactInformation: "Informações de Contacto",

  phone: "Telefone",
  email: "Email",
  nifNumber: "Número NIF",

  otherDetails: "Outros detalhes",
  legalEntityName: "Nome da entidade legal",

  euComplianceNotice:
    "O parceiro compromete-se a oferecer apenas produtos que cumpram as regras aplicáveis da legislação da União Europeia.",

  loadingVendorDetails: "A carregar detalhes do vendedor...",
  notProvided: "Não fornecido",
  errorLoadingVendorDetails: "Falha ao carregar os detalhes do vendedor",
  vendor: "Vendedor",
  product: "Produto",

  customizeYourOrder: "Personalize o seu pedido",
  chooseToppingsAndExtras: "Escolha coberturas e extras no próximo passo",

  details: "Detalhes",

  freshlyPreparedWithPremiumIngredients:
    "Preparado na hora com ingredientes premium.",

  addToCart: "Adicionar ao Carrinho",
  productInCartCount: "{count} no seu carrinho",
  productHasAddons: "Com extras",
  editProfile: "Editar Perfil",
  vouchers: "Vouchers",
  rewardPoints: "Pontos de Recompensa",

  deligoPro: "DeliGo Pro",
  deligoProDescription:
    "Desbloqueie entregas gratuitas e ofertas exclusivas em todos os pedidos.",
  learnMore: "Saber Mais",

  ordersAndPayments: "Pedidos e Pagamentos",
  preferencesAndMore: "Preferências e Mais",

  ordersDescription: "Veja e acompanhe os seus pedidos atuais e anteriores",

  paymentMethods: "Métodos de Pagamento",
  paymentMethodsDescription:
    "Gerencie os seus cartões e contas de pagamento guardados",

  card: "Cartão",
  savedCards: "Cartões Guardados",
  acceptedPaymentMethods: "Métodos de Pagamento Aceites",
  noSavedCards: "Ainda não tem cartões guardados",
  noSavedCardsHint: "Os cartões que optar por guardar no checkout aparecem aqui.",
  failedToLoadSavedCards: "Não foi possível carregar os seus cartões guardados",
  saveThisCard: "Guardar este cartão",
  saveThisCardSubtitle: "Pague mais rápido da próxima vez com um toque",
  instantOrderNote:
    "A sua encomenda será feita instantaneamente — sem redirecionamento.",
  deselectCardHint:
    "Toque novamente no cartão selecionado para pagar com outro cartão.",
  payNow: "Pagar Agora",
  // Pagamento REDUNIQ em curso (8 out 2026) — ver lib/paymentAction.ts
  paymentInProgressTitle: "Já iniciou um pagamento",
  paymentInProgressBody: "Continue onde parou, ou cancele e comece de novo.",
  paymentInProgressAmount: "Valor:",
  continuePayment: "Continuar pagamento",
  cancelAndStartNew: "Cancelar e iniciar novo pagamento",
  confirmCancelPaymentTitle: "Cancelar o pagamento em curso?",
  confirmCancelPaymentBody: "Se já pagou na REDUNIQ, aguarde: ainda estamos a confirmar. Ao cancelar, pode escolher um novo pagamento.",
  keepPayment: "Manter pagamento",
  cancelPayment: "Cancelar pagamento",
  // Cancelar um pagamento cujo resultado é desconhecido: o backend continua a acompanhá-lo.
  confirmCancelUnknownPaymentBody: "Não conseguimos confirmar este pagamento. Se ainda for concluído, o seu pedido será criado automaticamente, por isso verifique os seus pedidos antes de pagar novamente.",
  viewThatPayment: "Ver esse pagamento",
  previousPaymentCancelled: "Pagamento anterior cancelado. Já pode pagar novamente.",
  paymentVerifyingTitle: "Estamos a confirmar um pagamento",
  paymentVerifyingBody: "Um pagamento deste pedido está a ser confirmado. Para não ser cobrado duas vezes, verifique novamente dentro de momentos.",
  checkAgain: "Verificar novamente",
  openingSecurePayment: "A abrir o pagamento seguro…",
  paymentServiceUnreachable: "Não foi possível contactar o serviço de pagamento. Tente novamente.",
  paymentCouldNotStart: "Não foi possível iniciar o pagamento. Tente novamente.",
  // Resultado do pagamento após a REDUNIQ (8 out 2026) — components/payment/PaymentResult.tsx
  checkingPayment: "A verificar o seu pagamento…",
  checkingStepReturned: "De volta da REDUNIQ",
  checkingStepConfirming: "A confirmar o seu pagamento",
  checkingStepOrder: "A criar o seu pedido",
  stillConfirmingShort: "Ainda a confirmar. Pode demorar alguns segundos.",
  orderPlacedTitle: "Pagamento confirmado: o seu pedido foi feito",
  orderPlacedBody: "A levá-lo para o seu pedido…",
  paymentNotFinishedTitle: "O seu pagamento ainda não terminou",
  paymentNotFinishedBody: "Voltou antes de concluir o pagamento. Continue-o, ou escolha outra forma de pagar.",
  chooseAnotherWayToPay: "Escolher outra forma de pagar",
  paymentFailedTitle: "O pagamento não foi concluído",
  paymentFailedBody: "Não foi cobrado por esta tentativa. O seu carrinho está guardado.",
  paymentCancelledTitle: "Pagamento cancelado",
  paymentCancelledBody: "Não foi cobrado nenhum valor. O seu carrinho está à sua espera.",
  stillConfirmingTitle: "Ainda estamos a confirmar o seu pagamento",
  stillConfirming: "Está a demorar mais do que o habitual. Atualizaremos os seus pedidos assim que for confirmado. Por favor, não pague novamente.",
  paymentNotFoundTitle: "Não encontrámos este pagamento",
  paymentNotFoundBody: "Veja os seus pedidos para confirmar se foi concluído, ou volte ao carrinho.",
  paymentUnreachableTitle: "Não foi possível contactar o serviço de pagamento",
  paymentUnreachableBody: "A sua ligação ou o nosso serviço de pagamento podem estar em baixo. Por favor, não pague novamente: verifique dentro de momentos, ou veja os seus pedidos.",
  backToCart: "Voltar ao carrinho",
  // Checkout bloqueado por outro pagamento (8 out 2026) — CheckoutPage.tsx
  checkoutBlockedTitle: "Tem um pagamento em curso",
  checkoutBlockedBody: "Conclua-o ou cancele-o antes de iniciar um novo checkout. O seu carrinho está guardado.",
  checkoutSettlingTitle: "O seu pedido anterior foi feito",
  checkoutSettlingBody: "A preparar o seu carrinho para um novo checkout… Pode demorar um momento.",
  checkoutPreparingTitle: "A preparar o seu carrinho",
  checkoutPreparingBody: "O seu pagamento anterior foi encerrado. Estamos a preparar um novo checkout… Pode demorar até um minuto.",
  checkoutStuckTitle: "Ainda não foi possível iniciar o checkout",
  checkoutStuckBody: "O seu pagamento anterior ainda está a ser finalizado. Tente novamente dentro de momentos.",
  viewOrder: "Ver pedido",
  expiresOn: "Expira",
  removeCard: "Remover cartão",
  removeCardConfirm:
    "Este cartão será removido da sua conta. Pode guardá-lo novamente da próxima vez que pagar com cartão.",
  cardRemoved: "Cartão removido.",
  failedToRemoveCard: "Não foi possível remover o cartão. Tente novamente.",

  referrals: "Referências",
  referralsDescription: "Ganhe recompensas ao convidar amigos para o DeliGo",

  savedAddresses: "Moradas Guardadas",
  manageAddresses: "Gerir Moradas",
  favoriteOrders: "Pedidos Favoritos",

  accountSettings: "Definições da Conta",
  helpCenter: "Centro de Ajuda",
  availableCountries: "Países Disponíveis",

  version: "Versão",

  myProfile: "O Meu Perfil",
  viewAccountDetails: "Ver os detalhes da sua conta",

  firstName: "Primeiro Nome",
  lastName: "Apelido",
  emailAddress: "Endereço de Email",
  mobileNumber: "Número de Telemóvel",
  nifTaxId: "NIF",
  deliveryAddress: "Morada de Entrega",

  optional: "opcional",
  otpVerifiedTitle: "Verificado com sucesso",
  otpVerifiedBody: "O seu código foi verificado.",
  otpVerifiedSecure: "Verificado e seguro",
  shareFailed: "Não foi possível partilhar este artigo. Tente novamente.",
  shareItemIntro: "Encontrei isto na DeliGo:",
  riderInstructions: "Instruções para o estafeta",
  riderInstructionsPlaceholder: "ex.: Deixar à porta, tocar duas vezes",
  required: "obrigatório",
  chooseUpTo: "Escolha até",
  // Grupos de complementos obrigatórios: "Escolha pelo menos 1 · até 2" / "Escolha 1".
  chooseAtLeast: "Escolha pelo menos",
  upTo: "até",
  chooseExactly: "Escolha",
  // Aviso ao "Adicionar ao carrinho": "Molhos: escolha pelo menos 1".
  groupChooseAtLeast: "escolha pelo menos",
  selectVariationFirst: "Escolha uma opção acima antes de adicionar ao carrinho",
  readMore: "Ler mais",
  showLess: "Ler menos",
  selectRequiredAddons: "Selecione as opções obrigatórias",
  increaseQuantity: "Aumentar quantidade",
  decreaseQuantity: "Diminuir quantidade",
  failedToUpdateAddon: "Falha ao atualizar o complemento",

  noAddressSaved: "Nenhuma morada guardada",

  manageAccountInfo: "Gerencie as informações e preferências da sua conta",

  basicInformation: "Informação Básica",

  searchAddressPlaceholder: "Pesquise a sua morada...",

  labelAs: "Identificar como",

  houseApartmentFloorPlaceholder: "ex. 123, 4º Andar, Porta B",

  uploadingImage: "A carregar imagem...",

  saveChanges: "Guardar Alterações",
  sendOtp: "Enviar OTP",
  sending: "A enviar...",
  otp: "OTP",
  verify: "Verificar",
  verifying: "A verificar...",
  // Apenas Portugal, o indicativo é obrigatório em vez de assumido, e a API
  // rejeita os espaços com que o número é normalmente escrito — daí o formato
  // que funciona sempre.
  invalidPortugueseNumber:
    "Comece com o indicativo — +351 seguido de 9 dígitos.",
  changeNotSavedUntilVerified:
    "Ainda não guardado — confirme esta alteração com o código para a aplicar.",
  profileSavedContactNotVerified:
    "Perfil guardado. O novo email ou número de telefone não foi aplicado — confirme-o primeiro com o código.",
  firstNameRequired: "Introduza o seu primeiro nome.",
  myOrders: "Os Meus Pedidos",

  trackOrdersDescription:
    "Acompanhe os seus pedidos ativos e veja o histórico de pedidos.",

  ongoing: "Em Curso",
  history: "Histórico",

  noOngoingOrders: "Sem pedidos em curso",

  previousOrdersMessage: "Os seus pedidos anteriores aparecerão aqui",

  chefPreparingMeal: "O chef está a preparar a sua refeição",

  waitingRestaurantConfirmation: "A aguardar confirmação",

  accepted: "Aceite",
  pending: "Pendente",
  loadingMap: "A carregar mapa...",

  restaurant: "Parceiro",

  restaurantPlaceholder: "Restaurante",
  locationPlaceholder: "Localização",

  restaurantAddressPending:
    "A morada de recolha aparecerá após a confirmação do pedido",

  restaurantAddressComingSoon: "Morada disponível em breve",

  // Contagem inline ("3 itens · €9,23"). A forma de cabeçalho é `orderItems`.
  item: "item",
  items: "itens",
  orderItems: "Itens do Pedido",

  billSummary: "Resumo da Fatura",

  totalAmount: "Valor Total",

  downloadInvoice: "Descarregar Fatura",
  invoiceDownloaded: "Fatura descarregada",
  invoiceDownloadFailed: "Não foi possível descarregar a fatura",

  reorder: "Encomendar Novamente",
  reorderAddedToCart: "Artigos adicionados ao seu carrinho",
  reorderFailed: "Não foi possível encomendar estes artigos novamente",

  // Fechados, por tipo de parceiro — em português muda a frase, não só o nome.
  // Offers: the free item a buy-and-reward offer gives (Sep 2026 API).
  freeWithOffer: "Grátis",
  freeItem: "Item grátis",
  chooseYourFreeItem: "Escolha o seu item grátis",
  buyAndRewardSummary: "Leve {buy}, receba {free} grátis",
  rewardReceived: "Recebeu {item} grátis",

  storeClosedTitleRestaurant: "Este restaurante está fechado",
  storeClosedTitleStore: "Esta loja está fechada",
  storeClosedTitlePartner: "Este parceiro está fechado",
  storeClosedNoticeRestaurant:
    "Pode ver o menu, mas não é possível encomendar até reabrir.",
  storeClosedNoticeStore:
    "Pode ver os produtos, mas não é possível encomendar até reabrir.",
  storeClosedNoticePartner:
    "Pode ver o que oferecem, mas não é possível encomendar até reabrir.",
  storeClosedCannotOrderRestaurant:
    "Este restaurante está fechado neste momento — ainda não pode encomendar.",
  storeClosedCannotOrderStore:
    "Esta loja está fechada neste momento — ainda não pode encomendar.",
  storeClosedCannotOrderPartner:
    "Este parceiro está fechado neste momento — ainda não pode encomendar.",

  // Disponibilidade da loja (plano de encomendas agendadas, Fase 2). `{time}` é a
  // hora local da loja, `{day}` uma data curta ("qui., 5 de nov.").
  paused: "Em pausa",
  currentlyPaused: "Temporariamente em Pausa",
  opensAtTime: "abre às {time}",
  opensTomorrowAt: "abre amanhã às {time}",
  opensOnDayAt: "abre {day} às {time}",
  backAtTime: "volta às {time}",
  backTomorrowAt: "volta amanhã às {time}",
  backOnDayAt: "volta {day} às {time}",
  orderingResumesIn: "As encomendas retomam dentro de",
  hourShort: "h",
  storePausedTitleRestaurant: "Este restaurante está temporariamente em pausa",
  storePausedTitleStore: "Esta loja está temporariamente em pausa",
  storePausedTitlePartner: "Este parceiro está temporariamente em pausa",
  storePausedNoticeRestaurant:
    "Pode ver o menu, mas as encomendas estão em pausa até retomar.",
  storePausedNoticeStore:
    "Pode ver os produtos, mas as encomendas estão em pausa até retomar.",
  storePausedNoticePartner:
    "Pode ver o que oferecem, mas as encomendas estão em pausa até retomar.",
  storePausedCannotOrderRestaurant:
    "Este restaurante está temporariamente em pausa — não pode encomendar agora.",
  storePausedCannotOrderStore:
    "Esta loja está temporariamente em pausa — não pode encomendar agora.",
  storePausedCannotOrderPartner:
    "Este parceiro está temporariamente em pausa — não pode encomendar agora.",

  closingSoon: "Estamos a Fechar em Breve",
  orderWithin: "Peça em",
  minShort: "min",
  secShort: "seg",

  orderStatus: "Estado do Pedido",

  support: "Suporte",

  inProgress: "Em Progresso",
  yourRider: "O Seu Estafeta",
  riderHeadingYourWay: "O estafeta está a caminho da sua localização",
  callRider: "Ligar para Estafeta",
  riderAssigned: "Estafeta atribuído",
  recenterMap: "Centrar Mapa",
  cancelled: "Cancelado",
  rejected: "Rejeitado",
  notCollected: "Não Recolhido",
  location: "Localização",
  orderWasCancelled: "O pedido foi cancelado",
  orderWasRejected: "O seu pedido foi rejeitado",
  orderHasBeenDelivered: "O pedido foi entregue",
  riderIsHeadingToYourLocation: "O estafeta está a caminho da sua localização",

  orderPending: "Pedido Pendente",
  waitingRestaurantResponse: "A aguardar resposta do parceiro",

  orderAccepted: "Pedido Aceite",
  restaurantAcceptedOrder: "O seu pedido foi aceite",

  preparing: "Preparação",
  restaurantPreparingMeal: "O seu pedido está a ser preparado",

  readyForPickup: "Pronto para Recolha",
  orderReadyForPickup: "O seu pedido está pronto para recolha",

  pickedUp: "Recolhido",
  riderPickedUpOrder: "O estafeta recolheu o seu pedido",

  onTheWay: "A Caminho",
  riderHeadingLocation: "O estafeta está a caminho da sua localização",

  orderDelivered: "O pedido foi entregue",

  refundInProgress: "Reembolso Pendente",
  refundInProgressDescription:
    "Vamos devolver o valor total ({amount}). Receberá um email quando o reembolso estiver concluído.",
  refundCompleted: "Reembolso Concluído",
  refundCompletedDescription:
    "O seu pagamento foi reembolsado com sucesso para a sua conta.",
  refundNotEligible: "Sem Reembolso",
  refundNotEligibleDescription:
    "O parceiro já tinha aceite este pedido quando foi cancelado, pelo que não há direito a reembolso.",

  cancelOrder: "Cancelar Pedido",
  cancelOrderTitle: "Cancelar este pedido?",
  cancelOrderDescription:
    "Se o parceiro ainda não tiver aceite o seu pedido, será reembolsado. Depois de aceite, não há direito a reembolso.",
  cancelReason: "Motivo",
  cancelReasonPlaceholder: "Diga-nos porque está a cancelar",
  cancelReasonQuestion: "Porque quer cancelar este pedido?",
  cancelReasonChangedMind: "Mudei de ideias",
  cancelReasonMistake: "Encomendei por engano",
  cancelReasonTooLong: "Está a demorar demasiado",
  cancelReasonOther: "Outro",
  keepOrder: "Manter Pedido",
  confirmCancelOrder: "Cancelar Pedido",
  orderCanceled: "O seu pedido foi cancelado",
  cancelOrderFailed: "Não foi possível cancelar este pedido",

  paid: "PAGO",
  refunded: "REEMBOLSADO",
  paymentPending: "PENDENTE",
  failed: "FALHOU",

  creditDebitCard: "Cartão de Crédito/Débito",
  visaMastercardMaestro: "Visa, Mastercard, Maestro",

  googlePay: "Google Pay",
  fastSecureCheckout: "Pagamento rápido e seguro",

  applePay: "Apple Pay",
  oneTapCheckout: "Pagamento com um toque",

  otherMethods: "Outros Métodos",
  otherMethodsSubtitle: "MB WAY, PayPal, etc.",

  recommended: "Recomendado",

  paymentInfoSecure:
    "As suas informações de pagamento estão encriptadas e seguras",
  yourReferralCode: "O Seu Código de Referência",

  shareCode: "Partilhar Código",

  friendsReferred: "Amigos Indicados",
  // As recompensas de referência são pontos desde out. 2026, não euros.
  pointsEarned: "Pontos Ganhos",
  yourInvites: "Os Seus Convites",
  invitedOn: "Convidado a {date}",
  invitePending: "Pendente",
  inviteCompleted: "Concluído",
  inviteExpired: "Expirado",
  plusPoints: "+{points} pts",
  noInvitesYet: "Ainda sem convites",
  noInvitesYetBody: "Partilhe o seu código com amigos para começar.",
  failedToLoadReferrals: "Não foi possível carregar as suas referências. Tente novamente.",
  breadcrumb: "Navegação estrutural",

  howItWorks: "Como Funciona",

  shareYourCode: "Partilhe o Seu Código",
  shareYourCodeDescription:
    "Envie o seu código de referência para amigos e familiares através das redes sociais, email ou mensagem.",

  theySignUp: "Eles Registam-se",
  theySignUpDescription:
    "O seu amigo cria uma nova conta utilizando o seu código de referência durante o registo.",

  // Modal de Pontos de Recompensa (mosaico do perfil). As recompensas
  // resgatadas aparecem aqui como "Recompensa resgatada".
  availablePoints: "Pontos disponíveis",
  pointsUnit: "pts",
  pointsTotalEarned: "Total ganho",
  pointsTotalSpent: "Total gasto",
  pointsHistory: "Histórico de pontos",
  pointsExpiringSoon: "Até {points} pontos expiram antes de {date}.",
  pointsExpiresOn: "Expira a {date}",
  pointsLotExpired: "Expirado",
  pointsTypeOrder: "Pontos por encomenda concluída",
  pointsTypeWelcome: "Bónus de boas-vindas",
  pointsTypeReferral: "Recompensa de referência",
  pointsTypeAdjustment: "Ajuste ou reembolso",
  pointsTypeRedeem: "Recompensa resgatada",
  pointsTypeExpired: "Pontos expirados",
  pointsTypeOther: "Pontos",
  noPointsYet: "Ainda sem pontos",
  noPointsYetBody: "Ganha pontos com cada encomenda concluída.",
  failedToLoadPoints: "Não foi possível carregar o seu saldo de pontos.",
  failedToLoadPointsHistory: "Não foi possível carregar o seu histórico de pontos.",
  openRewardPoints: "Abrir pontos de recompensa",
  // Separador Resgatar do modal de Pontos de Recompensa.
  redeemTab: "Resgatar",
  redeem: "Resgatar",
  done: "Concluído",
  failedToLoadRewards: "Não foi possível carregar as recompensas.",
  noRewardsYet: "Sem recompensas disponíveis de momento",
  noRewardsYetBody: "Volte mais tarde — são adicionadas novas recompensas regularmente.",
  rewardPayAtPickup: "{price} no levantamento",
  rewardFree: "Grátis",
  rewardProgress: "Os seus pontos para esta recompensa",
  rewardNeedMorePoints: "Faltam {points} pontos",
  rewardCostsPoints: "Pontos",
  rewardBalanceAfter: "Saldo depois",
  rewardPayAtOffice: "A pagar no escritório",
  rewardPickupDay: "Dia de levantamento",
  rewardPickupTime: "Hora de levantamento",
  rewardPickupNote: "Levante no escritório DeliGo, de segunda a sexta, {open}–{close}.",
  rewardChooseDayAndTime: "Escolha o dia e a hora",
  rewardConfirmClaim: "Confirmar e resgatar",
  rewardPickupDateInvalid: "Essa hora de levantamento já passou. Escolha uma mais tarde.",
  rewardNoLongerAvailable: "Esta recompensa já não está disponível.",
  rewardNotEnoughPoints: "Não tem pontos suficientes para esta recompensa.",
  rewardClaimConflict: "Os seus pontos mudaram durante o resgate. Tente novamente.",
  rewardClaimFailed: "Não foi possível resgatar esta recompensa. Tente novamente.",
  rewardClaimedTitle: "Recompensa resgatada!",
  rewardPickupOn: "Levantamento",
  rewardPointsSpent: "Pontos gastos",
  rewardCollectNote: "Levante-a no escritório DeliGo na data marcada. Anote a data: a aplicação não guarda uma lista dos seus resgates.",
  youEarnPoints: "Ganha Pontos",
  youEarnPointsDescription:
    "Ganha {points} pontos quando o seu amigo concluir a primeira encomenda.",

  loadingReferralData: "A carregar dados de referência...",

  notAvailable: "N/D",
  selectCountry: "Selecionar País",

  selectCountryDescription:
    "Escolha a sua localização para começar a encomendar a melhor comida perto de si.",

  upcomingCountries: "Próximos Países",

  upcoming: "Em Breve",

  liveChat: "Chat ao Vivo",
  realTimeSupport: "Fale com o suporte",
  emailUs: "Envie-nos um email",
  callUs: "Ligue-nos",
  contactSupportTitle: "Como podemos ajudar?",
  contactSupportDescription: "Fale já com a nossa equipa, ou contacte-nos por email ou telefone.",
  supportPaymentPrefill: "Problema com o pagamento",
  generalFaqs: "Perguntas Frequentes",
  generalFaqsDescription: "Respostas, seguimento de pedidos e mais",

  orderIssues: "Problemas com Pedidos",
  orderIssuesDescription: "Acompanhe, altere ou reporte problemas",

  paymentsRefunds: "Pagamentos e Reembolsos",
  paymentsRefundsDescription: "Questões de faturação e estado de reembolsos",

  accountProfile: "Conta e Perfil",
  accountProfileDescription: "Faça a gestão das definições da conta",

  popularQuestions: "Perguntas Populares",

  browseTopics: "Explorar Tópicos",

  reportAnIssue: "Reportar um Problema",
  selectOrderToReport: "Selecione um pedido para reportar um problema",
  noOrdersToReport: "Ainda sem pedidos",
  browseStores: "Explorar lojas",
  // A metade esquerda da frase pré-preenchida, ex. "Problema com Pedido: #ORD-XXXX".
  supportPrefillOrderIssue: "Problema com Pedido",

  paymentsHelpSubtitle:
    "Obtenha ajuda com os seus pagamentos e reembolsos. Selecione um tópico abaixo para falar com a nossa equipa de suporte.",
  refundStatus: "Estado do Reembolso",
  unrecognizedCharge: "Cobrança Não Reconhecida",
  requestInvoice: "Pedir Fatura",
  supportPrefillPayment: "Questão de Pagamento",

  accountHelpSubtitle: "Perguntas comuns sobre a sua conta",
  manageAccount: "Gerir Conta",
  goToSettings: "Ir para Definições",
  goToSettingsDescription: "Faça a gestão de segurança, notificações e mais",
  editProfileDescription: "Atualize o seu nome e número de telefone",
  stillNeedHelp: "Ainda precisa de ajuda?",

  // 🔴 Copiadas da app móvel, por pedido explícito. Três das quatro não
  // correspondem a este cliente — ver a nota no topo de `AccountHelpPage`.
  faqPasswordQuestion: "Como reponho a minha palavra-passe?",
  faqPasswordAnswer:
    "Pode repor a sua palavra-passe indo ao ecrã de Início de Sessão e clicando em 'Esqueci-me da palavra-passe'.",
  faqChangeEmailQuestion: "Posso alterar o meu endereço de email?",
  faqChangeEmailAnswer:
    "De momento, não pode alterar o endereço de email registado diretamente na aplicação. Contacte o suporte.",
  faqDeleteAccountQuestion: "Como elimino a minha conta?",
  faqDeleteAccountAnswer:
    "Vá a Definições > Eliminar Conta. Note que esta ação é irreversível.",
  faqUpdateProfileQuestion: "Como atualizo o meu perfil?",
  faqUpdateProfileAnswer:
    "Pode atualizar o seu nome e número de telefone na secção 'Editar Perfil'.",

  faqTrackOrderQuestion: "Como posso acompanhar o meu pedido?",
  faqTrackOrderAnswer:
    "Pode acompanhar o seu pedido em tempo real acedendo ao separador Pedidos e selecionando o seu pedido ativo. A partir daí verá um mapa em direto com a localização do estafeta e o tempo estimado de entrega.",

  faqDeliveryChargesQuestion: "Quais são os custos de entrega?",
  faqDeliveryChargesAnswer:
    "Os custos de entrega variam consoante a distância e a procura na sua área. O valor exato será sempre apresentado antes da finalização da compra.",

  faqVoucherQuestion: "Como aplico um voucher?",
  faqVoucherAnswer:
    "Introduza o código do voucher durante o checkout e o desconto será aplicado automaticamente se o voucher for válido.",

  // Chat de suporte. Os três sufixos são a forma compacta dentro de um balão
  // ("5m", "3h") — não `minutesAgo`/`hoursAgo`, que são a forma longa usada na
  // lista de notificações.
  aiAgent: "Agente IA",
  supportTeam: "Equipa de Suporte",
  activeNow: "Ativo agora",
  noMessagesYet: "Ainda sem mensagens",
  supportEmptyHint:
    "Envie-nos uma mensagem e a nossa equipa entrará em contacto consigo.",
  loadOlderMessages: "Carregar mensagens anteriores",
  typeAMessage: "Escreva uma mensagem...",
  send: "Enviar",
  attachFile: "Anexar uma foto",
  removeAttachment: "Remover anexo",
  attachment: "Anexo",
  attachmentTypeNotSupported: "Só é possível anexar imagens PNG, JPEG e WEBP.",
  attachmentTooLarge:
    "Esse ficheiro é maior do que 5 MB. Anexe um ficheiro mais pequeno.",
  attachmentUploadFailed: "Não foi possível carregar esse ficheiro. Tente novamente.",
  messageSendFailed: "Mensagem não enviada. Tente novamente.",
  supportAgeMinute: "m",
  supportAgeHour: "h",
  supportAgeDay: "d",

  settingsDescription:
    "Gerencie a experiência da aplicação, detalhes da conta e preferências.",

  appSettings: "Definições da Aplicação",

  darkMode: "Modo Escuro",
  darkModeDescription: "Ajustar a aparência da aplicação",

  notificationsDescription: "Ativar atualizações de pedidos e promoções",

  locationServices: "Serviços de Localização",
  locationServicesDescription:
    "Para deteção mais rápida da morada de entrega",

  language: "Idioma",

  orderPreferences: "Preferências de Pedido",

  defaultDeliveryTime: "Tempo de Entrega Padrão",
  asap: "O mais rápido possível",

  dietaryPreferences: "Preferências Alimentares",
  noneSet: "Nenhuma definida",
  comingSoon: "Em breve",

  legal: "Legal",

  termsOfService: "Termos de Serviço",
  privacyPolicy: "Política de Privacidade",
  // O nome oficial, tal como aparece em livroreclamacoes.pt — não uma tradução
  // de "Complaints Book".
  complaintsBook: "Livro de Reclamações",

  about: "Sobre",

  deleteAccount: "Eliminar Conta",
  deleteAccountDescription: "Eliminar permanentemente a sua conta",
  deleteAccountWarning:
    "Lamentamos a sua partida. Por favor, preencha o formulário abaixo para solicitar a eliminação da conta. Os seus dados serão removidos permanentemente no prazo de 24 horas após a verificação.",
  fullName: "Nome Completo",
  contactNumber: "Número de Contacto",
  requestDeletion: "Solicitar Eliminação",
  returnToHome: "Voltar para a Página Inicial",
  pleaseFillFields: "Por favor, preencha todos os campos.",
  requestSubmitted: "Pedido Submetido",
  deleteAccountRequestReceived:
    "O seu pedido de eliminação de conta foi recebido. A nossa equipa irá verificar as suas informações e a sua conta será eliminada permanentemente no prazo de 24 horas.",
  close: "Fechar",
  goBackHome: "Voltar ao Início",

  loadingAddresses: "A carregar moradas...",

  active: "ATIVO",

  noSavedAddressesFound: "Nenhuma morada guardada encontrada.",
  vouchersDescription:
    "Poupe mais nas suas refeições favoritas com os vouchers DeliGo.",
  available: "Disponíveis",
  expired: "Expirado",
  loadingOffers: "A carregar ofertas...",
  noExpiredVouchers: "Sem vouchers expirados",
  noExpiredVouchersDescription:
    "Todos os vouchers utilizados ou expirados aparecerão aqui. Neste momento está tudo em dia!",
  noAvailableVouchers: "Não existem vouchers disponíveis.",
  copied: "Copiado",
  // Vouchers: an offer without a code (5 Dec 2026).
  voucherNoCodeNeeded: "Não precisa de código",
  voucherAppliedAutomatically: "Aplicado automaticamente no checkout",
  copy: "Copiar",
  termsAndConditionsApply: "Aplicam-se T&C",
  failedToCopyCode: "Falha ao copiar o código",
  failedToLoadOffers: "Falha ao carregar ofertas",
  expiresInOneDay: "Expira em 1 dia",
  expiresIn: "Expira em",
  days: "dias",
  loginFastReliable:
    "Entrega de comida rápida e confiável com uma experiência de login simples.",
  welcomeBack: "Bem-vindo de volta",
  loginOrCreateAccount: "Entrar ou criar uma conta",

  mobile: "Telemóvel",

  // A linha por baixo de "Entrar ou criar uma conta", que muda com o separador
  // e o passo. Estavam fixas em inglês em `useLoginFlow`, pelo que um cliente
  // português lia todo o fluxo de login em inglês. A variante de e-mail é a que
  // avisa sobre o spam: um e-mail de OTP vem de um remetente desconhecido e uma
  // só vez, exatamente o que os filtros retêm.
  loginHintMobile: "Use o seu número de telemóvel para receber um OTP.",
  loginHintEmail: "Use o seu e-mail para receber um OTP.",
  loginHintOtpMobile: "Introduza o OTP enviado para o seu telemóvel.",
  loginHintOtpEmail:
    "Introduza o OTP enviado para o seu e-mail. Se não o encontrar, verifique a pasta de spam.",
  // As palavras de `loginHintOtpEmail` que a página de login mostra a negrito.
  // Têm de aparecer nessa frase exatamente como aqui.
  loginHintSpamFolder: "pasta de spam",

  enterOtp: "Introduza o OTP",

  selectCountryCode: "Selecionar código do país",
  chooseCountryAndDialCode: "Escolha o seu país e código de marcação",

  referralCodeOptional: "Código de referência (opcional)",

  sendingOtp: "A enviar OTP...",

  changeDetails: "Alterar dados",

  verifyOtp: "Verificar OTP",
  verifyingOtp: "A verificar...",

  resendOtp: "Reenviar OTP",
  phoneRequiredTitle: "Adicione o seu número de telemóvel para encomendar",
  phoneRequiredBody: "A loja e o estafeta precisam de um número válido para o contactar. Confirme-o com um código que enviamos por SMS — o seu carrinho fica como está.",
  phoneUnverifiedBody: "O seu número de telemóvel ainda não está confirmado. Envie um código por SMS para o confirmar — o seu carrinho fica como está.",
  phoneRequiredToOrder: "Confirme o seu número de telemóvel para fazer esta encomenda.",
  phoneCodeSent: "Código enviado por SMS.",
  phoneVerifiedCanOrder: "Número de telemóvel confirmado. Já pode fazer a sua encomenda.",
  resendingOtp: "A reenviar OTP...",

  otpSentTo: "OTP enviado para",

  // Substitui a legenda genérica `otpSentTo` nos envios por telemóvel, que
  // nomeiam o canal; os envios por email não têm canal.
  otpSentViaSms: "Código enviado por SMS para",
  otpErrorDeliveryFailed: "Não foi possível enviar o código. Verifique o número ou o email e tente novamente daqui a pouco.",
  otpErrorAttemptsExceeded: "Demasiados códigos errados. Por segurança, o início de sessão está suspenso durante 15 minutos. Pode tentar novamente às {time}.",
  otpErrorAttemptsExceededShort: "Demasiados códigos errados. Aguarde 15 minutos e tente novamente.",
  loginErrorPhoneCountry: "Só pode usar números de telemóvel portugueses (+351).",
  socialLinkTitle: "Associe a sua conta {provider}",
  socialLinkSubtitle: "Este email já tem uma conta DeliGo",
  socialLinkHint: "Enviámos um código de 6 dígitos para {email}. Introduza-o para associar o {provider} à sua conta.",
  socialLinkHintNoEmail: "Enviámos um código de 6 dígitos para o email da sua conta DeliGo. Introduza-o para associar o {provider} a essa conta.",
  socialLinkVerify: "Verificar e associar {provider}",
  socialLinkCodeSent: "Código enviado. Verifique o seu email, incluindo a pasta de spam.",

  // Erros do formulário de login redigidos por nós (17 out 2026). O texto do
  // servidor para um número errado era um genérico "Falha na validação.
  // Verifique os campos destacados…", sem nada destacado.
  loginErrorPhoneRequired: "Introduza o seu número de telemóvel.",
  loginErrorPhoneInvalid: "Introduza um número de telemóvel português válido — 9 dígitos, ex.: 912 345 678.",
  loginErrorEmailRequired: "Introduza o seu endereço de email.",
  loginErrorEmailInvalid: "Introduza um endereço de email válido, ex.: nome@exemplo.com.",
  loginErrorRequestOtpFirst: "Peça primeiro um novo OTP.",
  loginErrorEnterOtp: "Introduza o OTP que recebeu.",
  loginErrorNoSession: "Não foi possível iniciar sessão. Peça um novo código e tente novamente.",
  // Bloqueio do reenvio. O tempo é composto no JSX a seguir ("Reenviar OTP em 4:59").
  resendOtpIn: "Reenviar OTP em",
  // "Enviar OTP" de novo para o mesmo número ou email durante o bloqueio:
  // não é enviado um novo código.
  otpAlreadySent: "Já enviámos um código. Introduza-o abaixo, ou peça um novo quando o tempo terminar.",

  // Autenticação social. `orWith` identifica a linha que separa o formulário de
  // OTP dos botões dos fornecedores.
  orWith: "ou com",
  continueWithGoogle: "Continuar com Google",
  continueWithFacebook: "Continuar com Facebook",
  socialLoginFailed: "A autenticação falhou. Tente novamente.",
  // O Facebook só devolve o email se a conta tiver um email *confirmado*. É um
  // estado comum em contas criadas com número de telemóvel e não é algo que
  // possamos corrigir, por isso o texto indica uma alternativa.
  socialEmailRequired:
    "Não conseguimos obter o seu email dessa conta. Permita o acesso ao email e tente novamente, ou entre com o seu número de telemóvel.",
  socialAccountAlreadyLinked:
    "Essa conta já está associada a outro utilizador DeliGo.",
  socialUnavailable: "Esta opção de entrada está temporariamente indisponível.",

  byContinuingAgree: "Ao continuar, concorda com os nossos",

  selectLanguage: "Selecionar idioma",

  english: "Inglês",
  portuguese: "Português",

  deviceLimitExceeded: "Limite de dispositivos excedido",
  deviceLimitExceededDescription:
    "Atingiu o número máximo de dispositivos permitidos. Pretende remover uma sessão existente e iniciar sessão neste dispositivo?",

  removeSession: "Remover",
  portugues: "Português",
  // Plain letters, bolded by CSS in Footer.tsx. Previously written in Unicode
  // Mathematical Sans-Serif Bold, a block with no accented characters — so "é"
  // and the "ó" of "tecnológica" fell back to a different font mid-word.
  footerDescription:
    "DeliGo é uma plataforma tecnológica de mercado que liga clientes, estabelecimentos comerciais e estafetas independentes.",
  aboutSlogan:
    "𝗗𝗲𝗹𝗶𝗚𝗼 é 𝘂𝗺𝗮 𝗽𝗹𝗮𝘁𝗮𝗳𝗼𝗿𝗺𝗮 𝘁𝗲𝗰𝗻𝗼𝗹ó𝗴𝗶𝗰𝗮 𝗱𝗲 𝗺𝗲𝗿𝗰𝗮𝗱𝗼 𝗾𝘂𝗲 𝗹𝗶𝗴𝗮 𝗰𝗹𝗶𝗲𝗻𝘁𝗲𝘀, 𝗲𝘀𝘁𝗮𝗯𝗲𝗹𝗲𝗰𝗶𝗺𝗲𝗻𝘁𝗼𝘀 𝗰𝗼𝗺𝗲𝗿𝗰𝗶𝗮𝗶𝘀 𝗲 𝗲𝘀𝘁𝗮𝗳𝗲𝘁𝗮𝘀 𝗶𝗻𝗱𝗲𝗽𝗲𝗻𝗱𝗲𝗻𝘁𝗲𝘀.",
  company: "Empresa",
  aboutUs: "Sobre Nós",
  partnerWithUs: "Seja Nosso Parceiro",
  fleetManager: "Gestor de Frota",

  contactUs: "Contacte-nos",
  faqs: "Perguntas Frequentes",

  getTheApp: "Obtenha a App",
  mobileExperience:
    "Desfrute da experiência completa no seu dispositivo móvel.",

  allRightsReserved: "Todos os direitos reservados.",
  aboutDeligo: "Sobre a DeliGo",

  aboutHeroSubtitle: "Entregando Conveniência, Conectando Comunidades",

  aboutParagraph1:
    "A DeliGo é uma plataforma digital de última geração que reúne entrega de comida, compras de supermercado, serviços de estafeta, soluções logísticas e futuros serviços de mobilidade num único ecossistema robusto. Estamos empenhados em transformar a forma como as pessoas, as empresas e as comunidades se conectam, fornecendo serviços rápidos, fiáveis e impulsionados pela tecnologia em todo o território de Portugal e além-fronteiras.",

  aboutParagraph2:
    "Mais do que uma empresa de entregas, a DeliGo é uma plataforma tecnológica desenvolvida para resolver os desafios do quotidiano. Quer se trate de entregar uma refeição em poucos minutos, ajudar os comerciantes locais a alcançar mais clientes, apoiar empresas com soluções logísticas ou criar novas oportunidades de rendimento para motoristas e parceiros de entrega, a DeliGo foi desenhada para facilitar a vida e tornar os negócios mais eficientes.",

  aboutParagraph3:
    "A nossa plataforma combina inovação, logística inteligente, acompanhamento em tempo real, pagamentos digitais seguros e um serviço focado no cliente para garantir uma experiência fluida a todos os que utilizam a DeliGo.",

  whatMakesDeligoDifferent: "O Que Torna a DeliGo Diferente?",

  allInOneServiceEcosystem: "Ecossistema de Serviços Integrados (Tudo-em-Um)",

  comprehensiveSuite:
    "Uma gama completa de serviços integrados para o dia a dia, adaptados às necessidades modernas:",

  technologyDrivenOperations: "Operações Impulsionadas pela Tecnologia",

  technologyDrivenOperationsDescription:
    "Software avançado e automatização que ajudam a otimizar as entregas, as rotas, o desempenho dos motoristas e a experiência global do cliente.",
  empoweringLocalBusinesses: "Capacitação do Comércio Local",
  empoweringLocalBusinessesDescription:
    "Ajudamos restaurantes, supermercados, farmácias, retalhistas e comerciantes locais a aumentar as suas vendas através da transformação digital e de um maior alcance de clientes.",

  realTimeVisibility: "Visibilidade em Tempo Real",
  realTimeVisibilityDescription:
    "Os clientes e as empresas podem acompanhar as encomendas, as entregas e as operações da frota em tempo real.",

  flexibleEarningOpportunities: "Oportunidades Flexíveis de Rendimento",
  flexibleEarningOpportunitiesDescription:
    "A DeliGo cria oportunidades de rendimento para parceiros de entrega, motoristas, proprietários de frotas e prestadores de serviços independentes.",

  smartLogisticsNetwork: "Rede Logística Inteligente",
  smartLogisticsNetworkDescription:
    "Os nossos sistemas inteligentes de despacho e otimização de rotas reduzem os tempos de entrega e aumentam a eficiência operacional.",

  businessGrowthPartner: "Parceiro de Crescimento de Negócios",
  businessGrowthPartnerDescription:
    "Fornecemos aos comerciantes e clientes empresariais ferramentas robustas, análises de dados, suporte de marketing e soluções logísticas para os ajudar a escalar.",

  customerCentricInnovation: "Inovação Centrada no Cliente",
  customerCentricInnovationDescription:
    "Cada funcionalidade que desenvolvemos foi pensada para melhorar a conveniência, a fiabilidade, a acessibilidade económica e a satisfação do utilizador.",

  dataDrivenDecisionMaking: "Tomada de Decisão Baseada em Dados",
  dataDrivenDecisionMakingDescription:
    "A nossa plataforma utiliza dados analíticos e indicadores de desempenho para melhorar continuamente a qualidade do serviço e a eficiência operacional.",

  scalableInfrastructure: "Infraestrutura Escalável",
  scalableInfrastructureDescription:
    "A DeliGo foi construída com uma arquitetura tecnológica moderna, capaz de suportar uma rápida expansão em múltiplas cidades e países.",

  sustainabilityCommitment: "Compromisso com a Sustentabilidade",
  sustainabilityCommitmentDescription:
    "Estamos empenhados em apoiar operações de entrega ambientalmente responsáveis e a futura adoção de soluções de mobilidade elétrica.",

  communityImpact: "Impacto Comunitário",
  communityImpactDescription:
    "Ao conectar clientes, comerciantes e prestadores de serviços, a DeliGo ajuda a fortalecer as economias locais e a criar oportunidades económicas duradouras.",
  ourVision: "A Nossa Visão",

  ourVisionDescription:
    "Tornarmo-nos num dos ecossistemas de entrega, logística e mobilidade mais fiáveis e inovadores da Europa, criando conexões mais inteligentes entre pessoas, empresas e comunidades.",

  ourCoreValues: "Os Nossos Valores Clicares",

  ourMission: "A Nossa Missão",

  innovation: "Inovação",
  innovationDescription:
    "Desenvolver continuamente soluções mais inteligentes.",

  reliability: "Fiabilidade",
  reliabilityDescription: "Cumprir as nossas promessas em cada entrega.",

  integrity: "Integridade",
  integrityDescription:
    "Construir confiança através da transparência e responsabilidade.",

  customerSuccess: "Sucesso do Cliente",
  customerSuccessDescription:
    "Colocar os clientes no centro de tudo o que fazemos.",

  excellence: "Excelência",
  excellenceDescription:
    "Procurar os mais elevados padrões no serviço e nas operações.",

  sustainability: "Sustentabilidade",
  sustainabilityDescription:
    "Apoiar o crescimento responsável e a consciência ambiental.",

  missionItem1: "Simplificar o quotidiano através da tecnologia.",
  missionItem2: "Proporcionar experiências excecionais aos clientes.",
  missionItem3:
    "Capacitar os negócios locais a prosperarem no ambiente digital.",
  missionItem4: "Criar oportunidades sustentáveis de rendimento.",
  missionItem5: "Construir uma rede logística fiável e inteligente.",
  missionItem6: "Impulsionar a inovação em serviços de mobilidade e entrega.",
  missionItem7: "Expandir nos mercados europeus com soluções escaláveis.",

  deligoPromise: "A PROMESSA DELIGO",

  deligoPromiseTagline: "Rápido. Fiável. Conectado.",

  deligoPromiseDescription:
    "Na DeliGo, não entregamos apenas produtos. Entregamos conveniência, oportunidade, crescimento e conexões significativas que melhoram a vida quotidiana. O nosso objetivo é ser a plataforma em que as pessoas confiam sempre que precisam de algo entregue, transportado ou conectado.",
  foodDelivery: "Entrega de Comida",
  groceryDelivery: "Entrega de Supermercado e Mercearia",
  courierParcelServices: "Serviços de Estafeta e Encomendas",
  lastMileLogistics: "Logística de Última Milha (Last-Mile)",
  fleetManagementSolutions: "Soluções de Gestão de Frotas",
  deligoRideMobilityPlatform: "Plataforma de Mobilidade DeliGo Ride",

  // Hero & Search
  contactTitle: "Contacte-nos",

  // Category Titles
  rideFleetFaqs: "DeliGo Ride & Gestão de Frotas",
  securityInnovationFaqs: "Segurança, Privacidade e Inovação",

  tagline: "DeliGo – A sua comida favorita, entregue à sua porta.",

  // General FAQs (5 items)
  general_q5: "A DeliGo está disponível para Android e iOS?",
  general_a5:
    "Sim, a aplicação DeliGo está disponível tanto para as plataformas Android como iOS.",

  // Merchant FAQs (6 items)
  merchant_q6: "A DeliGo ajuda a promover o meu negócio?",
  merchant_a6:
    "Sim. A DeliGo disponibiliza campanhas de marketing, listagens em destaque, promoções sazonais e ferramentas para aumentar a visibilidade digital da sua marca.",

  // Ride & Fleet FAQs (6 items)
  ride_q1: "O que é o DeliGo Ride?",
  ride_a1:
    "O DeliGo Ride é o próximo serviço de transporte de passageiros (ride-hailing) que ligará utilizadores a motoristas licenciados através de uma plataforma móvel totalmente segura.",
  ride_q2: "O DeliGo Ride disponibilizará transfers de e para o aeroporto?",
  ride_a2:
    "Sim. Estarão disponíveis serviços de transfer para o aeroporto, bem como viagens e trajetos programados sob agendamento prévio.",
  ride_q3: "Como será garantida a segurança dos passageiros?",
  ride_a3:
    "As medidas de segurança integradas incluem a verificação rigorosa de motoristas, acompanhamento de viagens por GPS em tempo real, monitorização contínua de rotas, botão de assistência de emergência e suporte dedicado.",
  ride_q4: "O que é a Gestão de Frotas DeliGo (Fleet Management)?",
  ride_a4:
    "É uma plataforma inteligente concebida especificamente para apoiar empresas na gestão avançada de veículos, motoristas, otimização de rotas, controlo de desempenho e eficiência operacional.",
  ride_q5: "Quem pode utilizar a Gestão de Frotas DeliGo?",
  ride_a5:
    "Empresas de logística, fornecedores de transportes, operadores de distribuição urbana e frotas corporativas/empresariais de qualquer dimensão.",
  ride_q6: "A DeliGo disponibiliza a localização e rastreamento de veículos?",
  ride_a6:
    "Sim. O rastreamento de veículos por GPS em tempo real e os relatórios analíticos de desempenho da condução estão totalmente disponíveis através do dashboard de gestão de frotas.",

  // Security & Innovation FAQs (6 items)
  security_q4: "Quais os próximos serviços que a DeliGo planeia introduzir?",
  security_a4:
    "Os planos futuros incluem o lançamento global do DeliGo Ride, a integração de soluções avançadas de mobilidade elétrica, novos serviços de logística personalizada, tecnologias preditivas de frota e otimização de rotas de entrega baseada em Inteligência Artificial (IA).",
  security_q5: "O que diferencia a DeliGo da concorrência?",
  security_a5:
    "A DeliGo distingue-se por unificar as vertentes de entregas instantâneas, logística comercial, mobilidade e gestão inteligente de frotas numa única plataforma digital centralizada, criando um ecossistema completo para pessoas e empresas.",
  security_q6: "Como posso ficar a par das novidades da DeliGo?",
  security_a6:
    "Pode consultar o nosso website oficial, acompanhar as nossas redes sociais ativas ou subscrever diretamente a nossa newsletter e comunicações de novidades.",
  contactPageTitle: "Contacte a DeliGo",
  contactPageSubtitle:
    "Adoraríamos saber a sua opinião. Quer tenha uma pergunta, precise de apoio, queira tornar-se parceiro ou simplesmente saber mais sobre a DeliGo, a nossa equipa está aqui para ajudar.",

  // Contact Cards
  contactCallTitle: "Ligue-nos",
  contactCallDetail1: "+351 21 757 0184",
  contactCallDetail2: "+351 932 164 451",
  contactEmailTitle: "Envie-nos um Email",
  contactEmailDetail1: "contact@deligo.pt",
  contactEmailDetail2: "geral@deligo.pt",
  contactVisitTitle: "Visite-nos",
  contactVisitDetail1: "Rua Joaquim Agostinho 16C",
  contactVisitDetail2: "1750-126 Lisboa, Portugal",
  contactWebsiteTitle: "Website",
  contactWebsiteDetail1: "www.deligo.pt",

  // Location Section
  contactLocationTitle: "Visite o Nosso Escritório",
  contactLocationDescription:
    "Localizada em Lisboa, Portugal, a DeliGo está a construir o futuro das entregas, logística, mobilidade e comércio digital.",
  contactAddressLine1: "Rua Joaquim Agostinho 16C",
  contactAddressLine2: "1750-126 Lisboa, Portugal",
  contactEmailButton: "Enviar Email",
  contactWhatsAppButton: "WhatsApp",

  // CTA Section
  contactCtaTitle: "Precisa de Ajuda?",
  contactCtaDescription:
    "A nossa equipa está pronta para o ajudar com perguntas, pedidos de apoio, parcerias ou questões comerciais.",

  privacyHeroTitle: "Política de Privacidade",
  privacyHeroDescription:
    'Esta Política de Privacidade explica como a DeliGo ("DeliGo", "nós", "nos" ou "nosso") recolhe, usa, divulga e protege as suas informações quando utiliza os nossos websites, aplicações e serviços.',

  // Sidebar / Nav links
  privacyNavWhoWeAre: "Quem somos",
  privacyNavDataCollect: "Dados recolhidos",
  privacyNavHowWeUse: "Como usamos",
  privacyNavLegalBases: "Bases legais",
  privacyNavSharing: "Partilha",
  privacyNavCookies: "Cookies",
  privacyNavRetention: "Retenção",
  privacyNavRights: "Os seus direitos",
  privacyNavSecurity: "Segurança",
  privacyNavInternational: "Transferências internacionais",
  privacyNavChildren: "Crianças",
  privacyNavChanges: "Alterações",
  privacyNavDeletion: "Eliminar conta",
  privacyNavContact: "Contacte-nos",

  // Section: Who we are
  privacyWhoWeAreTitle: "1) Quem somos",
  privacyWhoWeAreText:
    'A DeliGo LDA é a responsável pelo tratamento de dados pessoais processados através dos nossos websites, aplicações e plataformas (coletivamente, os "Serviços"). Sede: [adicionar endereço da empresa]. Contacto: info@deligoeu.com. Se aceder à DeliGo através de um parceiro empresarial ou de frota, esse parceiro pode ser um controlador independente para o seu próprio processamento.',

  // Section: Data we collect
  privacyDataCollectTitle: "2) Dados que recolhemos",
  privacyDataYouProvideTitle: "Informação que fornece",
  privacyDataYouProvideItems: [
    "Detalhes da conta (nome, email, telefone, palavra-passe).",
    "Dados de perfil e verificação (identificação, licença TVDE/condutor, documentos do veículo, informações de comerciante/empresa).",
    "Moradas, instruções de entrega, mensagens de suporte, avaliações.",
    "Detalhes de pagamento (tokenizados pelos nossos processadores de pagamento; não armazenamos números de cartão completos).",
  ],
  privacyDataAutoTitle: "Informação que recolhemos automaticamente",
  privacyDataAutoItems: [
    "Dados de dispositivo e registo (IP, navegador, versão do SO, versão da app, timestamps, registos de falhas).",
    "Dados de utilização (páginas visualizadas, funcionalidades utilizadas, URLs de referência, atribuição de campanhas).",
    "Localização aproximada ou precisa quando permite serviços de localização (para viagens/entregas).",
    "Cookies, pixels e tecnologias semelhantes (ver Cookies).",
  ],
  privacyDataThirdPartyNote:
    "Podemos também receber dados de terceiros (por exemplo, serviços de verificação de identidade, fornecedores de pagamento, parceiros de frota ou empresariais) quando legal.",

  // Section: How we use
  privacyHowUseTitle: "3) Como utilizamos as suas informações",
  privacyHowUseItems: [
    "Fornecer e operar os Serviços (criação de conta, encomendas, viagens, entregas, pagamentos).",
    "Verificar identidade, elegibilidade e conformidade (ex., integração de motoristas/comerciantes).",
    "Processar pagamentos, prevenir fraudes e garantir a segurança da plataforma.",
    "Comunicar consigo (mensagens de serviço, suporte, atualizações de políticas, marketing com consentimento quando necessário).",
    "Melhorar e personalizar os Serviços, análises e monitorização de desempenho.",
    "Cumprir obrigações legais e aplicar os nossos Termos.",
  ],

  // Section: Legal bases
  privacyLegalBasesTitle: "4) Bases legais para o processamento (RGPD/UE)",
  privacyLegalBasesItems: [
    "Contrato: Para fornecer os Serviços que solicita (ex., viagens, entregas, conta e pagamentos).",
    "Interesses legítimos: Segurança da plataforma, prevenção de fraudes, análises, melhoria do produto, marketing direto limitado.",
    "Consentimento: Onde necessário para marketing, cookies/análises ou partilha de localização precisa.",
    "Obrigação legal: Requisitos fiscais, contabilísticos, regulatórios e de segurança.",
  ],

  // Section: Sharing
  privacySharingTitle: "5) Quando partilhamos as suas informações",
  privacySharingItems: [
    "Fornecedores de serviços (subcontratantes): Alojamento na nuvem, análises, ferramentas de suporte ao cliente, verificação de identidade e processadores de pagamento — vinculados por contratos para proteger os seus dados.",
    "Partes da transação: Motoristas, estafetas, comerciantes, administradores de frota ou empresa para cumprir a sua encomenda/viagem.",
    "Legal e segurança: Autoridades policiais, reguladores, ou para proteger direitos, segurança e propriedade.",
    "Eventos corporativos: Em fusões, aquisições ou reorganização, com aviso razoável.",
  ],

  // Section: Cookies
  privacyCookiesTitle: "6) Cookies e tecnologias semelhantes",
  privacyCookiesText:
    "Utilizamos cookies essenciais para o funcionamento do nosso site, e cookies opcionais de análise/marketing para compreender a utilização e melhorar o desempenho. Pode controlar os cookies não essenciais através do nosso banner de cookies ou das definições do seu navegador. Bloquear alguns cookies pode afetar a funcionalidade.",

  // Section: Retention
  privacyRetentionTitle: "7) Retenção de dados",
  privacyRetentionText:
    "Mantemos os dados pessoais apenas enquanto necessário para os fins descritos acima — tipicamente durante a vida da sua conta e por um período exigido por lei (ex., fiscal e contabilístico). Quando os dados já não são necessários, são eliminados ou anonimizados de forma segura.",

  // Section: Security
  privacySecurityTitle: "8) Segurança",
  privacySecurityText:
    "Implementamos salvaguardas administrativas, técnicas e físicas (encriptação em trânsito, controlos de acesso, registos, menor privilégio, revisões regulares). Nenhum método de transmissão ou armazenamento é 100% seguro; trabalhamos continuamente para melhorar as nossas proteções.",

  // Section: International transfers
  privacyInternationalTitle: "9) Transferências internacionais de dados",
  privacyInternationalText:
    "Quando os dados são transferidos para fora do EEE/Reino Unido, utilizamos mecanismos de transferência legais, como as Cláusulas Contratuais Tipo da Comissão Europeia e salvaguardas adicionais conforme apropriado.",

  // Section: Your rights
  privacyRightsTitle: "10) Os seus direitos de privacidade",
  privacyRightsLead: "Dependendo da sua localização, pode ter o direito de:",
  privacyRightsItems: [
    "Aceder, corrigir ou eliminar os seus dados pessoais.",
    "Opor-se ou restringir determinados processamentos e retirar o consentimento quando nos baseamos no consentimento.",
    "Receber uma cópia portátil dos seus dados.",
    "Apresentar uma reclamação à sua autoridade local de proteção de dados.",
  ],
  privacyRightsContact:
    "Para exercer os seus direitos, contacte-nos em privacy@deligoeu.com. Podemos precisar de verificar a sua identidade.",

  // Section: Account Deletion
  privacyDeletionTitle: "11) Eliminação de Conta",
  privacyDeletionText:
    "Tem o direito de solicitar a eliminação da sua conta DeliGo e dos dados pessoais associados. Após a eliminação da conta, poderá perder o acesso a serviços, histórico e informações armazenadas.",
  privacyDeletionRequestText:
    "Para solicitar a eliminação da conta, visite a nossa página dedicada:",
  privacyDeletionButton: "Solicitar Eliminação de Conta",
  privacyDeletionNote:
    "Nota: Alguns dados podem ser retidos para fins legais, fiscais ou regulamentares.",

  // Section: Children
  privacyChildrenTitle: "12) Privacidade de crianças",
  privacyChildrenText:
    "Os nossos serviços não são destinados a menores de 16 anos. Não recolhemos conscientemente dados pessoais de crianças. Se acreditar que uma criança nos forneceu dados, contacte-nos para os remover.",

  // Section: Changes
  privacyChangesTitle: "13) Alterações a esta política",
  privacyChangesText:
    'Podemos atualizar esta Política de Privacidade periodicamente. Publicaremos a versão atualizada nesta página e ajustaremos a data de "Última atualização" acima. Alterações significativas podem ser notificadas por email ou através de aviso na aplicação.',
  privacyChangesDataProtectionTitle: "Autoridade de Proteção de Dados",
  privacyChangesDataProtectionText:
    "Se estiver no EEE, pode contactar a sua autoridade local. Em Portugal: Comissão Nacional de Proteção de Dados (CNPD).",
  // Data you provide (4 items)
  privacyDataYouProvide1:
    "Detalhes da conta (nome, email, telefone, palavra-passe).",
  privacyDataYouProvide2:
    "Dados de perfil e verificação (identificação, licença TVDE/condutor, documentos do veículo, informações de comerciante/empresa).",
  privacyDataYouProvide3:
    "Moradas, instruções de entrega, mensagens de suporte, avaliações.",
  privacyDataYouProvide4:
    "Detalhes de pagamento (tokenizados pelos nossos processadores de pagamento; não armazenamos números de cartão completos).",

  // Data auto (4 items)
  privacyDataAuto1:
    "Dados de dispositivo e registo (IP, navegador, versão do SO, versão da app, timestamps, registos de falhas).",
  privacyDataAuto2:
    "Dados de utilização (páginas visualizadas, funcionalidades utilizadas, URLs de referência, atribuição de campanhas).",
  privacyDataAuto3:
    "Localização aproximada ou precisa quando permite serviços de localização (para viagens/entregas).",
  privacyDataAuto4: "Cookies, pixels e tecnologias semelhantes (ver Cookies).",

  // How we use (6 items)
  privacyHowUse1:
    "Fornecer e operar os Serviços (criação de conta, encomendas, viagens, entregas, pagamentos).",
  privacyHowUse2:
    "Verificar identidade, elegibilidade e conformidade (ex., integração de motoristas/comerciantes).",
  privacyHowUse3:
    "Processar pagamentos, prevenir fraudes e garantir a segurança da plataforma.",
  privacyHowUse4:
    "Comunicar consigo (mensagens de serviço, suporte, atualizações de políticas, marketing com consentimento quando necessário).",
  privacyHowUse5:
    "Melhorar e personalizar os Serviços, análises e monitorização de desempenho.",
  privacyHowUse6: "Cumprir obrigações legais e aplicar os nossos Termos.",

  // Legal bases (4 items)
  privacyLegalBases1:
    "Contrato: Para fornecer os Serviços que solicita (ex., viagens, entregas, conta e pagamentos).",
  privacyLegalBases2:
    "Interesses legítimos: Segurança da plataforma, prevenção de fraudes, análises, melhoria do produto, marketing direto limitado.",
  privacyLegalBases3:
    "Consentimento: Onde necessário para marketing, cookies/análises ou partilha de localização precisa.",
  privacyLegalBases4:
    "Obrigação legal: Requisitos fiscais, contabilísticos, regulatórios e de segurança.",

  // Sharing (4 items)
  privacySharing1:
    "Fornecedores de serviços (subcontratantes): Alojamento na nuvem, análises, ferramentas de suporte ao cliente, verificação de identidade e processadores de pagamento — vinculados por contratos para proteger os seus dados.",
  privacySharing2:
    "Partes da transação: Motoristas, estafetas, comerciantes, administradores de frota ou empresa para cumprir a sua encomenda/viagem.",
  privacySharing3:
    "Legal e segurança: Autoridades policiais, reguladores, ou para proteger direitos, segurança e propriedade.",
  privacySharing4:
    "Eventos corporativos: Em fusões, aquisições ou reorganização, com aviso razoável.",

  // Your rights (4 items)
  privacyRights1: "Aceder, corrigir ou eliminar os seus dados pessoais.",
  privacyRights2:
    "Opor-se ou restringir determinados processamentos e retirar o consentimento quando nos baseamos no consentimento.",
  privacyRights3: "Receber uma cópia portátil dos seus dados.",
  privacyRights4:
    "Apresentar uma reclamação à sua autoridade local de proteção de dados.",
  // Terms Page
  termsHeroTitle: "Termos e Condições",
  termsIntroTitle: "Termos e Condições do Cliente",
  termsIntroDescription:
    "Ao utilizar os produtos e serviços da DeliGo como cliente, concorda com os termos aplicáveis abaixo. Escolha uma categoria para ver os termos detalhados desse produto.",
  termsCategoriesHeading: "Categorias",
  termsCustomerSectionTitle: "Termos e Condições do Cliente",
  termsCustomerSectionDescription:
    "Leia atentamente estes termos. Eles regem a sua utilização dos serviços da DeliGo como cliente.",
  termsContactSupportHelper:
    "Tem perguntas? Contacte a nossa equipa de apoio a qualquer momento.",
  termsContactSupportButton: "Contactar Suporte",

  // Category names
  categoryRides: "Viagens",
  categoryMicromobility: "Micromobilidade",
  categoryDeliGoDrive: "DeliGo Drive",
  categoryDelivery: "Entregas",
  categoryInsurance: "Seguro",
  categoryDeliGoBusiness: "DeliGo Empresas",
  categoryVendors: "Fornecedores",
  categoryOther: "Outros",

  // Páginas de detalhe das categorias de termos
  termsBackToCategories: "Voltar aos Termos",
  termsCategorySupplementNote:
    "Estes termos complementam os Termos e Condições gerais para Clientes da DeliGo, que também se aplicam a este serviço.",
  termsViewGeneralTerms: "Ver os Termos gerais para Clientes",
  termsCatRidesBody:
    "Estes termos regem a sua utilização do DeliGo Rides. Abrangem a reserva de viagens, estimativas e preço final, conduta do motorista e do passageiro, cancelamentos e as expetativas de segurança que se aplicam em cada viagem.",
  termsCatMicromobilityBody:
    "Estes termos regem os serviços DeliGo Micromobility, como trotinetes e bicicletas elétricas. Abrangem o desbloqueio e o fim de uma viagem, regras de estacionamento, cuidados com a bateria e o veículo, regras de trânsito locais e a sua responsabilidade por uma condução segura.",
  termsCatDriveBody:
    "Estes termos aplicam-se aos motoristas que utilizam o DeliGo Drive. Abrangem o registo e a elegibilidade, a aceitação de viagens, os ganhos e pagamentos, os padrões de avaliação e a conduta esperada ao concluir viagens ou entregas.",
  termsCatDeliveryBody:
    "Estes termos regem as entregas de comida e encomendas da DeliGo. Abrangem a realização de pedidos, estimativas de tempo de entrega, manuseamento e entrega, artigos em falta ou incorretos e o processo de reembolso quando algo corre mal.",
  termsCatInsuranceBody:
    "Estes termos descrevem a cobertura de Seguro que pode aplicar-se a viagens e entregas elegíveis. Explicam o que está e o que não está coberto, como comunicar um incidente e os passos necessários para apresentar uma reclamação.",
  termsCatBusinessBody:
    "Estes termos aplicam-se às contas DeliGo Business. Abrangem a gestão de equipas e despesas, a faturação centralizada, as políticas de utilização pelos colaboradores e os controlos administrativos disponíveis para a sua organização.",
  termsCatVendorsBody:
    "Estes termos regem os Fornecedores e lojas parceiras na DeliGo. Abrangem a exatidão do menu e dos preços, os padrões de preparação de pedidos, a segurança alimentar e o embalamento, as comissões e os calendários de pagamento.",
  termsCatOtherBody:
    "Estes termos abrangem produtos e serviços adicionais da DeliGo não listados nas outras categorias. Para tudo o que não esteja aqui previsto, aplicam-se os nossos Termos e Condições gerais para Clientes.",

  // Term cards
  termAccountRegistrationTitle: "Registo de Conta",
  termAccountRegistrationText:
    "Para utilizar os serviços DeliGo, deve criar uma conta precisa. É responsável por manter a confidencialidade das suas credenciais de acesso. A DeliGo reserva-se o direito de suspender contas com informações falsas.",
  termPaymentsFeesTitle: "Pagamentos e Taxas",
  termPaymentsFeesText:
    "Todos os pagamentos são processados de forma segura. Ao utilizar a DeliGo, concorda em pagar todas as taxas associadas às suas encomendas, viagens ou entregas. A DeliGo pode cobrar uma taxa de serviço, que será claramente apresentada antes do checkout.",
  termCancellationsRefundsTitle: "Cancelamentos e Reembolsos",
  termCancellationsRefundsText:
    "As políticas de cancelamento variam consoante o serviço (viagens, comida, etc.). Os reembolsos são emitidos a critério da DeliGo com base nas circunstâncias específicas. Reveja a política de cancelamento antes de confirmar uma encomenda.",
  termDeliveryStandardsTitle: "Padrões de Entrega e Serviço",
  termDeliveryStandardsText:
    "A DeliGo esforça-se por fornecer serviços atempados e precisos. No entanto, não somos responsáveis por atrasos causados por condições meteorológicas, trânsito ou outros eventos de força maior. Os tempos de entrega estimados não são garantidos.",
  termProhibitedConductTitle: "Conduta Proibida",
  termProhibitedConductText:
    "Concorda em não utilizar indevidamente os serviços DeliGo, incluindo fraude, assédio ou violação de quaisquer leis. A DeliGo pode terminar a sua conta por tal comportamento sem aviso prévio.",
  termPrivacyTitle: "Privacidade e Proteção de Dados",
  termPrivacyText:
    "Os seus dados pessoais são tratados de acordo com a nossa Política de Privacidade e leis aplicáveis (RGPD). A DeliGo nunca venderá os seus dados a terceiros sem o seu consentimento explícito.",
  termDisputeResolutionTitle: "Resolução de Litígios",
  termDisputeResolutionText:
    "Quaisquer litígios serão primeiramente tentados ser resolvidos amigavelmente através do suporte DeliGo. Se não forem resolvidos, os litígios estarão sujeitos às leis de Portugal e à jurisdição exclusiva dos seus tribunais.",
  termAmendmentsTitle: "Alterações",
  termAmendmentsText:
    "A DeliGo pode atualizar estes Termos periodicamente. A utilização continuada da plataforma após alterações constitui aceitação. Será notificado de alterações materiais por email ou notificação na aplicação.",
  filter: "Filtro",
  clearAll: "Limpar tudo",
  clearSearch: "Limpar pesquisa",

  // Pesquisa na página de pedidos (procura em Em Curso e Histórico ao mesmo tempo).
  searchOrdersLabel: "Pesquisar os seus pedidos",
  // "ID", not "nº": the dictionary already localizes it that way everywhere
  // else (`ID de utilizador`, `ID de finalização`, `ID Fiscal`).
  searchOrdersPlaceholder: "Pesquisar por ID do pedido, item ou parceiro",
  noMatchingOrders: "Nenhum pedido correspondente aqui.",
  // Compostas com um número no JSX — "3 no Histórico" — porque t() não
  // interpola. São fragmentos por essa razão, não frases completas.
  inHistory: "no Histórico",
  inOngoing: "em Curso",
  noResultsFound: "Nenhum resultado encontrado.",

  faqTitle: "Perguntas Frequentes",
  faqSubtitle: "Tudo o que precisa de saber sobre a DeliGo",
  faqSearchPlaceholder: "Pesquisar perguntas...",
  faqQuestions: "perguntas",

  // Category titles
  generalQuestions: "Sobre a DeliGo",
  customerFaqs: "FAQs do Cliente",
  merchantFaqs: "FAQs do Comerciante",
  driverFaqs: "FAQs do Estafeta",
  paymentSecurityFaqs: "Pagamentos e Segurança",
  liabilityFaqs: "Responsabilidade",

  // General (4)
  general_q1: "O que é a DeliGo?",
  general_a1:
    "A DeliGo é um marketplace tecnológico e uma plataforma intermediária que liga clientes, comerciantes, prestadores de serviços e estafetas independentes através de um ecossistema digital. A plataforma permite aos utilizadores descobrir, encomendar, comprar e receber produtos e serviços de terceiros independentes.",
  general_q2: "A DeliGo vende produtos?",
  general_a2:
    "Não. A DeliGo não possui, fabrica, prepara, armazena ou vende quaisquer produtos. Todos os produtos disponíveis através da plataforma são oferecidos e vendidos por comerciantes independentes.",
  general_q3: "A DeliGo presta serviços de entrega?",
  general_a3:
    "Não. A DeliGo não presta serviços de transporte, correio ou entrega. As entregas são efetuadas por estafetas independentes que utilizam a plataforma.",
  general_q4: "Qual é o papel da DeliGo?",
  general_a4:
    "A DeliGo atua exclusivamente como fornecedora de tecnologia e intermediária digital. A plataforma facilita a comunicação, a gestão de encomendas, o processamento de pagamentos e o apoio às transações entre clientes, comerciantes, prestadores de serviços e estafetas independentes.",

  // Customer (7)
  customer_q1: "Como posso criar uma conta na DeliGo?",
  customer_a1:
    "Pode registar-se através da aplicação móvel DeliGo ou do website, utilizando o seu endereço de e-mail ou número de telemóvel.",
  customer_q2: "Como posso fazer uma encomenda?",
  customer_a2:
    "Explore os comerciantes disponíveis na plataforma, selecione os produtos ou serviços, adicione-os ao seu carrinho e conclua o processo de finalização de compra (checkout).",
  customer_q3: "A quem estou a comprar?",
  customer_a3:
    "Está a comprar diretamente ao comerciante ou prestador de serviços listado na plataforma. A DeliGo não é a vendedora de quaisquer produtos ou serviços.",
  customer_q4: "Como posso acompanhar a minha encomenda?",
  customer_a4:
    "Os clientes podem monitorizar o estado da encomenda e o progresso da entrega através da plataforma DeliGo, sempre que a informação de rastreio estiver disponível.",
  customer_q5: "Quais são os métodos de pagamento aceites?",
  customer_a5:
    "Os métodos de pagamento disponíveis podem incluir cartões de crédito, cartões de débito, carteiras digitais, transferências bancárias e opções em dinheiro, quando suportadas pelos comerciantes.",
  customer_q6: "Posso cancelar uma encomenda?",
  customer_a6:
    "A disponibilidade de cancelamento depende das políticas do comerciante e do estado da encomenda no momento do pedido.",
  customer_q7:
    "Quem devo contactar em caso de problemas com a qualidade do produto?",
  customer_a7:
    "A qualidade, disponibilidade, preparação, embalagem e quaisquer preocupações relacionadas com o produto são da inteira responsabilidade do comerciante que fornece o produto.",

  // Merchant (5)
  merchant_q1: "Quem se pode juntar à DeliGo?",
  merchant_a1:
    "Restaurantes, mercearias, supermercados, farmácias, padarias, lojas de retalho, floristas e outros negócios elegíveis podem candidatar-se para aderir à plataforma.",
  merchant_q2: "Como me torno um comerciante parceiro?",
  merchant_a2:
    "As empresas podem registar-se através do Portal do Comerciante DeliGo e submeter a documentação comercial exigida para verificação.",
  merchant_q3: "Que benefícios recebem os comerciantes?",
  merchant_a3:
    "Os comerciantes ganham acesso a clientes, gestão digital de encomendas, ferramentas de relatórios, oportunidades promocionais e visibilidade no marketplace.",
  merchant_q4: "Quem define os preços dos produtos?",
  merchant_a4:
    "Os comerciantes são responsáveis por determinar os seus próprios preços, promoções, disponibilidade de produtos e políticas comerciais.",
  merchant_q5: "Como são liquidados os pagamentos?",
  merchant_a5:
    "Os pagamentos são processados através da plataforma e liquidados de acordo com o contrato de comerciante aplicável.",

  // Courier (5)
  driver_q1: "Quem são os estafetas da DeliGo?",
  driver_a1:
    "Os estafetas são indivíduos ou empresas independentes que utilizam a plataforma DeliGo para se ligarem a oportunidades de entrega.",
  driver_q2: "Os estafetas são empregados da DeliGo?",
  driver_a2:
    "Não. Os estafetas operam de forma independente e não são funcionários, agentes ou representantes da DeliGo.",
  driver_q3: "Como posso tornar-me um estafeta parceiro?",
  driver_a3:
    "Os candidatos podem registar-se através do Portal do Estafeta DeliGo e submeter os documentos necessários para verificação.",
  driver_q4: "Quais são os documentos necessários?",
  driver_a4:
    "Os requisitos podem incluir documentos de identificação, carta de condução, documentos do veículo, seguro e quaisquer licenças ou autorizações exigidas pela legislação local.",
  driver_q5: "Posso escolher o meu próprio horário de trabalho?",
  driver_a5:
    "Sim. Os estafetas independentes têm total flexibilidade quanto ao momento e à frequência com que utilizam a plataforma.",

  // Payments & Security (3)
  security_q1: "As minhas informações de pagamento estão seguras?",
  security_a1:
    "A DeliGo utiliza medidas de segurança padrão da indústria e tecnologias de pagamento seguras para ajudar a proteger as informações de pagamento.",
  security_q2: "A DeliGo armazena dados de cartões de crédito?",
  security_a2:
    "As informações de pagamento são processadas através de prestadores de serviços de pagamento autorizados e geridas em conformidade com as normas de segurança e regulamentos de privacidade aplicáveis.",
  security_q3: "Como é que a DeliGo protege os dados pessoais?",
  security_a3:
    "A DeliGo processa os dados pessoais de acordo com a sua Política de Privacidade e as leis de proteção de dados aplicáveis, incluindo o RGPD, quando aplicável.",

  // Liability (3)
  liability_q1: "Quem é responsável pelos produtos vendidos na DeliGo?",
  liability_a1:
    "O comerciante que fornece o produto é o responsável pela qualidade, segurança, legalidade, preço, disponibilidade e conformidade do produto com os regulamentos aplicáveis.",
  liability_q2: "Quem é responsável pelas entregas?",
  liability_a2:
    "Os estafetas independentes são inteiramente responsáveis pelos serviços de entrega e transporte que prestam através da plataforma.",
  liability_q3: "A DeliGo é responsável por litígios entre utilizadores?",
  liability_a3:
    "A DeliGo pode ajudar na resolução de litígios sempre que apropriado, mas não faz parte das transações entre clientes, comerciantes, prestadores de serviços ou estafetas.",
  // Hero
  aboutTitle: "Sobre a DeliGo",
  aboutSubtitle: "Marketplace Digital Neutro & Ecossistema Super App",

  // Technology Marketplace Model
  techMarketplaceTitle: "1. Modelo de Marketplace Tecnológico",
  techMarketplaceText:
    "A DeliGo opera exclusivamente como um marketplace digital neutro, concebido para conectar de forma dinâmica clientes, comerciantes e estafetas independentes através de um ecossistema unificado de alto desempenho. Este modelo moderno estabelece uma estrutura aberta onde cada participante mantém total autonomia operacional, beneficiando em simultâneo da infraestrutura de rede partilhada.",

  regulatoryClarificationTitle:
    "Esclarecimento Regulamentar e Operacional Importante",
  regulatoryClarificationText:
    "A DeliGo não é um vendedor, retalhista, fornecedor de logística ou empresa de entregas. A plataforma não vende produtos próprios, não armazena inventário nem fornece serviços de transporte de forma direta. Em vez disso, atua estritamente como um intermediário digital que facilita transações comerciais seguras e eficientes, ligando de forma direta as partes independentes do mercado.",

  // Multi-Service Super App
  superAppTitle: "2. Ecossistema de Super App Multi-Serviço",
  superAppIntro:
    "A plataforma DeliGo foi desenvolvida de raiz para escalar além da logística tradicional, evoluindo para uma plataforma centralizada de serviços do quotidiano no mercado europeu:",
  superAppServices: [
    "Entrega de Refeições (Food Delivery): Interfaces de menu interativas e redes dinâmicas de restauração local.",
    "Entrega de Mercearias e Supermercado: Gestão de grandes volumes de produtos, janelas de sincronização de stock em tempo real e comércio de proximidade.",
    "Entrega de Farmácia: Processos operacionais seguros e adaptados para o fornecimento de produtos de saúde e bem-estar essenciais.",
    "Serviços de Estafeta e Encomendas: Motores de solicitação rápidos para envios diretos ponto a ponto.",
    "Logística de Última Milha e Gestão de Frotas: Infraestruturas de rotas escaláveis e customizadas para parceiros empresariais.",
    "Serviços de Transporte de Passageiros (Ride-Hailing): Tecnologia de mobilidade urbana sob procura para simplificar as deslocações diárias.",
  ],
  superAppFooter: "Uma única aplicação. Múltiplas soluções para o dia a dia.",

  // Merchant Empowerment
  merchantTitle: "3. Capacitação de Comerciantes",
  merchantBullets: [
    "Criação intuitiva e personalização de montras digitais.",
    "Sistemas robustos de gestão de encomendas e painéis operacionais.",
    "Análise de dados de negócio e relatórios de desempenho detalhados.",
    "Ferramentas de marketing na aplicação e mecânicas de promoção.",
    "Módulos de interação e fidelização direta de clientes.",
  ],

  // Independent Courier Framework
  courierTitle: "4. Capacitação de Estafetas Independentes",
  courierBullets: [
    "Controlo absoluto de horários e gestão autónoma do estado de atividade.",
    "Definição personalizada de zonas de entrega e corredores geográficos preferenciais.",
    "Modelos de ganhos flexíveis alinhados com as necessidades individuais.",
  ],

  // Advanced Technology Infrastructure
  advancedTechTitle: "5. Infraestrutura Tecnológica Avançada",

  aiSmartMatching: "Correspondência Inteligente Baseada em IA (Smart Matching)",
  aiSmartMatchingText:
    "Através de modelos preditivos de inteligência artificial, a DeliGo mapeia a procura dos clientes em tempo real, cruzando-a com a capacidade dos comerciantes e a localização exata dos estafetas independentes disponíveis. Esta otimização automática reduz os tempos de espera, otimiza as rotas e maximiza a fluidez operacional do ecossistema.",

  realTimeTransparency: "Arquitetura de Transparência em Tempo Real",
  realTimeTransparencyText:
    "A confiança mútua é assegurada na plataforma através da monitorização contínua de todas as variáveis do pedido. Todos os intervenientes têm acesso a notificações instantâneas, mapas em tempo real com a deslocação dos estafetas e registos digitais de transações totalmente seguros e auditáveis.",

  dataIntelligence: "Inteligência de Mercado de Dados",
  dataIntelligenceText:
    "Ao converter os dados operacionais da plataforma em relatórios estratégicos e anonimizados, a DeliGo apoia os comerciantes parceiros na identificação de tendências de consumo, gestão de stock e otimização da rentabilidade a longo prazo.",

  // Scalability, Sustainability & Security
  scalabilityTitle: "6. Escalabilidade, Sustentabilidade e Segurança",

  expansionStrategy: "Modelo de Expansão Europeia",
  expansionStrategyText:
    "Desenvolvida com base numa arquitetura de nuvem escalável, a DeliGo está preparada para uma rápida implementação em diversas áreas metropolitanas além-fronteiras, adaptando-se com facilidade às legislações locais e mantendo um padrão de excelência contínuo.",

  sustainableInfra: "Infraestrutura Digital Sustentável",
  sustainableInfraText:
    "A responsabilidade ecológica está integrada nos algoritmos de rota da plataforma. Ao implementar sistemas inteligentes de agrupamento de pedidos, a DeliGo minimiza a pegada de carbono, reduz deslocações desnecessárias e prioriza meios de transporte sustentáveis e a adoção de mobilidade elétrica.",

  secureProtocols: "Protocolos de Segurança Digital",
  secureProtocolsText:
    "A proteção total do utilizador é garantida em cada ponto de contacto através de gateways de pagamento encriptadas, sistemas rigorosos de verificação de identidade, controlos estritos de privacidade de dados e algoritmos de prevenção contra a fraude.",

  // Corporate Contacts
  contactsTitle: "Contactos Corporativos e Comunicação",
  website: "Website Oficial: www.deligo.pt",
  supportEmail: "E-mail de Suporte: contact@deligo.pt",
  headquarters:
    "Endereço da Sede: Rua Joaquim Agostinho 16C, 1750-126 Lisboa, Portugal",
  whatsapp: "WhatsApp Corporativo: +351 932 164 451",
  telephone: "Telefone Fixo: +351 217 570 184",

  superAppService1:
    "Entrega de Refeições (Food Delivery): Interfaces de menu interativas e redes dinâmicas de restauração local.",
  superAppService2:
    "Entrega de Mercearias e Supermercado: Gestão de grandes volumes de produtos, janelas de sincronização de stock em tempo real e comércio de proximidade.",
  superAppService3:
    "Entrega de Farmácia: Processos operacionais seguros e adaptados para o fornecimento de produtos de saúde e bem-estar essenciais.",
  superAppService4:
    "Serviços de Estafeta e Encomendas: Motores de solicitação rápidos para envios diretos ponto a ponto.",
  superAppService5:
    "Logística de Última Milha e Gestão de Frotas: Infraestruturas de rotas escaláveis e customizadas para parceiros empresariais.",
  superAppService6:
    "Serviços de Transporte de Passageiros (Ride-Hailing): Tecnologia de mobilidade urbana sob procura para simplificar as deslocações diárias.",

  merchantBullet1: "Criação intuitiva e personalização de montras digitais.",
  merchantBullet2:
    "Sistemas robustos de gestão de encomendas e painéis operacionais.",
  merchantBullet3:
    "Análise de dados de negócio e relatórios de desempenho detalhados.",
  merchantBullet4:
    "Ferramentas de marketing na aplicação e mecânicas de promoção.",
  merchantBullet5: "Módulos de interação e fidelização direta de clientes.",

  courierBullet1:
    "Controlo absoluto de horários e gestão autónoma do estado de atividade.",
  courierBullet2:
    "Definição personalizada de zonas de entrega e corredores geográficos preferenciais.",
  courierBullet3:
    "Modelos de ganhos flexíveis alinhados com as necessidades individuais.",

  // --- Phase 1: static UI copy (Issue_solve_plan.md) ---
  featured: "EM DESTAQUE",
  deleteLabel: "Eliminar",
  deleteAddress: "Eliminar Morada",
  deleteAddressConfirm:
    "Tem a certeza de que pretende eliminar esta morada? Esta ação não pode ser anulada.",
  goBack: "Voltar",
  referenceLabel: "Referência",
  weekendSpecial: "Especial de Fim de Semana",
  weekendSpecialOffer: "10 € de desconto em pedidos acima de 50 €",
  unlockExclusiveFeatures: "Desbloqueie Funcionalidades Exclusivas",
  unlockExclusiveFeaturesDesc:
    "Utilize a aplicação regularmente e faça mais encomendas para desbloquear e aproveitar estas funcionalidades exclusivas.",

  // As quatro vantagens DeliGo Pro. Estavam fixas no componente em inglês, e é
  // por isso que um cliente português as lia em inglês.
  proFreeDelivery: "Entrega Grátis",
  proFreeDeliveryDesc: "Aproveite a entrega gratuita em todos os pedidos",
  proExclusiveVouchers: "Cupões Exclusivos",
  proExclusiveVouchersDesc:
    "Aceda a códigos de desconto exclusivos para membros",
  proPrioritySupport: "Suporte Prioritário",
  proPrioritySupportDesc: "Evite a espera com suporte dedicado",
  proBonusRewardPoints: "Pontos de Recompensa Bónus",
  proBonusRewardPointsDesc: "Ganhe o dobro dos pontos em cada compra",
  // Fecha um painel que apenas informa — não há nada para cancelar.
  ok: "Ok",
  selectedLocation: "Localização Selecionada",
  onThisPage: "Nesta página",
  priceDetailsOfCart: "Detalhes de preço do seu carrinho",
  grandTotal: "Total Geral",
  subtotalExclServiceFee: "Subtotal (excl. Taxa de Serviço)",
  notSignedIn: "Sessão não iniciada.",
  notSignedInExplore:
    "Pode explorar o mapa e escolher uma localização, mas precisa de",
  notSignedInSaveSuffix: "para guardar a sua morada.",
  logInLink: "iniciar sessão",

  // --- Phase 3: toasts, errors, empty/loading & route messages ---
  locationNotDetected: "Localização ainda não detetada. Aguarde ou utilize o GPS.",
  streetRequired: "A rua é obrigatória.",
  houseApartmentFloorRequired: "A casa / apartamento / andar é obrigatório.",
  cityRequired: "A cidade é obrigatória.",
  locationSavedLocally: "Localização guardada localmente!",
  failedToSaveLocation: "Falha ao guardar a localização.",
  pleaseLogInToSaveAddress: "Inicie sessão para guardar a sua morada.",
  userNotLoaded: "Utilizador não carregado. Atualize a página.",
  enterNewEmailToUpdate: "Introduza um novo endereço de email para atualizar",
  otpSentToNewEmail: "Código OTP enviado para o seu novo email",
  pleaseEnterOtp: "Introduza o código OTP",
  emailUpdatedSuccessfully: "Email atualizado com sucesso",
  enterNewMobileToUpdate: "Introduza um novo número de telemóvel para atualizar",
  otpSentToNewMobile: "Código OTP enviado para o seu novo número de telemóvel",
  mobileUpdatedSuccessfully: "Número de telemóvel atualizado com sucesso",
  userIdNotFound: "ID de utilizador não encontrado",
  profileUpdatedSuccessfully: "Perfil atualizado com sucesso!",
  referralCodeCopied: "Código de referência copiado para a área de transferência",
  failedToCopyReferralCode: "Falha ao copiar o código de referência",
  referralInfoCopied:
    "Informação de referência copiada para a área de transferência",
  failedToShareReferralCode: "Falha ao partilhar o código de referência",
  // Menu "Partilhar Código" das referências (17 out 2026). A mensagem é
  // composta no JSX: "<intro> MR.X7FXX — <outro>: https://…/login?ref=MR.X7FXX".
  shareViaWhatsApp: "WhatsApp",
  shareViaEmail: "Email",
  copyShareMessage: "Copiar mensagem",
  shareMoreOptions: "Mais opções…",
  referralShareSubject: "Junte-se a mim na DeliGo",
  referralShareIntro: "Junte-se à DeliGo com o meu código de referência",
  referralShareOutro: "introduza-o ao registar-se",
  // Mostrado em vez do código até o perfil estar completo — nome e apelido,
  // email verificado e telefone verificado — uma linha por item em falta.
  referralCompleteProfileTitle: "Complete o seu perfil para obter o seu código de referência:",
  referralMissingFirstName: "Adicione o seu nome",
  referralMissingLastName: "Adicione o seu apelido",
  referralMissingEmail: "Adicione o seu email",
  referralVerifyEmail: "Verifique o seu email",
  referralMissingPhone: "Adicione o seu número de telefone",
  referralVerifyPhone: "Verifique o seu número de telefone",
  referralCodeComingSoon: "O seu código de referência está a ser criado. Volte mais tarde.",
  completeProfile: "Completar perfil",
  pleaseLogInToAddToCart: "Inicie sessão para adicionar itens ao seu carrinho.",
  updateCart: "Atualizar carrinho",
  cartItemUpdated: "Carrinho atualizado!",
  cartQuantityChanged: "A quantidade deste item no seu carrinho mudou. Confirme o número e tente novamente.",
  itemAddedToCart: "Item adicionado ao carrinho com sucesso!",
  failedToAddToCart: "Não foi possível ler o seu carrinho. Tente novamente.",
  vendorInfoMissing: "Informação do vendedor em falta",
  provideAtLeastOneRating: "Forneça pelo menos uma avaliação.",
  currentLocationLoadedOnMap: "Localização atual carregada no mapa.",
  addressNotFound: "Morada não encontrada",
  failedToLoadSearchResults: "Falha ao carregar os resultados da pesquisa.",
  searchPromptTitle: "Pesquisar na Deligo",
  searchPromptHint:
    "Escreva o nome de um restaurante, loja ou prato para ver resultados.",
  sortRelevance: "Relevância",
  // Search: the vendors row above the dish results (Sep 2026).
  placesSectionTitle: "Lojas e restaurantes",
  dishesSectionTitle: "Pratos",
  searchResultsFor: "Resultados da pesquisa para",
  searchingFor: "A pesquisar por",
  resultLabel: "resultado",
  resultsLabel: "resultados",
  loadMore: "Carregar mais",
  noResultsHint: "Tente outra palavra ou verifique a ortografia.",
  sortLabel: "Ordenar",
  sortPriceLowToHigh: "Preço: do menor para o maior",
  sortPriceHighToLow: "Preço: do maior para o menor",
  sortRatingHighToLow: "Avaliação: da maior para a menor",
  allCuisines: "Todas",
  priceLabel: "Preço",
  priceMin: "Mín.",
  priceMax: "Máx.",
  nearMe: "Perto de mim",
  anyDistance: "Qualquer distância",
  nearMeUnavailable:
    "Defina uma morada de entrega ou permita o acesso à localização para filtrar por distância.",
  inStockOnly: "Apenas disponíveis",
  halalCertifiedRestaurants: "Restaurantes com certificação halal",
  clearFilters: "Limpar filtros",
  useMyLocation: "Usar a minha localização",
  locationDenied: "O acesso à localização foi negado.",
  failedToOpenItem: "Não foi possível abrir este item. Tente novamente.",
  prefixMatchHint:
    "A pesquisa corresponde ao início de uma palavra — “izza” não encontra “Pizza”.",
  noCheckoutIdProvided: "Nenhum ID de finalização fornecido",
  failedToLoadProfile: "Falha ao carregar o perfil",
  profileNotFound: "Perfil não encontrado",
  unnamedUser: "Utilizador sem nome",
  somethingWentWrong: "Algo correu mal",
  errorPageDesc:
    "Ocorreu um erro inesperado ao carregar esta página. Pode tentar novamente ou voltar à página inicial.",
  tryAgain: "Tentar novamente",
  criticalError: "Ocorreu um erro crítico. Tente novamente.",
  pageNotFound: "Página Não Encontrada",
  notFoundDesc:
    "Oops! Parece que chegou a um beco sem saída. A página que procura parece ter sido movida ou já não existe.",
  backToHomeCap: "Voltar ao Início",
  loading: "A carregar...",
  loadingSearch: "A carregar pesquisa...",
  markAllAsRead: "Marcar tudo como lido",
  deliveryAddresses: "Moradas de Entrega",
  activeAddressUpdated: "Morada ativa atualizada com sucesso",
  failedToUpdateActiveAddress: "Falha ao atualizar a morada ativa",
  addressDeleted: "Morada eliminada com sucesso",
  failedToDeleteAddress: "Falha ao eliminar a morada",

  // --- Parity fill: keys that previously existed only in en.ts ---
  searchFaqs: "Pesquisar FAQs...",
  driverPartnerFaqs: "FAQs de Motoristas e Parceiros de Entrega",
  rideFleetManagement: "Gestão de Viagens e Frota",
  securityPrivacyInnovation: "Segurança, Privacidade e Inovação",
  questionsLabel: "Perguntas",
  deligoTagline: "DeliGo – A Entregar Conveniência, a Capacitar Comunidades.",

  // --- Fatura PDF (src/lib/invoice.ts) ---
  // O título no canto superior direito do documento. "Recibo", não "Fatura":
  // comprova um pagamento já efetuado, não o pedido de pagamento.
  invoiceTitle: "Recibo",
  invoiceTagline: "Entrega de comida rápida e fiável",
  invoiceOrderId: "N.º da Encomenda",
  invoiceDate: "Data",
  invoiceShippedTo: "Morada de entrega",
  invoicePayment: "Pagamento",
  invoiceNo: "N.º",
  invoiceItem: "Artigo",
  invoiceQty: "Qtd.",
  invoicePrice: "Preço",
  invoiceTotal: "Total",
  invoiceTotalPrice: "Preço Total",
  invoiceDiscount: "Desconto",
  invoiceSubtotal: "Subtotal (IVA incl.)",
  invoiceOfferDiscount: "Desconto promocional",
  invoiceServiceFee: "Taxa de Serviço (IVA incl.)",
  invoiceDeliveryFee: "Taxa de entrega (IVA incl.)",
  invoicePay: "A Pagar",
  invoiceAddress: "Morada",
  invoicePhone: "Telefone",
  invoiceEmail: "Email",
  invoiceWebsite: "Website",
  invoicePageOf: "Página {page} de {total}",
  invoiceFilePrefix: "fatura",

  // ---------------------------------------------------------------------------
  // Legal e Conformidade (/legal) — Termos estatutários + texto RGPD da
  // Pixel Miracle LDA. Fonte: GDR_complience.md na raiz do repositório.
  // ESTE é o texto autêntico — o inglês é uma tradução de cortesia.
  // ---------------------------------------------------------------------------
  // NOTA: `legal` já existe mais acima neste ficheiro — não voltar a adicioná-lo.
  // O prefixo `legal*` nas chaves abaixo é apenas um namespace interno; a
  // página e a rota chamam-se GDPR Compliance (RGPD em português).
  gdprCompliance: "Conformidade RGPD",
  gdprComplianceHeroTitle: "Conformidade RGPD",
  gdprComplianceHeroDescription:
    "Os Termos e Condições que regem a utilização da DeliGo, e a forma como recolhemos, utilizamos e protegemos os seus dados pessoais ao abrigo do RGPD.",
  legalEntityLabel: "Entidade",
  legalEntityValue: "Pixel Miracle LDA",
  legalJurisdictionLabel: "Jurisdição",
  legalJurisdictionValue: "Portugal (UE)",
  legalLastUpdatedLabel: "Última atualização",
  legalLastUpdatedValue: "Agosto de 2026",
  legalPart1Label: "Parte 1",
  legalPart1Title: "Termos e Condições de Serviço",
  legalPart2Label: "Parte 2",
  legalPart2Title: "Política de Privacidade e Proteção de Dados (RGPD)",

  legalNavCompany: "Empresa e Serviço",
  legalNavAccount: "Conta e Elegibilidade",
  legalNavOrders: "Encomendas e Pagamentos",
  legalNavInvoicing: "Faturação Certificada",
  legalNavCancellations: "Cancelamentos e Reembolsos",
  legalNavDisputes: "Litígios e Reclamações",
  legalNavController: "Responsável e DPO",
  legalNavDataCategories: "Dados Recolhidos",
  legalNavLegalBases: "Fundamentos Jurídicos",
  legalNavSharing: "Partilha com Terceiros",
  legalNavRights: "Os Seus Direitos",
  legalNavRetention: "Conservação e Segurança",
  legalNavContactDpo: "Contactar o nosso DPO",

  legalCompanyTitle: "1. Identificação da Empresa e Objeto do Serviço",
  legalCompanyIntro:
    "Os presentes Termos e Condições regem a utilização da plataforma digital DeliGo, operada legalmente pela Pixel Miracle LDA, sociedade por quotas com sede em Portugal.",
  legalCompanyRole:
    "A DeliGo atua como uma plataforma tecnológica de intermediação (marketplace), conectando:",
  legalCompanyParty1: "utilizadores (clientes finais);",
  legalCompanyParty2:
    "estabelecimentos parceiros (restaurantes, lojas e parceiros comerciais);",
  legalCompanyParty3: "estafetas autónomos ou empresas de logística,",
  legalCompanyPurpose:
    "para a encomenda e entrega de refeições, produtos alimentares e bens de consumo.",

  legalAccountTitle: "2. Registo de Conta e Elegibilidade",
  legalAccountEligibilityTitle: "Elegibilidade",
  legalAccountEligibilityText:
    "Para criar uma conta e efetuar compras na DeliGo, o utilizador deve ter pelo menos 18 anos de idade ou capacidade jurídica plena nos termos da lei portuguesa.",
  legalAccountAccuracyTitle: "Exatidão dos Dados",
  legalAccountAccuracyText:
    "O utilizador compromete-se a fornecer informações verdadeiras, exatas, atuais e completas durante o registo (nome, NIF, número de telefone, e-mail e morada de entrega).",
  legalAccountSecurityTitle: "Segurança da Conta",
  legalAccountSecurityText:
    "O utilizador é o único responsável por manter a confidencialidade das suas credenciais de acesso e por todas as atividades efetuadas na sua conta.",

  legalOrdersTitle: "3. Encomendas, Preços e Pagamentos",
  legalOrdersIntro:
    "A apresentação de produtos e preços na aplicação DeliGo constitui um convite à contratação. Ao submeter uma encomenda, o utilizador aceita expressamente os valores totais apresentados, discriminados da seguinte forma:",
  legalTableComponent: "Componente do Preço",
  legalTableVatRate: "Taxa de IVA Aplicável (Portugal Continental)",
  legalTableIssuer: "Entidade Emissora da Fatura",
  legalTableRow1Component: "Produtos / Refeições",
  legalTableRow1Vat: "13% (ou 6% / 23% consoante o tipo de bem)",
  legalTableRow1Issuer: "Parceiro Comercial / Restaurante",
  legalTableRow2Component: "Taxa de Entrega (Delivery Fee)",
  legalTableRow2Vat: "23% (Taxa Normal)",
  legalTableRow2Issuer: "DeliGo (Pixel Miracle LDA)",
  legalTableRow3Component: "Taxa de Serviço / Plataforma",
  legalTableRow3Vat: "23% (Taxa Normal)",
  legalTableRow3Issuer: "DeliGo (Pixel Miracle LDA)",
  legalPaymentMethodsTitle: "Métodos de Pagamento",
  legalPaymentMethodsText:
    "Os pagamentos são efetuados de forma eletrónica através de prestadores de serviços de pagamento autorizados pelo Banco de Portugal (MB WAY, Multibanco, Cartão de Crédito/Débito). O débito ocorre imediatamente após a confirmação da encomenda.",

  legalInvoicingTitle: "4. Faturação Fiscalmente Certificada (Conformidade AT)",
  legalInvoicingIntro:
    "Em conformidade com as normas da Autoridade Tributária e Aduaneira (AT) de Portugal, a DeliGo e os seus estabelecimentos parceiros emitem faturas eletrónicas certificadas de forma automatizada (Fatura / Fatura-Recibo) com:",
  legalInvoicingQr: "código bidimensional (QR Code);",
  legalInvoicingAtcud: "código único de documento (ATCUD).",
  legalInvoicingNif:
    "Caso pretenda a inclusão do seu NIF na fatura, deverá garanti-lo no perfil ou no momento de finalização do pedido.",

  legalCancelTitle: "5. Cancelamentos, Reembolsos e Direito de Livre Resolução",
  legalCancelPerishableTitle: "Produtos Perecíveis (Refeições)",
  legalCancelPerishableText:
    "Nos termos do Artigo 17.º do Decreto-Lei n.º 24/2014, de 14 de fevereiro, o direito de livre resolução (14 dias) não se aplica ao fornecimento de bens confecionados de acordo com especificações do consumidor ou rapidamente deterioráveis (refeições quentes e produtos alimentares).",
  legalCancelUserTitle: "Cancelamento pelo Utilizador",
  legalCancelUserText:
    "Pode cancelar a encomenda sem custos apenas antes de o restaurante aceitar ou iniciar a preparação do pedido. Após o início da preparação, o valor total poderá ser cobrado.",
  legalCancelDefectsTitle: "Faltas ou Defeitos",
  legalCancelDefectsText:
    "Caso o pedido apresente itens em falta, incorretos ou em más condições de higiene, deve reportar imediatamente através do suporte da aplicação, reservando-se a DeliGo ao direito de efetuar o reembolso correspondente após verificação.",

  legalDisputesTitle: "6. Resolução Alternativa de Litígios e Livro de Reclamações",
  legalDisputesIntro:
    "Em cumprimento da legislação portuguesa de proteção ao consumidor:",
  legalDisputesComplaintsBook:
    "A DeliGo disponibiliza o acesso direto ao Livro de Reclamações Eletrónico através da plataforma e na aplicação móvel.",
  legalDisputesAdr:
    "Em caso de litígio de consumo, pode recorrer a entidades de Resolução Alternativa de Litígios de Consumo (RAL), tais como o CNIACC ou o Centro de Arbitragem de Conflitos de Consumo de Lisboa.",

  legalControllerTitle: "1. Responsável pelo Tratamento de Dados e DPO",
  legalControllerText:
    "A entidade responsável pelo tratamento dos dados pessoais recolhidos através da aplicação DeliGo é a Pixel Miracle LDA.",
  legalControllerDpoText:
    "Para quaisquer questões relativas à proteção de dados ou para exercer os seus direitos legais sob o Regulamento Geral sobre a Proteção de Dados (RGPD — Regulamento (UE) 2016/679), pode contactar o nosso Encarregado de Proteção de Dados (DPO) através do e-mail:",

  legalDataTitle: "2. Categorias de Dados Recolhidos e Finalidades",
  legalDataIntro:
    "A DeliGo recolhe e trata as seguintes categorias de dados pessoais, estritamente necessárias para a prestação do serviço:",
  legalDataIdentityTitle: "Dados de Identificação e Contacto",
  legalDataIdentityText:
    "Nome, endereço de e-mail, número de telefone, NIF (para efeitos fiscais e de faturação) e fotografia de perfil (opcional).",
  legalDataLocationTitle: "Dados de Localização e Geolocalização",
  legalDataLocationText:
    "Localização GPS exata em tempo real durante a utilização da aplicação, para cálculo do tempo de entrega, seleção de restaurantes próximos e acompanhamento do estafeta.",
  legalDataFinancialTitle: "Dados Financeiros e de Transação",
  legalDataFinancialText:
    "Histórico de encomendas, detalhes da transação e tokens de pagamento encriptados.",
  legalDataFinancialNote:
    "Os dados de cartão nunca são armazenados nos nossos servidores — são processados por gateways de pagamento licenciadas.",
  legalDataTechnicalTitle: "Dados Técnicos e de Dispositivo",
  legalDataTechnicalText:
    "Endereço IP, modelo do dispositivo móvel, sistema operativo e identificadores de cookies e de análise.",

  legalBasesTitle: "3. Fundamentos Jurídicos para o Tratamento",
  legalBasesIntro:
    "O tratamento de dados pessoais pela DeliGo assenta nos seguintes fundamentos legais, nos termos do Artigo 6.º do RGPD:",
  legalBasesContractTitle: "Execução de Contrato",
  legalBasesContractText:
    "Necessário para processar encomendas, realizar entregas e prestar apoio ao cliente.",
  legalBasesObligationTitle: "Cumprimento de Obrigações Legais",
  legalBasesObligationText:
    "Emissão de faturas certificadas (AT) e cumprimento de normas fiscais e contabilísticas em Portugal.",
  legalBasesConsentTitle: "Consentimento do Utilizador",
  legalBasesConsentText:
    "Envio de comunicações de marketing direto e newsletters, e acesso continuado a dados de geolocalização em segundo plano. Pode ser revogado a qualquer momento nas definições da aplicação.",
  legalBasesInterestTitle: "Interesse Legítimo",
  legalBasesInterestText:
    "Melhoria da segurança da aplicação, prevenção contra fraudes e otimização de rotas e desempenho do algoritmo.",

  legalSharingTitle: "4. Partilha de Dados com Terceiros",
  legalSharingIntro:
    "Os seus dados pessoais apenas são partilhados com terceiros na medida estritamente necessária para a operacionalização dos serviços:",
  legalSharingCouriersTitle: "Estafetas e Empresas de Logística",
  legalSharingCouriersText:
    "Apenas o primeiro nome, morada de entrega e contacto telefónico temporário, para efeitos de conclusão da entrega.",
  legalSharingPartnersTitle: "Parceiros Comerciais (Restaurantes)",
  legalSharingPartnersText:
    "Detalhes do pedido e primeiro nome, para preparação da encomenda.",
  legalSharingAuthoritiesTitle: "Autoridades Públicas e Fiscais",
  legalSharingAuthoritiesText:
    "Autoridade Tributária e Aduaneira (AT) e órgãos policiais ou judiciais, sob obrigação legal estrita.",
  legalSharingProcessorsTitle: "Subcontratantes de IT e Pagamentos",
  legalSharingProcessorsText:
    "Fornecedores de alojamento em nuvem na UE, serviços de SMS e notificações, e gateways de pagamento reguladas pelo Banco de Portugal.",

  legalRightsTitle: "5. Direitos dos Titulares dos Dados (Conforme o RGPD)",
  legalRightsIntro:
    "Nos termos do Regulamento Geral de Proteção de Dados e sob supervisão da Comissão Nacional de Proteção de Dados (CNPD) de Portugal, dispõe dos seguintes direitos:",
  legalRightsAccessTitle: "Direito de Acesso",
  legalRightsAccessText:
    "Obter confirmação e cópia dos dados pessoais mantidos pela DeliGo.",
  legalRightsRectificationTitle: "Direito de Retificação",
  legalRightsRectificationText:
    "Corrigir dados inexatos ou desatualizados diretamente na aplicação ou via e-mail.",
  legalRightsErasureTitle: "Direito ao Apagamento («Direito a ser Esquecido»)",
  legalRightsErasureText:
    "Solicitar a eliminação definitiva da sua conta e dados associados, exceto os dados que a DeliGo seja legalmente obrigada a reter para efeitos fiscais.",
  legalRightsPortabilityTitle: "Direito à Portabilidade",
  legalRightsPortabilityText:
    "Receber os seus dados num formato estruturado, de uso corrente e leitura automática.",
  legalRightsObjectionTitle: "Direito de Oposição e Limitação",
  legalRightsObjectionText:
    "Opor-se ao tratamento para efeitos de marketing direto a qualquer momento.",
  legalRightsComplaintTitle: "Direito de Reclamação",
  legalRightsComplaintText:
    "Apresentar reclamação junto da autoridade de controlo nacional em Portugal: Comissão Nacional de Proteção de Dados (CNPD).",

  legalRetentionTitle: "6. Conservação e Segurança dos Dados",
  legalRetentionText:
    "Os dados pessoais são conservados durante o período estritamente necessário para cumprir as finalidades descritas, ou durante os prazos legais obrigatórios — por exemplo, 10 anos para documentos fiscais e faturas sob a lei portuguesa.",
  legalSecurityText:
    "Todos os dados transmitidos são encriptados através de protocolos de segurança avançados (SSL/TLS).",

  // localização necessária antes de pesquisar
  searchNeedsLocationTitle: "Diga-nos onde está",
  searchNeedsLocationHint:
    "A pesquisa mostra o que consegue chegar até si, por isso precisa primeiro de uma morada de entrega ou da sua localização.",
  searchLocationDeniedHint:
    "A localização está bloqueada no seu navegador. Adicione uma morada de entrega ou permita a localização e tente novamente.",
  branchTag: "Filial",
  storeOutOfAreaTitle: "Esta loja não entrega na sua localização",
  storeOutOfAreaHint:
    "O menu só está disponível para moradas que a loja consegue alcançar. Altere a sua morada de entrega para encomendar aqui.",
  productOutOfAreaTitle: "Indisponível na sua área",
  productOutOfAreaHint:
    "Este artigo pertence a um menu que não entrega na sua morada atual.",
  // Order notes: rider instructions and a note for the restaurant/store (15 Oct 2026)
  instructions: "Instruções",
  edit: "Editar",
  noInstructions: "Nenhuma",
  noteForVendorRestaurant: "Nota para o restaurante",
  noteForVendorStore: "Nota para a loja",
  noteForVendorPartner: "Nota para o parceiro",
  noteForVendorPlaceholderRestaurant: "ex.: Sem cebola, molho extra",
  noteForVendorPlaceholderStore: "ex.: Ligue-me se um artigo não estiver disponível",
  noteForVendorPlaceholderPartner: "ex.: Algo que devam saber sobre o seu pedido",
  // Ofertas de primeira encomenda — `lib/firstOrderOffer.ts`.
  firstOrderBadge: "Oferta de boas-vindas",
  firstOrderOncePerCustomer: "Uma vez por cliente",
  firstOrderTeaserEstimate: "Cerca de {amount} de desconto na sua primeira encomenda aqui, aplicada no checkout.",
  firstOrderTeaserCode: "Use o código {code} no checkout para poupar cerca de {amount}.",
  firstOrderTeaserLocked: "A sua primeira encomenda aqui tem uma oferta de boas-vindas. Adicione mais alguns artigos para a desbloquear.",
  firstOrderTeaserVerifyPhone: "Verifique o seu número de telemóvel para receber a oferta de boas-vindas na sua primeira encomenda aqui.",
  firstOrderVerifyPhoneAction: "Verificar telemóvel",
  firstOrderApplied: "Oferta de boas-vindas aplicada",
  firstOrderDropped: "A sua oferta de boas-vindas já não se aplica a esta encomenda, por isso o total aumentou. Verifique-o antes de pagar.",
  firstOrderPhoneRequired: "Verifique o seu número de telemóvel para usar esta oferta de boas-vindas.",
  firstOrderAlreadyUsed: "Já usou esta oferta de boas-vindas.",
  firstOrderNotEligible: "Não disponível para esta encomenda",
  firstOrderCardBadge: "{amount} na 1.ª encomenda",
  firstOrderCardTitle: "Oferta de boas-vindas para novos clientes: {amount} de desconto na primeira encomenda aqui.",
  firstOrderCardTitleGeneric: "Oferta de boas-vindas para novos clientes na primeira encomenda aqui.",
  firstOrderCardMin: "Encomenda mínima {min}.",
  // Rider chat (plan.md Phase 4)
  chatWithRider: "Conversar com o estafeta",
  chatHistory: "Histórico da conversa",
  riderChatReconnecting: "A reconectar…",
  riderTyping: "a escrever…",
  riderChatClosedFinished: "Esta encomenda terminou. A conversa está fechada.",
  riderChatClosedRiderChanged: "O estafeta mudou. Uma nova conversa abre quando o novo estafeta for atribuído.",
  riderChatEmptyTitle: "Diga olá ao seu estafeta",
  riderChatEmptyHint: "As mensagens aqui chegam apenas ao estafeta que entrega esta encomenda.",
  riderChatNotSent: "Não enviada",
  riderChatDiscard: "Eliminar",
  riderChatRead: "Lida",
  riderChatSent: "Enviada",
  riderChatSending: "A enviar",
  riderChatTooLong: "As mensagens podem ter até 2000 caracteres.",
  riderChatErrorRoomChanged: "A conversa foi atualizada. Tente novamente.",
  riderChatErrorUnavailable: "A conversa não está disponível para esta encomenda neste momento.",
  riderChatErrorNotParticipant: "Já não pode conversar sobre esta encomenda.",
  riderChatErrorNotFound: "Encomenda não encontrada.",
  riderChatUnread: "{count} mensagens não lidas",
  riderChatNewMessages: "{count} novas mensagens",
  riderChatUnreadOne: "1 mensagem não lida",
  riderChatNewMessageOne: "1 nova mensagem",
};

export default pt;
