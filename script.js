const KEYS = {
  profile: "os_profile",
  catalog: "os_catalog",
  cart: "os_cart",
  orders: "os_orders",
  bank: "os_bank",
  stages: "os_order_admin"
};

const GOOGLE_CLIENT_ID = "469964262613-3rqati8cq3ftbpss71q45q7a9d6rhft8.apps.googleusercontent.com";

let catalogData = null;
let products = [];
let cart = [];
let orders = [];
let stages = [];
let bank = null;
let profile = null;
let isLoggedIn = false;
let isAdmin = false;
let dataError = false;

let selectedCategory = "Все товары";
let sortDirection = "";
let searchQuery = "";
let minPrice = null;
let maxPrice = null;
let selectedProduct = null;
let editingProductId = null;
let categoryButtons = [];

const userBadge = document.querySelector("#userBadge");
const cartBadge = document.querySelector("#cartBadge");

const catalogNavBtn = document.querySelector("#catalogNavBtn");
const cartNavBtn = document.querySelector("#cartNavBtn");
const accountNavBtn = document.querySelector("#accountNavBtn");
const bankNavBtn = document.querySelector("#bankNavBtn");
const historyNavBtn = document.querySelector("#historyNavBtn");
const adminNavBtn = document.querySelector("#adminNavBtn");
const navButtons = [catalogNavBtn, cartNavBtn, accountNavBtn, bankNavBtn, historyNavBtn, adminNavBtn];

const catalogSection = document.querySelector("#catalogSection");
const cartSection = document.querySelector("#cartSection");
const checkoutSection = document.querySelector("#checkoutSection");
const accountSection = document.querySelector("#accountSection");
const bankSection = document.querySelector("#bankSection");
const historySection = document.querySelector("#historySection");
const adminSection = document.querySelector("#adminSection");

const categoryButtonsBox = document.querySelector("#categoryButtons");
const searchInput = document.querySelector("#searchInput");
const minPriceInput = document.querySelector("#minPriceInput");
const maxPriceInput = document.querySelector("#maxPriceInput");
const applyBtn = document.querySelector("#applyBtn");
const resetBtn = document.querySelector("#resetBtn");
const filterMessage = document.querySelector("#filterMessage");
const ascBtn = document.querySelector("#ascBtn");
const descBtn = document.querySelector("#descBtn");
const sortButtons = [ascBtn, descBtn];
const counter = document.querySelector("#counter");
const catalog = document.querySelector("#catalog");

const idInput = document.querySelector("#idInput");
const detailsBtn = document.querySelector("#detailsBtn");
const addBtn = document.querySelector("#addBtn");
const productInfo = document.querySelector("#productInfo");
const detailsMessage = document.querySelector("#detailsMessage");

const cartList = document.querySelector("#cartList");
const cartIdInput = document.querySelector("#cartIdInput");
const plusBtn = document.querySelector("#plusBtn");
const minusBtn = document.querySelector("#minusBtn");
const removeBtn = document.querySelector("#removeBtn");
const clearBtn = document.querySelector("#clearBtn");
const cartMessage = document.querySelector("#cartMessage");
const orderSuccess = document.querySelector("#orderSuccess");
const positionsCount = document.querySelector("#positionsCount");
const unitsCount = document.querySelector("#unitsCount");
const totalSum = document.querySelector("#totalSum");
const checkoutBtn = document.querySelector("#checkoutBtn");

const checkoutSummary = document.querySelector("#checkoutSummary");
const checkoutForm = document.querySelector("#checkoutForm");
const recipientInput = document.querySelector("#recipientInput");
const addressInput = document.querySelector("#addressInput");
const paymentInputs = document.querySelectorAll('input[name="payment"]');
const checkoutMessage = document.querySelector("#checkoutMessage");
const backToCartBtn = document.querySelector("#backToCartBtn");

const authBlock = document.querySelector("#authBlock");
const profileBlock = document.querySelector("#profileBlock");
const profileInfo = document.querySelector("#profileInfo");
const adminModeBtn = document.querySelector("#adminModeBtn");
const logoutBtn = document.querySelector("#logoutBtn");
const registerForm = document.querySelector("#registerForm");
const regNameInput = document.querySelector("#regNameInput");
const regEmailInput = document.querySelector("#regEmailInput");
const loginForm = document.querySelector("#loginForm");
const loginEmailInput = document.querySelector("#loginEmailInput");
const accountMessage = document.querySelector("#accountMessage");
const resetMessage = document.querySelector("#resetMessage");
const resetDataBtn = document.querySelector("#resetDataBtn");
const googleBox = document.querySelector("#googleBox");

const debitBalanceText = document.querySelector("#debitBalanceText");
const creditAvailableText = document.querySelector("#creditAvailableText");
const creditLimitText = document.querySelector("#creditLimitText");
const creditDebtText = document.querySelector("#creditDebtText");
const topUpForm = document.querySelector("#topUpForm");
const topUpInput = document.querySelector("#topUpInput");
const topUpMessage = document.querySelector("#topUpMessage");
const creditToDebitForm = document.querySelector("#creditToDebitForm");
const creditToDebitInput = document.querySelector("#creditToDebitInput");
const creditToDebitMessage = document.querySelector("#creditToDebitMessage");
const debitToCreditForm = document.querySelector("#debitToCreditForm");
const debitToCreditInput = document.querySelector("#debitToCreditInput");
const debitToCreditMessage = document.querySelector("#debitToCreditMessage");
const bankHistory = document.querySelector("#bankHistory");

const historyMessage = document.querySelector("#historyMessage");
const historyList = document.querySelector("#historyList");

const adminMessage = document.querySelector("#adminMessage");
const adminProductsTabBtn = document.querySelector("#adminProductsTabBtn");
const adminCategoriesTabBtn = document.querySelector("#adminCategoriesTabBtn");
const adminOrdersTabBtn = document.querySelector("#adminOrdersTabBtn");
const adminAnalyticsTabBtn = document.querySelector("#adminAnalyticsTabBtn");
const adminTabButtons = [adminProductsTabBtn, adminCategoriesTabBtn, adminOrdersTabBtn, adminAnalyticsTabBtn];
const adminProductsBlock = document.querySelector("#adminProductsBlock");
const adminCategoriesBlock = document.querySelector("#adminCategoriesBlock");
const adminOrdersBlock = document.querySelector("#adminOrdersBlock");
const adminAnalyticsBlock = document.querySelector("#adminAnalyticsBlock");

const productFormTitle = document.querySelector("#productFormTitle");
const productForm = document.querySelector("#productForm");
const productNameInput = document.querySelector("#productNameInput");
const productCategorySelect = document.querySelector("#productCategorySelect");
const productPriceInput = document.querySelector("#productPriceInput");
const productFormResetBtn = document.querySelector("#productFormResetBtn");
const productFormMessage = document.querySelector("#productFormMessage");
const adminProductsBody = document.querySelector("#adminProductsBody");

const categoryAddForm = document.querySelector("#categoryAddForm");
const categoryAddInput = document.querySelector("#categoryAddInput");
const categoryAddMessage = document.querySelector("#categoryAddMessage");
const categoryRenameForm = document.querySelector("#categoryRenameForm");
const renameCategorySelect = document.querySelector("#renameCategorySelect");
const renameCategoryInput = document.querySelector("#renameCategoryInput");
const categoryRenameMessage = document.querySelector("#categoryRenameMessage");
const adminCategoriesList = document.querySelector("#adminCategoriesList");
const categoryListMessage = document.querySelector("#categoryListMessage");

const adminPaymentFilter = document.querySelector("#adminPaymentFilter");
const adminStageFilter = document.querySelector("#adminStageFilter");
const adminOrdersMessage = document.querySelector("#adminOrdersMessage");
const adminOrdersList = document.querySelector("#adminOrdersList");

const analyticsMessage = document.querySelector("#analyticsMessage");
const analyticsPanel = document.querySelector("#analyticsPanel");
const analyticsRating = document.querySelector("#analyticsRating");

