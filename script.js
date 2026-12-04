// Demo data, not connected to a real store.
const product = { name: "Refrigerador Samsung", price: 18499 };
const extras = [
  { name: "Filtro de agua compatible", price: 100, added: false },
  { name: "Protector de voltaje", price: 100, added: false },
  { name: "Accesorio de instalación", price: 100, added: false },
];
let quantity = 0;
const $ = (id) => document.getElementById(id);
const drawer = $("drawer");
const cart = $("cart");
const money = (value) =>
  value.toLocaleString("es-MX", { style: "currency", currency: "MXN" });
function getCount() {
  return quantity + extras.filter((item) => item.added).length;
}
function getTotal() {
  return (
    quantity * product.price +
    extras.reduce((sum, item) => sum + (item.added ? item.price : 0), 0)
  );
}
// Update all totals from the same cart state.
function updateCart() {
  const count = getCount();
  $("badge").textContent = count;
  $("quantity").textContent = quantity;
  $("count").textContent =
    `Subtotal para ${count} ${count === 1 ? "producto" : "productos"}`;
  $("total").textContent = money(getTotal());
}
// Create recommendation cards and attach one click listener per card.
extras.forEach((item) => {
  const card = document.createElement("article");
  card.className = "recommendation";
  card.innerHTML = `<div class="placeholder" aria-hidden="true"></div><div><p>${item.name}</p><strong>${money(item.price)}</strong><small>Recoger en tienda: <b>hoy</b><br>Entrega a domicilio: <b>10 Dic</b></small><button type="button">+ Agregar</button></div>`;
  const button = card.querySelector("button");
  button.setAttribute("aria-label", `Agregar ${item.name}`);
  button.addEventListener("click", () => {
    if (item.added) return;
    item.added = true;
    button.textContent = "✓ Agregado";
    button.setAttribute("aria-label", `${item.name} agregado`);
    button.disabled = true;
    updateCart();
  });
  $("recommendations").append(card);
});
$("add-main").addEventListener("click", () => {
  quantity++;
  updateCart();
  drawer.showModal();
});
$("close").addEventListener("click", () => drawer.close());
$("continue").addEventListener("click", () => drawer.close());
// Native dialog supports Escape and modal focus management.
drawer.addEventListener("click", (event) => {
  if (
    event.target === drawer &&
    event.clientX < drawer.getBoundingClientRect().left
  )
    drawer.close();
});
function showCart() {
  const list = $("cart-items");
  list.replaceChildren();
  const items = quantity
    ? [
        { name: product.name, price: product.price * quantity, quantity },
        ...extras
          .filter((item) => item.added)
          .map((item) => ({ ...item, quantity: 1 })),
      ]
    : [];
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.quantity} × ${item.name} — ${money(item.price)}`;
    list.append(li);
  });
  $("cart-total").textContent = `Subtotal: ${money(getTotal())}`;
  cart.showModal();
}
$("view-cart").addEventListener("click", () => {
  drawer.close();
  showCart();
});
$("cart-trigger").addEventListener("click", showCart);
$("back").addEventListener("click", () => cart.close());
updateCart();