function saveKey(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

function readKey(key, fallback) {
  try {
    let text = localStorage.getItem(key);
    if (text === null) {
      return { ok: true, value: fallback };
    }
    return { ok: true, value: JSON.parse(text) };
  } catch (error) {
    return { ok: false, value: fallback };
  }
}

function readArray(key) {
  let result = readKey(key, []);
  if (!result.ok || !Array.isArray(result.value)) {
    dataError = true;
    return [];
  }
  return result.value;
}

function showMessage(element, text, isOk) {
  element.textContent = text;
  if (isOk) {
    element.classList.add("ok");
  } else {
    element.classList.remove("ok");
  }
}

function setActiveButton(buttons, activeButton) {
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  activeButton.classList.add("active");
}

function showSection(section, navButton) {
  catalogSection.classList.add("hidden");
  cartSection.classList.add("hidden");
  checkoutSection.classList.add("hidden");
  accountSection.classList.add("hidden");
  bankSection.classList.add("hidden");
  historySection.classList.add("hidden");
  adminSection.classList.add("hidden");
  section.classList.remove("hidden");
  setActiveButton(navButtons, navButton);
}

function showAdminTab(block, tabButton) {
  adminProductsBlock.classList.add("hidden");
  adminCategoriesBlock.classList.add("hidden");
  adminOrdersBlock.classList.add("hidden");
  adminAnalyticsBlock.classList.add("hidden");
  block.classList.remove("hidden");
  setActiveButton(adminTabButtons, tabButton);
}

function formatMoney(value) {
  return value.toLocaleString("ru-RU") + " ₽";
}

function formatAverage(value) {
  return value.toLocaleString("ru-RU", { maximumFractionDigits: 2 }) + " ₽";
}

function parseAmount(text) {
  if (text === "") {
    return null;
  }
  let value = Number(text);
  if (!Number.isSafeInteger(value) || value <= 0) {
    return null;
  }
  return value;
}

function readAmount(input) {
  return parseAmount(input.value.trim());
}

function findProductById(id) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      return products[i];
    }
  }
  return null;
}

function findOrderById(id) {
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].id === id) {
      return orders[i];
    }
  }
  return null;
}

function findCartItem(productId) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].productId === productId) {
      return cart[i];
    }
  }
  return null;
}

function getStage(orderId) {
  for (let i = 0; i < stages.length; i++) {
    if (stages[i].orderId === orderId) {
      return stages[i].fulfillmentStatus;
    }
  }
  return "NEW";
}

function isPaymentTransaction(transaction) {
  return transaction.type === "PAYMENT_DEBIT" || transaction.type === "PAYMENT_CREDIT";
}

function getPaidOrderIds() {
  let ids = [];
  if (bank === null) {
    return ids;
  }
  for (let i = 0; i < bank.transactions.length; i++) {
    let transaction = bank.transactions[i];
    if (!isPaymentTransaction(transaction) || transaction.orderId === null) {
      continue;
    }
    if (findOrderById(transaction.orderId) === null) {
      continue;
    }
    if (ids.indexOf(transaction.orderId) === -1) {
      ids.push(transaction.orderId);
    }
  }
  return ids;
}

function isOrderPaid(orderId) {
  return getPaidOrderIds().indexOf(orderId) !== -1;
}

function getCartState() {
  let lines = [];
  let units = 0;
  let total = 0;
  let blocked = false;
  for (let i = 0; i < cart.length; i++) {
    let product = findProductById(cart[i].productId);
    let quantity = cart[i].quantity;
    if (product === null || !Number.isSafeInteger(quantity) || quantity < 1) {
      blocked = true;
      continue;
    }
    let sum = product.price * quantity;
    lines.push({ product: product, quantity: quantity, sum: sum });
    units += quantity;
    total += sum;
    if (product.isArchived) {
      blocked = true;
    }
  }
  return { lines: lines, positions: cart.length, units: units, total: total, blocked: blocked };
}

function nextOrderId() {
  let maxId = 0;
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].id > maxId) {
      maxId = orders[i].id;
    }
  }
  return maxId + 1;
}

function nextTransactionId() {
  let maxId = 0;
  for (let i = 0; i < bank.transactions.length; i++) {
    if (bank.transactions[i].id > maxId) {
      maxId = bank.transactions[i].id;
    }
  }
  return maxId + 1;
}

function copyProduct(product) {
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    price: product.price,
    isArchived: product.isArchived
  };
}

function loadData() {
  let result = readKey(KEYS.profile, null);
  if (result.ok) {
    profile = result.value;
  } else {
    dataError = true;
    profile = null;
  }
  cart = readArray(KEYS.cart);
  orders = readArray(KEYS.orders);
  stages = readArray(KEYS.stages);
  if (dataError) {
    showMessage(accountMessage, "Часть сохранённых данных повреждена и не загружена", false);
  }
}

async function loadCatalog() {
  let result = readKey(KEYS.catalog, null);
  if (!result.ok) {
    catalogData = null;
    dataError = true;
    catalog.textContent = "Сохранённый каталог повреждён. Начальные товары не подставлены.";
    return;
  }
  if (result.value !== null) {
    let data = result.value;
    if (!Array.isArray(data.products) || !Array.isArray(data.categories) || !Number.isSafeInteger(data.nextProductId)) {
      catalogData = null;
      dataError = true;
      catalog.textContent = "Сохранённый каталог имеет неверный формат. Он не перезаписан.";
      return;
    }
    catalogData = data;
    return;
  }
  try {
    const response = await fetch("./products.json");
    if (!response.ok) {
      throw new Error("HTTP error: " + response.status);
    }
    const data = await response.json();
    let list = [];
    let maxId = 0;
    for (let i = 0; i < data.products.length; i++) {
      let item = data.products[i];
      list.push({ id: item.id, name: item.name, category: item.category, price: item.price, isArchived: false });
      if (item.id > maxId) {
        maxId = item.id;
      }
    }
    let initial = { products: list, categories: ["Электроника", "Одежда", "Дом"], nextProductId: maxId + 1 };
    if (!saveKey(KEYS.catalog, initial)) {
      catalogData = null;
      catalog.textContent = "Не удалось сохранить начальный каталог";
      return;
    }
    catalogData = initial;
  } catch (error) {
    catalogData = null;
    catalog.textContent = "Не удалось загрузить товары. Откройте проект через локальный сервер";
  }
}

function loadBank() {
  let result = readKey(KEYS.bank, null);
  if (!result.ok) {
    bank = null;
    dataError = true;
    showMessage(topUpMessage, "Сохранённые счета повреждены. Стартовые средства не выданы повторно", false);
    return;
  }
  if (result.value === null) {
    let initial = {
      userEmail: profile.email,
      debitBalance: 10000,
      creditLimit: 30000,
      creditDebt: 0,
      transactions: []
    };
    if (!saveKey(KEYS.bank, initial)) {
      bank = null;
      showMessage(topUpMessage, "Не удалось сохранить счета", false);
      return;
    }
    bank = initial;
    return;
  }
  let data = result.value;
  if (data.userEmail !== profile.email || !Array.isArray(data.transactions)) {
    bank = null;
    dataError = true;
    showMessage(topUpMessage, "Счета повреждены или принадлежат другому профилю", false);
    return;
  }
  bank = data;
}

function refreshShop() {
  renderCategoryButtons();
  renderCategoryOptions();
  updateCatalog();
  updateCart();
}

function refreshAdmin() {
  if (!isAdmin) {
    return;
  }
  renderAdminProducts();
  renderAdminCategories();
  renderAdminOrders();
  renderAnalytics();
}

function commitCatalog(newCatalog, messageElement, successText) {
  if (!saveKey(KEYS.catalog, newCatalog)) {
    showMessage(messageElement, "Не удалось сохранить каталог", false);
    return false;
  }
  catalogData = newCatalog;
  products = catalogData.products;
  if (selectedCategory !== "Все товары" && catalogData.categories.indexOf(selectedCategory) === -1) {
    selectedCategory = "Все товары";
  }
  if (selectedProduct !== null) {
    selectedProduct = findProductById(selectedProduct.id);
    if (selectedProduct === null) {
      productInfo.textContent = "Товар не выбран";
    }
  }
  refreshShop();
  refreshAdmin();
  showMessage(messageElement, successText, true);
  return true;
}

function commitCart(newCart, messageElement, successText) {
  if (!saveKey(KEYS.cart, newCart)) {
    showMessage(messageElement, "Не удалось сохранить корзину", false);
    return false;
  }
  cart = newCart;
  updateCart();
  showMessage(messageElement, successText, true);
  return true;
}

function commitBank(newBank, messageElement, successText) {
  if (!saveKey(KEYS.bank, newBank)) {
    showMessage(messageElement, "Не удалось сохранить счета", false);
    return false;
  }
  bank = newBank;
  renderBank();
  renderHistory();
  refreshAdmin();
  showMessage(messageElement, successText, true);
  return true;
}

function commitStages(newStages, messageElement, successText) {
  if (!saveKey(KEYS.stages, newStages)) {
    showMessage(messageElement, "Не удалось сохранить стадию", false);
    return false;
  }
  stages = newStages;
  renderAdminOrders();
  renderHistory();
  showMessage(messageElement, successText, true);
  return true;
}

function updateHeader() {
  let state = getCartState();
  cartBadge.textContent = "Корзина: " + state.units + " шт.";
  if (isLoggedIn && profile !== null) {
    let text = profile.name;
    if (isAdmin) {
      text += " • админ";
    }
    userBadge.textContent = text;
  } else {
    userBadge.textContent = "Гость";
  }
}

function renderCategoryButtons() {
  categoryButtonsBox.textContent = "";
  categoryButtons = [];
  let names = ["Все товары"];
  if (catalogData !== null) {
    for (let i = 0; i < catalogData.categories.length; i++) {
      names.push(catalogData.categories[i]);
    }
  }
  for (let i = 0; i < names.length; i++) {
    let name = names[i];
    let button = document.createElement("button");
    button.textContent = name;
    if (name === selectedCategory) {
      button.classList.add("active");
    }
    button.addEventListener("click", function () {
      selectedCategory = name;
      setActiveButton(categoryButtons, button);
      updateCatalog();
    });
    categoryButtonsBox.appendChild(button);
    categoryButtons.push(button);
  }
}

function renderCategoryOptions() {
  let categories = [];
  if (catalogData !== null) {
    categories = catalogData.categories;
  }
  let keptProduct = productCategorySelect.value;
  let keptRename = renameCategorySelect.value;
  productCategorySelect.textContent = "";
  renameCategorySelect.textContent = "";
  for (let i = 0; i < categories.length; i++) {
    let option = document.createElement("option");
    option.value = categories[i];
    option.textContent = categories[i];
    productCategorySelect.appendChild(option);
    let second = document.createElement("option");
    second.value = categories[i];
    second.textContent = categories[i];
    renameCategorySelect.appendChild(second);
  }
  if (categories.indexOf(keptProduct) !== -1) {
    productCategorySelect.value = keptProduct;
  }
  if (categories.indexOf(keptRename) !== -1) {
    renameCategorySelect.value = keptRename;
  }
}

function updateCatalog() {
  let visible = [];
  for (let i = 0; i < products.length; i++) {
    let product = products[i];
    if (product.isArchived) {
      continue;
    }
    let matchesCategory = selectedCategory === "Все товары" || product.category === selectedCategory;
    let matchesSearch = product.name.toLowerCase().includes(searchQuery);
    let matchesMin = minPrice === null || product.price >= minPrice;
    let matchesMax = maxPrice === null || product.price <= maxPrice;
    if (matchesCategory && matchesSearch && matchesMin && matchesMax) {
      visible.push(product);
    }
  }
  if (sortDirection === "asc") {
    visible.sort(function (a, b) {
      return a.price - b.price;
    });
  }
  if (sortDirection === "desc") {
    visible.sort(function (a, b) {
      return b.price - a.price;
    });
  }
  counter.textContent = "Всего товаров: " + visible.length;
  if (visible.length === 0) {
    catalog.textContent = "Товары не найдены";
    return;
  }
  let text = "";
  for (let i = 0; i < visible.length; i++) {
    text += "ID " + visible[i].id + " | " + visible[i].name + " | " + visible[i].category + " | " + formatMoney(visible[i].price) + "\n";
  }
  catalog.textContent = text;
}

function updateCart() {
  orderSuccess.textContent = "";
  let state = getCartState();
  let text = "";
  for (let i = 0; i < state.lines.length; i++) {
    let line = state.lines[i];
    text += "ID " + line.product.id + " | " + line.product.name + " | " + formatMoney(line.product.price) + " × " + line.quantity + " = " + formatMoney(line.sum);
    if (line.product.isArchived) {
      text += " | недоступен";
    }
    text += "\n";
  }
  if (state.positions === 0) {
    cartList.textContent = "Корзина пуста";
  } else {
    cartList.textContent = text;
  }
  positionsCount.textContent = "Позиций: " + state.positions;
  unitsCount.textContent = "Единиц: " + state.units;
  totalSum.textContent = "ИТОГО: " + formatMoney(state.total);
  updateHeader();
}

function renderCheckoutSummary() {
  let state = getCartState();
  let text = "";
  for (let i = 0; i < state.lines.length; i++) {
    let line = state.lines[i];
    text += line.product.name + " × " + line.quantity + " = " + formatMoney(line.sum);
    if (line.product.isArchived) {
      text += " | недоступен";
    }
    text += "\n";
  }
  text += "Итого: " + formatMoney(state.total);
  checkoutSummary.textContent = text;
}

function renderAccount() {
  if (isLoggedIn && profile !== null) {
    authBlock.classList.add("hidden");
    profileBlock.classList.remove("hidden");
    let count = 0;
    for (let i = 0; i < orders.length; i++) {
      if (orders[i].userEmail === profile.email) {
        count += 1;
      }
    }
    let text = "Имя: " + profile.name + "\nEmail: " + profile.email;
    if (profile.provider === "google") {
      text += "\nВход: Google (OAuth)";
    }
    text += "\nЗаказов: " + count;
    if (count === 0) {
      text += "\nУ вас пока нет заказов";
    }
    if (isAdmin) {
      text += "\nРежим администратора включён";
      adminModeBtn.textContent = "Выключить режим администратора";
    } else {
      adminModeBtn.textContent = "Режим администратора";
    }
    profileInfo.textContent = text;
  } else {
    authBlock.classList.remove("hidden");
    profileBlock.classList.add("hidden");
    resetMessage.textContent = "";
  }
  updateHeader();
}

function renderBank() {
  if (bank === null) {
    debitBalanceText.textContent = "—";
    creditAvailableText.textContent = "—";
    creditLimitText.textContent = "—";
    creditDebtText.textContent = "—";
    bankHistory.textContent = "Операций пока нет";
    return;
  }
  debitBalanceText.textContent = formatMoney(bank.debitBalance);
  creditAvailableText.textContent = formatMoney(bank.creditLimit - bank.creditDebt);
  creditLimitText.textContent = formatMoney(bank.creditLimit);
  creditDebtText.textContent = formatMoney(bank.creditDebt);
  let text = "";
  for (let i = bank.transactions.length - 1; i >= 0; i--) {
    let transaction = bank.transactions[i];
    text += "№" + transaction.id + " " + transaction.type + " | " + new Date(transaction.createdAt).toLocaleString("ru-RU") + "\n";
    text += "Сумма: " + formatMoney(transaction.amount) + " | Проценты: " + formatMoney(transaction.interest);
    if (transaction.orderId !== null) {
      text += " | Заказ №" + transaction.orderId;
    }
    text += "\nПосле: Debit " + formatMoney(transaction.debitAfter) + " | Долг " + formatMoney(transaction.debtAfter) + "\n\n";
  }
  if (text === "") {
    bankHistory.textContent = "Операций пока нет";
  } else {
    bankHistory.textContent = text;
  }
}

function buildOrderText(order) {
  let status = "DEMO_CREATED";
  if (isOrderPaid(order.id)) {
    status = "DEMO_PAID";
  }
  let text = "Заказ №" + order.id + " | " + new Date(order.createdAt).toLocaleString("ru-RU") + "\n";
  text += "Покупатель: " + order.userEmail + "\n";
  for (let i = 0; i < order.items.length; i++) {
    let line = order.items[i];
    text += line.name + " × " + line.quantity + " = " + formatMoney(line.price * line.quantity) + "\n";
  }
  text += "Итого: " + formatMoney(order.total) + " | " + order.paymentMethod + " | " + status + " | " + getStage(order.id);
  return text;
}

function renderHistory() {
  historyList.textContent = "";
  if (profile === null) {
    historyList.textContent = "У вас пока нет заказов";
    return;
  }
  let shown = 0;
  for (let i = orders.length - 1; i >= 0; i--) {
    let order = orders[i];
    if (order.userEmail !== profile.email) {
      continue;
    }
    shown += 1;
    let item = document.createElement("div");
    item.className = "order-item";
    let info = document.createElement("div");
    info.className = "panel";
    info.textContent = buildOrderText(order);
    item.appendChild(info);
    if (!isOrderPaid(order.id)) {
      let payButton = document.createElement("button");
      payButton.className = "pay-btn";
      payButton.textContent = "Оплатить";
      let orderId = order.id;
      payButton.addEventListener("click", function () {
        payOrder(orderId);
      });
      item.appendChild(payButton);
    }
    historyList.appendChild(item);
  }
  if (shown === 0) {
    historyList.textContent = "У вас пока нет заказов";
  }
}

function renderAdminProducts() {
  adminProductsBody.textContent = "";
  for (let i = 0; i < products.length; i++) {
    let product = products[i];
    let productId = product.id;
    let row = document.createElement("tr");

    let cellId = document.createElement("td");
    cellId.textContent = product.id;
    row.appendChild(cellId);
    let cellName = document.createElement("td");
    cellName.textContent = product.name;
    row.appendChild(cellName);
    let cellCategory = document.createElement("td");
    cellCategory.textContent = product.category;
    row.appendChild(cellCategory);
    let cellPrice = document.createElement("td");
    cellPrice.textContent = formatMoney(product.price);
    row.appendChild(cellPrice);
    let cellState = document.createElement("td");
    if (product.isArchived) {
      cellState.textContent = "Архив";
      cellState.className = "badge-warn";
    } else {
      cellState.textContent = "Активен";
      cellState.className = "badge-ok";
    }
    row.appendChild(cellState);

    let cellActions = document.createElement("td");
    let editButton = document.createElement("button");
    editButton.className = "row-btn";
    editButton.textContent = "Выбрать";
    editButton.addEventListener("click", function () {
      let current = findProductById(productId);
      if (current === null) {
        showMessage(productFormMessage, "Товар не найден", false);
        return;
      }
      editingProductId = productId;
      productFormTitle.textContent = "Редактирование товара ID " + productId;
      productNameInput.value = current.name;
      productCategorySelect.value = current.category;
      productPriceInput.value = current.price;
      showMessage(productFormMessage, "", true);
    });
    cellActions.appendChild(editButton);

    let archiveButton = document.createElement("button");
    archiveButton.className = "row-btn";
    if (product.isArchived) {
      archiveButton.textContent = "Вернуть";
    } else {
      archiveButton.textContent = "Архив";
    }
    archiveButton.addEventListener("click", function () {
      toggleArchive(productId);
    });
    cellActions.appendChild(archiveButton);

    let deleteButton = document.createElement("button");
    deleteButton.className = "row-btn";
    deleteButton.textContent = "Удалить";
    deleteButton.addEventListener("click", function () {
      deleteProduct(productId);
    });
    cellActions.appendChild(deleteButton);

    row.appendChild(cellActions);
    adminProductsBody.appendChild(row);
  }
}

function renderAdminCategories() {
  adminCategoriesList.textContent = "";
  if (catalogData === null) {
    return;
  }
  for (let i = 0; i < catalogData.categories.length; i++) {
    let name = catalogData.categories[i];
    let count = 0;
    for (let j = 0; j < products.length; j++) {
      if (products[j].category === name) {
        count += 1;
      }
    }
    let row = document.createElement("div");
    row.className = "category-row";
    let label = document.createElement("span");
    label.textContent = name + " — товаров: " + count;
    row.appendChild(label);
    let deleteButton = document.createElement("button");
    deleteButton.className = "row-btn";
    deleteButton.textContent = "Удалить";
    deleteButton.addEventListener("click", function () {
      deleteCategory(name);
    });
    row.appendChild(deleteButton);
    adminCategoriesList.appendChild(row);
  }
}

function renderAdminOrders() {
  adminOrdersList.textContent = "";
  let paymentFilter = adminPaymentFilter.value;
  let stageFilter = adminStageFilter.value;
  let shown = 0;
  for (let i = orders.length - 1; i >= 0; i--) {
    let order = orders[i];
    let paid = isOrderPaid(order.id);
    let stage = getStage(order.id);
    if (paymentFilter === "PAID" && !paid) {
      continue;
    }
    if (paymentFilter === "UNPAID" && paid) {
      continue;
    }
    if (stageFilter !== "ALL" && stage !== stageFilter) {
      continue;
    }
    shown += 1;
    let item = document.createElement("div");
    item.className = "order-item";
    let info = document.createElement("div");
    info.className = "panel";
    info.textContent = buildOrderText(order);
    item.appendChild(info);

    let controls = document.createElement("div");
    controls.className = "stage-row";
    let select = document.createElement("select");
    let names = ["NEW", "PROCESSING", "SHIPPED", "COMPLETED"];
    for (let j = 0; j < names.length; j++) {
      let option = document.createElement("option");
      option.value = names[j];
      option.textContent = names[j];
      select.appendChild(option);
    }
    select.value = stage;
    controls.appendChild(select);
    let applyButton = document.createElement("button");
    applyButton.className = "row-btn";
    applyButton.textContent = "Применить стадию";
    let orderId = order.id;
    applyButton.addEventListener("click", function () {
      changeStage(orderId, select.value);
    });
    controls.appendChild(applyButton);
    item.appendChild(controls);
    adminOrdersList.appendChild(item);
  }
  if (shown === 0) {
    adminOrdersList.textContent = "Заказов не найдено";
  }
}

function renderAnalytics() {
  if (dataError || bank === null || catalogData === null) {
    showMessage(analyticsMessage, "Расчёт недоступен: данные магазина или банка повреждены", false);
    analyticsPanel.textContent = "Нет достоверных данных для расчёта";
    analyticsRating.textContent = "Продаж пока нет";
    return;
  }
  showMessage(analyticsMessage, "", true);

  let active = 0;
  let archived = 0;
  for (let i = 0; i < products.length; i++) {
    if (products[i].isArchived) {
      archived += 1;
    } else {
      active += 1;
    }
  }

  let paidIds = getPaidOrderIds();
  let paidCount = 0;
  let sales = 0;
  let units = 0;
  let groups = [];

  for (let i = 0; i < orders.length; i++) {
    let order = orders[i];
    if (paidIds.indexOf(order.id) === -1) {
      continue;
    }
    paidCount += 1;
    sales += order.total;
    for (let j = 0; j < order.items.length; j++) {
      let line = order.items[j];
      units += line.quantity;
      let group = null;
      for (let k = 0; k < groups.length; k++) {
        if (groups[k].productId === line.productId) {
          group = groups[k];
        }
      }
      if (group === null) {
        groups.push({ productId: line.productId, name: line.name, quantity: line.quantity });
      } else {
        group.quantity += line.quantity;
      }
    }
  }

  let average = 0;
  if (paidCount > 0) {
    average = sales / paidCount;
  }

  let text = "Активные товары: " + active + "\n";
  text += "Архивные товары: " + archived + "\n";
  text += "Всего заказов: " + orders.length + "\n";
  text += "Оплаченные: " + paidCount + "\n";
  text += "Неоплаченные: " + (orders.length - paidCount) + "\n";
  text += "Сумма продаж: " + formatMoney(sales) + "\n";
  text += "Средний чек: " + formatAverage(average) + "\n";
  text += "Продано единиц: " + units;
  analyticsPanel.textContent = text;

  groups.sort(function (a, b) {
    if (b.quantity !== a.quantity) {
      return b.quantity - a.quantity;
    }
    return a.productId - b.productId;
  });

  if (groups.length === 0) {
    analyticsRating.textContent = "Продаж пока нет";
    return;
  }
  let limit = groups.length;
  if (limit > 5) {
    limit = 5;
  }
  let ratingText = "";
  for (let i = 0; i < limit; i++) {
    ratingText += "ID " + groups[i].productId + " | " + groups[i].name + " | " + groups[i].quantity + " шт.\n";
  }
  analyticsRating.textContent = ratingText;
}

function createTransaction(type, amount, interest, orderId, debitAfter, debtAfter) {
  return {
    id: nextTransactionId(),
    createdAt: new Date().toISOString(),
    type: type,
    amount: amount,
    interest: interest,
    orderId: orderId,
    debitAfter: debitAfter,
    debtAfter: debtAfter
  };
}

function buildBank(newDebit, newDebt, transaction) {
  return {
    userEmail: bank.userEmail,
    debitBalance: newDebit,
    creditLimit: bank.creditLimit,
    creditDebt: newDebt,
    transactions: bank.transactions.concat([transaction])
  };
}

function payOrder(orderId) {
  if (!isLoggedIn || profile === null || bank === null) {
    showMessage(historyMessage, "Сначала войдите в личный кабинет", false);
    return;
  }
  let order = findOrderById(orderId);
  if (order === null || order.userEmail !== profile.email) {
    showMessage(historyMessage, "Заказ не найден", false);
    return;
  }
  if (isOrderPaid(orderId)) {
    showMessage(historyMessage, "Заказ уже оплачен", false);
    return;
  }
  if (order.paymentMethod !== "Debit" && order.paymentMethod !== "Credit") {
    showMessage(historyMessage, "Неверный способ оплаты", false);
    return;
  }
  let total = order.total;
  if (!Number.isSafeInteger(total) || total <= 0) {
    showMessage(historyMessage, "Неверная сумма заказа", false);
    return;
  }

  let newDebit = bank.debitBalance;
  let newDebt = bank.creditDebt;
  let interest = 0;
  let type = "";

  if (order.paymentMethod === "Debit") {
    if (total > bank.debitBalance) {
      showMessage(historyMessage, "Недостаточно средств на Debit", false);
      return;
    }
    newDebit = bank.debitBalance - total;
    type = "PAYMENT_DEBIT";
  } else {
    interest = Math.round(total * 0.1);
    if (total + interest > bank.creditLimit - bank.creditDebt) {
      showMessage(historyMessage, "Недостаточно доступного кредита с учётом процентов", false);
      return;
    }
    newDebt = bank.creditDebt + total + interest;
    type = "PAYMENT_CREDIT";
  }

  let transaction = createTransaction(type, total, interest, orderId, newDebit, newDebt);
  commitBank(buildBank(newDebit, newDebt, transaction), historyMessage, "Учебная оплата выполнена");
}

function changeQuantity(productId, delta) {
  let newCart = [];
  let found = false;
  for (let i = 0; i < cart.length; i++) {
    let item = cart[i];
    if (item.productId !== productId) {
      newCart.push({ productId: item.productId, quantity: item.quantity });
      continue;
    }
    found = true;
    let quantity = item.quantity + delta;
    if (quantity > 0) {
      newCart.push({ productId: productId, quantity: quantity });
    }
  }
  if (!found) {
    showMessage(cartMessage, "Товара с таким ID нет в корзине", false);
    return;
  }
  commitCart(newCart, cartMessage, "");
}

function toggleArchive(productId) {
  if (!isAdmin || catalogData === null) {
    showMessage(adminMessage, "Включите режим администратора", false);
    return;
  }
  let list = [];
  let found = false;
  for (let i = 0; i < products.length; i++) {
    let copy = copyProduct(products[i]);
    if (copy.id === productId) {
      copy.isArchived = !copy.isArchived;
      found = true;
    }
    list.push(copy);
  }
  if (!found) {
    showMessage(adminMessage, "Товар не найден", false);
    return;
  }
  let newCatalog = { products: list, categories: catalogData.categories, nextProductId: catalogData.nextProductId };
  commitCatalog(newCatalog, adminMessage, "Состояние товара изменено");
}

function deleteProduct(productId) {
  if (!isAdmin || catalogData === null) {
    showMessage(adminMessage, "Включите режим администратора", false);
    return;
  }
  if (findCartItem(productId) !== null) {
    showMessage(adminMessage, "Товар есть в корзине. Удалите позицию или используйте архив", false);
    return;
  }
  for (let i = 0; i < orders.length; i++) {
    for (let j = 0; j < orders[i].items.length; j++) {
      if (orders[i].items[j].productId === productId) {
        showMessage(adminMessage, "Товар встречается в заказах. Используйте архив", false);
        return;
      }
    }
  }
  if (!confirm("Удалить товар ID " + productId + " окончательно?")) {
    return;
  }
  let list = [];
  for (let i = 0; i < products.length; i++) {
    if (products[i].id !== productId) {
      list.push(copyProduct(products[i]));
    }
  }
  let newCatalog = { products: list, categories: catalogData.categories, nextProductId: catalogData.nextProductId };
  commitCatalog(newCatalog, adminMessage, "Товар удалён. ID больше не используется");
}

function deleteCategory(name) {
  if (!isAdmin || catalogData === null) {
    showMessage(categoryListMessage, "Включите режим администратора", false);
    return;
  }
  for (let i = 0; i < products.length; i++) {
    if (products[i].category === name) {
      showMessage(categoryListMessage, "Категория содержит товары. Сначала перенесите их", false);
      return;
    }
  }
  let categories = [];
  for (let i = 0; i < catalogData.categories.length; i++) {
    if (catalogData.categories[i] !== name) {
      categories.push(catalogData.categories[i]);
    }
  }
  let newCatalog = { products: catalogData.products, categories: categories, nextProductId: catalogData.nextProductId };
  commitCatalog(newCatalog, categoryListMessage, "Категория удалена");
}

function changeStage(orderId, target) {
  if (!isAdmin) {
    showMessage(adminOrdersMessage, "Включите режим администратора", false);
    return;
  }
  if (findOrderById(orderId) === null) {
    showMessage(adminOrdersMessage, "Заказ не найден", false);
    return;
  }
  let current = getStage(orderId);
  if (target === current) {
    showMessage(adminOrdersMessage, "Стадия не изменилась", false);
    return;
  }
  if (current === "COMPLETED") {
    showMessage(adminOrdersMessage, "Заказ завершён, обратные переходы запрещены", false);
    return;
  }
  let allowed = "";
  if (current === "NEW") {
    allowed = "PROCESSING";
  }
  if (current === "PROCESSING") {
    allowed = "SHIPPED";
  }
  if (current === "SHIPPED") {
    allowed = "COMPLETED";
  }
  if (target !== allowed) {
    showMessage(adminOrdersMessage, "Переход запрещён: только вперёд на один шаг", false);
    return;
  }
  if (target === "PROCESSING" && !isOrderPaid(orderId)) {
    showMessage(adminOrdersMessage, "Заказ не оплачен, обработка недоступна", false);
    return;
  }
  let list = [];
  let found = false;
  for (let i = 0; i < stages.length; i++) {
    if (stages[i].orderId === orderId) {
      list.push({ orderId: orderId, fulfillmentStatus: target });
      found = true;
    } else {
      list.push({ orderId: stages[i].orderId, fulfillmentStatus: stages[i].fulfillmentStatus });
    }
  }
  if (!found) {
    list.push({ orderId: orderId, fulfillmentStatus: target });
  }
  commitStages(list, adminOrdersMessage, "Стадия обновлена: " + target);
}

function decodeGoogleToken(token) {
  let payload = token.split(".")[1];
  let json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
  let bytes = Uint8Array.from(json, function (char) {
    return char.charCodeAt(0);
  });
  return JSON.parse(new TextDecoder().decode(bytes));
}

function handleGoogleCredential(response) {
  let data = decodeGoogleToken(response.credential);
  let email = data.email.toLowerCase();
  if (profile !== null && profile.email !== email) {
    showMessage(accountMessage, "Профиль уже создан: " + profile.email + ". Войдите по этому email", false);
    renderAccount();
    showSection(accountSection, accountNavBtn);
    return;
  }
  if (profile === null) {
    profile = { name: data.name, email: email, provider: "google" };
    if (!saveKey(KEYS.profile, profile)) {
      showMessage(accountMessage, "Не удалось сохранить профиль", false);
      return;
    }
  }
  isLoggedIn = true;
  loadBank();
  showMessage(accountMessage, "", true);
  renderAccount();
  showSection(accountSection, accountNavBtn);
}

function initGoogleLogin() {
  let clientId = GOOGLE_CLIENT_ID.trim();
  if (clientId === "" || clientId.indexOf("ВСТАВЬТЕ") === 0) {
    googleBox.textContent = "Вход через Google не настроен: вставьте Client ID в script.js";
    return;
  }
  if (!/^[0-9]+-[a-z0-9]+\.apps\.googleusercontent\.com$/i.test(clientId)) {
    googleBox.textContent = "Client ID указан неверно";
    return;
  }
  if (typeof google === "undefined" || !google.accounts) {
    googleBox.textContent = "Скрипт Google не загрузился: проверьте интернет";
    return;
  }
  google.accounts.id.initialize({ client_id: clientId, callback: handleGoogleCredential });
  google.accounts.id.renderButton(googleBox, {
    theme: "outline",
    size: "medium",
    shape: "rectangular",
    text: "signup_with",
    locale: "ru"
  });
}

function bindEvents() {
  cartBadge.addEventListener("click", function () {
    showSection(cartSection, cartNavBtn);
  });

  catalogNavBtn.addEventListener("click", function () {
    showSection(catalogSection, catalogNavBtn);
  });

  cartNavBtn.addEventListener("click", function () {
    showSection(cartSection, cartNavBtn);
  });

  accountNavBtn.addEventListener("click", function () {
    renderAccount();
    showSection(accountSection, accountNavBtn);
  });

  bankNavBtn.addEventListener("click", function () {
    if (!isLoggedIn || profile === null) {
      showMessage(accountMessage, "Сначала войдите в личный кабинет", false);
      renderAccount();
      showSection(accountSection, accountNavBtn);
      return;
    }
    renderBank();
    showSection(bankSection, bankNavBtn);
  });

  historyNavBtn.addEventListener("click", function () {
    if (!isLoggedIn || profile === null) {
      showMessage(accountMessage, "Сначала войдите в личный кабинет", false);
      renderAccount();
      showSection(accountSection, accountNavBtn);
      return;
    }
    showMessage(historyMessage, "", true);
    renderHistory();
    showSection(historySection, historyNavBtn);
  });

  adminNavBtn.addEventListener("click", function () {
    if (!isLoggedIn || !isAdmin) {
      showMessage(accountMessage, "Войдите и включите режим администратора", false);
      renderAccount();
      showSection(accountSection, accountNavBtn);
      return;
    }
    showMessage(adminMessage, "", true);
    refreshAdmin();
    showSection(adminSection, adminNavBtn);
  });

  adminModeBtn.addEventListener("click", function () {
    if (!isLoggedIn || profile === null) {
      showMessage(accountMessage, "Сначала войдите в личный кабинет", false);
      return;
    }
    isAdmin = !isAdmin;
    if (isAdmin) {
      adminNavBtn.classList.remove("hidden");
      renderAccount();
      refreshAdmin();
      showSection(adminSection, adminNavBtn);
    } else {
      adminNavBtn.classList.add("hidden");
      renderAccount();
      showSection(accountSection, accountNavBtn);
    }
  });

  adminProductsTabBtn.addEventListener("click", function () {
    renderAdminProducts();
    showAdminTab(adminProductsBlock, adminProductsTabBtn);
  });

  adminCategoriesTabBtn.addEventListener("click", function () {
    renderAdminCategories();
    renderCategoryOptions();
    showAdminTab(adminCategoriesBlock, adminCategoriesTabBtn);
  });

  adminOrdersTabBtn.addEventListener("click", function () {
    renderAdminOrders();
    showAdminTab(adminOrdersBlock, adminOrdersTabBtn);
  });

  adminAnalyticsTabBtn.addEventListener("click", function () {
    renderAnalytics();
    showAdminTab(adminAnalyticsBlock, adminAnalyticsTabBtn);
  });

  adminPaymentFilter.addEventListener("change", function () {
    renderAdminOrders();
  });

  adminStageFilter.addEventListener("change", function () {
    renderAdminOrders();
  });

  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let name = regNameInput.value.trim();
    let email = regEmailInput.value.trim().toLowerCase();
    if (name.length < 2) {
      showMessage(accountMessage, "Имя: минимум 2 символа", false);
      return;
    }
    if (email === "" || !regEmailInput.checkValidity()) {
      showMessage(accountMessage, "Введите корректный email", false);
      return;
    }
    if (profile !== null) {
      showMessage(accountMessage, "Профиль уже создан: " + profile.email + ". Войдите по этому email", false);
      return;
    }
    let newProfile = { name: name, email: email };
    if (!saveKey(KEYS.profile, newProfile)) {
      showMessage(accountMessage, "Не удалось сохранить профиль", false);
      return;
    }
    profile = newProfile;
    isLoggedIn = true;
    loadBank();
    regNameInput.value = "";
    regEmailInput.value = "";
    showMessage(accountMessage, "", true);
    renderAccount();
    showSection(accountSection, accountNavBtn);
  });

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let email = loginEmailInput.value.trim().toLowerCase();
    if (profile === null || email !== profile.email) {
      showMessage(accountMessage, "Профиль не найден", false);
      return;
    }
    isLoggedIn = true;
    loadBank();
    loginEmailInput.value = "";
    showMessage(accountMessage, "", true);
    renderAccount();
    showSection(accountSection, accountNavBtn);
  });

  logoutBtn.addEventListener("click", function () {
    isLoggedIn = false;
    isAdmin = false;
    bank = null;
    adminNavBtn.classList.add("hidden");
    showMessage(accountMessage, "", true);
    renderAccount();
    showSection(accountSection, accountNavBtn);
  });

  resetDataBtn.addEventListener("click", async function () {
    if (!confirm("Удалить учебные данные этого проекта?")) {
      return;
    }
    localStorage.removeItem(KEYS.profile);
    localStorage.removeItem(KEYS.catalog);
    localStorage.removeItem(KEYS.cart);
    localStorage.removeItem(KEYS.orders);
    localStorage.removeItem(KEYS.bank);
    localStorage.removeItem(KEYS.stages);
    profile = null;
    isLoggedIn = false;
    isAdmin = false;
    bank = null;
    cart = [];
    orders = [];
    stages = [];
    catalogData = null;
    products = [];
    dataError = false;
    selectedProduct = null;
    editingProductId = null;
    adminNavBtn.classList.add("hidden");
    regNameInput.value = "";
    regEmailInput.value = "";
    loginEmailInput.value = "";
    showMessage(accountMessage, "", true);
    renderAccount();
    await loadCatalog();
    if (catalogData !== null) {
      products = catalogData.products;
      refreshShop();
    }
    showMessage(resetMessage, "Учебные данные сброшены. Можно зарегистрироваться заново", true);
  });

  topUpForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!isLoggedIn || bank === null) {
      showMessage(topUpMessage, "Сначала войдите в личный кабинет", false);
      return;
    }
    let amount = readAmount(topUpInput);
    if (amount === null) {
      showMessage(topUpMessage, "Введите целое положительное число рублей", false);
      return;
    }
    let newDebit = bank.debitBalance + amount;
    if (!Number.isSafeInteger(newDebit)) {
      showMessage(topUpMessage, "Сумма слишком большая", false);
      return;
    }
    let transaction = createTransaction("TOP_UP", amount, 0, null, newDebit, bank.creditDebt);
    if (commitBank(buildBank(newDebit, bank.creditDebt, transaction), topUpMessage, "Пополнение выполнено")) {
      topUpInput.value = "";
    }
  });

  creditToDebitForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!isLoggedIn || bank === null) {
      showMessage(creditToDebitMessage, "Сначала войдите в личный кабинет", false);
      return;
    }
    let amount = readAmount(creditToDebitInput);
    if (amount === null) {
      showMessage(creditToDebitMessage, "Введите целое положительное число рублей", false);
      return;
    }
    let interest = Math.round(amount * 0.1);
    if (amount + interest > bank.creditLimit - bank.creditDebt) {
      showMessage(creditToDebitMessage, "Недостаточно доступного кредита с учётом процентов", false);
      return;
    }
    let newDebit = bank.debitBalance + amount;
    let newDebt = bank.creditDebt + amount + interest;
    if (!Number.isSafeInteger(newDebit) || !Number.isSafeInteger(newDebt)) {
      showMessage(creditToDebitMessage, "Сумма слишком большая", false);
      return;
    }
    let transaction = createTransaction("CREDIT_TO_DEBIT", amount, interest, null, newDebit, newDebt);
    if (commitBank(buildBank(newDebit, newDebt, transaction), creditToDebitMessage, "Перевод выполнен")) {
      creditToDebitInput.value = "";
    }
  });

  debitToCreditForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!isLoggedIn || bank === null) {
      showMessage(debitToCreditMessage, "Сначала войдите в личный кабинет", false);
      return;
    }
    let amount = readAmount(debitToCreditInput);
    if (amount === null) {
      showMessage(debitToCreditMessage, "Введите целое положительное число рублей", false);
      return;
    }
    if (bank.creditDebt === 0) {
      showMessage(debitToCreditMessage, "Задолженности нет", false);
      return;
    }
    if (amount > bank.creditDebt) {
      showMessage(debitToCreditMessage, "Сумма больше задолженности", false);
      return;
    }
    if (amount > bank.debitBalance) {
      showMessage(debitToCreditMessage, "Недостаточно средств на Debit", false);
      return;
    }
    let transaction = createTransaction("DEBIT_TO_CREDIT", amount, 0, null, bank.debitBalance - amount, bank.creditDebt - amount);
    if (commitBank(buildBank(bank.debitBalance - amount, bank.creditDebt - amount, transaction), debitToCreditMessage, "Погашение выполнено")) {
      debitToCreditInput.value = "";
    }
  });

  checkoutBtn.addEventListener("click", function () {
    if (cart.length === 0) {
      showMessage(cartMessage, "Добавьте товары в корзину", false);
      return;
    }
    if (!isLoggedIn || profile === null) {
      showMessage(cartMessage, "Сначала войдите в личный кабинет", false);
      return;
    }
    showMessage(cartMessage, "", true);
    recipientInput.value = profile.name;
    for (let i = 0; i < paymentInputs.length; i++) {
      paymentInputs[i].checked = false;
    }
    showMessage(checkoutMessage, "", true);
    renderCheckoutSummary();
    showSection(checkoutSection, cartNavBtn);
  });

  backToCartBtn.addEventListener("click", function () {
    showSection(cartSection, cartNavBtn);
  });

  checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!isLoggedIn || profile === null) {
      showMessage(checkoutMessage, "Сначала войдите в личный кабинет", false);
      return;
    }
    let state = getCartState();
    if (state.positions === 0) {
      showMessage(checkoutMessage, "Добавьте товары в корзину", false);
      return;
    }
    let recipient = recipientInput.value.trim();
    let address = addressInput.value.trim();
    let payment = document.querySelector('input[name="payment"]:checked');
    if (recipient.length < 2) {
      showMessage(checkoutMessage, "Имя получателя: минимум 2 символа", false);
      return;
    }
    if (address.length < 5) {
      showMessage(checkoutMessage, "Адрес доставки: минимум 5 символов", false);
      return;
    }
    if (payment === null) {
      showMessage(checkoutMessage, "Выберите способ оплаты", false);
      return;
    }
    if (state.blocked) {
      showMessage(checkoutMessage, "В корзине есть недоступный товар. Удалите позицию или восстановите товар", false);
      return;
    }
    let items = [];
    for (let i = 0; i < state.lines.length; i++) {
      let line = state.lines[i];
      items.push({
        productId: line.product.id,
        name: line.product.name,
        price: line.product.price,
        quantity: line.quantity
      });
    }
    let order = {
      id: nextOrderId(),
      createdAt: new Date().toISOString(),
      userEmail: profile.email,
      items: items,
      total: state.total,
      paymentMethod: payment.value,
      status: "DEMO_CREATED"
    };
    let newOrders = orders.concat([order]);
    if (!saveKey(KEYS.orders, newOrders)) {
      showMessage(checkoutMessage, "Не удалось сохранить заказ. Корзина не очищена", false);
      return;
    }
    orders = newOrders;
    cart = [];
    saveKey(KEYS.cart, cart);
    updateCart();
    renderAccount();
    renderHistory();
    refreshAdmin();
    showMessage(checkoutMessage, "", true);
    showSection(cartSection, cartNavBtn);
    showMessage(orderSuccess, "Заказ №" + order.id + ". Учебный заказ создан. Оплата не выполнялась", true);
  });

  applyBtn.addEventListener("click", function () {
    let search = searchInput.value.trim().toLowerCase();
    let minText = minPriceInput.value.trim();
    let maxText = maxPriceInput.value.trim();
    let min = null;
    let max = null;
    if (minText !== "") {
      min = Number(minText);
      if (!Number.isFinite(min) || min < 0) {
        showMessage(filterMessage, "Неверная минимальная цена", false);
        return;
      }
    }
    if (maxText !== "") {
      max = Number(maxText);
      if (!Number.isFinite(max) || max < 0) {
        showMessage(filterMessage, "Неверная максимальная цена", false);
        return;
      }
    }
    if (min !== null && max !== null && min > max) {
      showMessage(filterMessage, "Минимальная цена больше максимальной", false);
      return;
    }
    searchQuery = search;
    minPrice = min;
    maxPrice = max;
    showMessage(filterMessage, "", true);
    updateCatalog();
  });

  resetBtn.addEventListener("click", function () {
    searchInput.value = "";
    minPriceInput.value = "";
    maxPriceInput.value = "";
    searchQuery = "";
    minPrice = null;
    maxPrice = null;
    selectedCategory = "Все товары";
    sortDirection = "";
    for (let i = 0; i < sortButtons.length; i++) {
      sortButtons[i].classList.remove("active");
    }
    renderCategoryButtons();
    showMessage(filterMessage, "", true);
    updateCatalog();
  });

  ascBtn.addEventListener("click", function () {
    sortDirection = "asc";
    setActiveButton(sortButtons, ascBtn);
    updateCatalog();
  });

  descBtn.addEventListener("click", function () {
    sortDirection = "desc";
    setActiveButton(sortButtons, descBtn);
    updateCatalog();
  });

  detailsBtn.addEventListener("click", function () {
    let id = Number(idInput.value.trim());
    let product = findProductById(id);
    if (product === null) {
      selectedProduct = null;
      productInfo.textContent = "Товар не выбран";
      showMessage(detailsMessage, "Товар с таким ID не найден", false);
      return;
    }
    selectedProduct = product;
    let text = "ID " + product.id + " | " + product.name + " | " + product.category + " | " + formatMoney(product.price);
    if (product.isArchived) {
      text += "\nСостояние: архив, покупка недоступна";
    }
    productInfo.textContent = text;
    showMessage(detailsMessage, "", true);
  });

  addBtn.addEventListener("click", function () {
    if (selectedProduct === null) {
      showMessage(detailsMessage, "Сначала выберите товар через «Подробнее»", false);
      return;
    }
    let current = findProductById(selectedProduct.id);
    if (current === null) {
      showMessage(detailsMessage, "Товар больше не существует", false);
      return;
    }
    if (current.isArchived) {
      showMessage(detailsMessage, "Товар в архиве и недоступен для покупки", false);
      return;
    }
    let newCart = [];
    let found = false;
    for (let i = 0; i < cart.length; i++) {
      let item = cart[i];
      if (item.productId === current.id) {
        newCart.push({ productId: item.productId, quantity: item.quantity + 1 });
        found = true;
      } else {
        newCart.push({ productId: item.productId, quantity: item.quantity });
      }
    }
    if (!found) {
      newCart.push({ productId: current.id, quantity: 1 });
    }
    commitCart(newCart, detailsMessage, "Товар добавлен в корзину");
  });

  plusBtn.addEventListener("click", function () {
    changeQuantity(Number(cartIdInput.value.trim()), 1);
  });

  minusBtn.addEventListener("click", function () {
    changeQuantity(Number(cartIdInput.value.trim()), -1);
  });

  removeBtn.addEventListener("click", function () {
    let id = Number(cartIdInput.value.trim());
    if (findCartItem(id) === null) {
      showMessage(cartMessage, "Товара с таким ID нет в корзине", false);
      return;
    }
    let newCart = [];
    for (let i = 0; i < cart.length; i++) {
      if (cart[i].productId !== id) {
        newCart.push({ productId: cart[i].productId, quantity: cart[i].quantity });
      }
    }
    commitCart(newCart, cartMessage, "Позиция удалена");
  });

  clearBtn.addEventListener("click", function () {
    commitCart([], cartMessage, "");
  });

  productForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!isAdmin || catalogData === null) {
      showMessage(productFormMessage, "Включите режим администратора", false);
      return;
    }
    let name = productNameInput.value.trim();
    let category = productCategorySelect.value;
    let price = readAmount(productPriceInput);
    if (name.length < 2) {
      showMessage(productFormMessage, "Название: минимум 2 символа", false);
      return;
    }
    if (catalogData.categories.indexOf(category) === -1) {
      showMessage(productFormMessage, "Выберите существующую категорию", false);
      return;
    }
    if (price === null) {
      showMessage(productFormMessage, "Цена: целое положительное число рублей", false);
      return;
    }
    let list = [];
    let newNext = catalogData.nextProductId;
    let savedId = 0;
    if (editingProductId === null) {
      savedId = newNext;
      newNext = newNext + 1;
      for (let i = 0; i < products.length; i++) {
        list.push(copyProduct(products[i]));
      }
      list.push({ id: savedId, name: name, category: category, price: price, isArchived: false });
    } else {
      let found = false;
      for (let i = 0; i < products.length; i++) {
        let copy = copyProduct(products[i]);
        if (copy.id === editingProductId) {
          copy.name = name;
          copy.category = category;
          copy.price = price;
          savedId = copy.id;
          found = true;
        }
        list.push(copy);
      }
      if (!found) {
        showMessage(productFormMessage, "Товар с таким ID не найден", false);
        return;
      }
    }
    let newCatalog = { products: list, categories: catalogData.categories, nextProductId: newNext };
    let note = "Товар сохранён";
    if (findCartItem(savedId) !== null) {
      note = "Товар сохранён. Цена в корзине пересчитана по каталогу";
    }
    if (commitCatalog(newCatalog, productFormMessage, note)) {
      editingProductId = null;
      productFormTitle.textContent = "Новый товар";
      productNameInput.value = "";
      productPriceInput.value = "";
    }
  });

  productFormResetBtn.addEventListener("click", function () {
    editingProductId = null;
    productFormTitle.textContent = "Новый товар";
    productNameInput.value = "";
    productPriceInput.value = "";
    showMessage(productFormMessage, "", true);
  });

  categoryAddForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!isAdmin || catalogData === null) {
      showMessage(categoryAddMessage, "Включите режим администратора", false);
      return;
    }
    let name = categoryAddInput.value.trim();
    if (name.length < 2) {
      showMessage(categoryAddMessage, "Название: минимум 2 символа", false);
      return;
    }
    for (let i = 0; i < catalogData.categories.length; i++) {
      if (catalogData.categories[i].toLowerCase() === name.toLowerCase()) {
        showMessage(categoryAddMessage, "Такая категория уже есть", false);
        return;
      }
    }
    let newCatalog = {
      products: catalogData.products,
      categories: catalogData.categories.concat([name]),
      nextProductId: catalogData.nextProductId
    };
    if (commitCatalog(newCatalog, categoryAddMessage, "Категория добавлена")) {
      categoryAddInput.value = "";
    }
  });

  categoryRenameForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!isAdmin || catalogData === null) {
      showMessage(categoryRenameMessage, "Включите режим администратора", false);
      return;
    }
    let oldName = renameCategorySelect.value;
    let newName = renameCategoryInput.value.trim();
    if (newName.length < 2) {
      showMessage(categoryRenameMessage, "Название: минимум 2 символа", false);
      return;
    }
    if (catalogData.categories.indexOf(oldName) === -1) {
      showMessage(categoryRenameMessage, "Категория не найдена", false);
      return;
    }
    for (let i = 0; i < catalogData.categories.length; i++) {
      if (catalogData.categories[i] !== oldName && catalogData.categories[i].toLowerCase() === newName.toLowerCase()) {
        showMessage(categoryRenameMessage, "Такая категория уже есть", false);
        return;
      }
    }
    let categories = [];
    for (let i = 0; i < catalogData.categories.length; i++) {
      if (catalogData.categories[i] === oldName) {
        categories.push(newName);
      } else {
        categories.push(catalogData.categories[i]);
      }
    }
    let list = [];
    for (let i = 0; i < products.length; i++) {
      let copy = copyProduct(products[i]);
      if (copy.category === oldName) {
        copy.category = newName;
      }
      list.push(copy);
    }
    if (selectedCategory === oldName) {
      selectedCategory = newName;
    }
    let newCatalog = { products: list, categories: categories, nextProductId: catalogData.nextProductId };
    if (commitCatalog(newCatalog, categoryRenameMessage, "Категория переименована, товары обновлены")) {
      renameCategoryInput.value = "";
    }
  });
}

async function start() {
  loadData();
  renderAccount();
  catalog.textContent = "Загрузка товаров...";
  cartList.textContent = "Загрузка корзины...";
  await loadCatalog();
  if (catalogData !== null) {
    products = catalogData.products;
    refreshShop();
  } else {
    renderCategoryButtons();
    renderCategoryOptions();
    cartList.textContent = "Корзина недоступна: каталог не загружен";
    updateHeader();
  }
}

function showBootError(error) {
  let box = document.querySelector("#catalog");
  let host = document.querySelector(".container");
  if (host === null) {
    host = document.body;
  }
  if (box === null) {
    box = document.createElement("div");
    box.className = "panel";
    host.appendChild(box);
  }
  box.textContent = "Ошибка запуска: " + error.message + ". Замените index.html и script.js целиком файлами одной версии.";
}

try {
  bindEvents();
  start().catch(showBootError);
} catch (error) {
  showBootError(error);
}

window.addEventListener("load", function () {
  initGoogleLogin();
});