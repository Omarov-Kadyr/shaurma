const cart = {};
function updateCart() {
	const count = Object.values(cart).reduce((a, b) => a + b.qty, 0),
		total = Object.values(cart).reduce((a, b) => a + b.qty * b.price, 0);
	document.getElementById("cartCount").textContent =
		count + " · " + total + " ₽";
	const lines = Object.entries(cart).filter(([n, v]) => v.qty > 0);
	document.body.classList.toggle("has-cart", lines.length > 0);
	document
		.getElementById("miniCart")
		.classList.toggle("visible", lines.length > 0);
	document.getElementById("miniCount").textContent =
		count + " " + (count === 1 ? "блюдо" : count < 5 ? "блюда" : "блюд");
	document.getElementById("miniTotal").textContent = total + " ₽";
	const photos = {
		"Классика Хребта": "photo-1561651823-34feb02250e4",
		"Огненная тропа": "photo-1529006557810-274b9b2fc783",
		"Зелёный склон": "photo-1626700051175-6818013e1d4f",
		"Калмыцкий чай": "photo-1571934811356-5cc061b6821f",
		"Чай с чабрецом": "photo-1544787219-7f47ccb76574",
		"Кофе по-восточному": "photo-1509042239860-f550ce710b93",
		Капучино: "photo-1570968915860-54d5c301fa9f",
	};
	document.getElementById("miniCartItems").innerHTML = lines
		.map(
			([n, v]) =>
				'<div class="mini-item"><img src="https://images.unsplash.com/' +
				photos[n] +
				'?auto=format&amp;fit=crop&amp;w=100&amp;h=100&amp;q=75" alt=""><div class="mini-item-info"><b>' +
				n +
				"</b><small>" +
				v.qty +
				" × " +
				v.price +
				' ₽</small></div><div class="mini-quantity"><button aria-label="Убрать одну порцию" onclick="changeQty(\'' +
				n +
				"',-1)\">−</button><span>" +
				v.qty +
				'</span><button aria-label="Добавить одну порцию" onclick="changeQty(\'' +
				n +
				"',1)\">+</button></div></div>",
		)
		.join("");
	document.getElementById("cartItems").innerHTML = lines.length
		? lines
				.map(
					([n, v]) =>
						'<div class="cart-line"><span>' +
						n +
						" · " +
						v.price +
						' ₽</span><div class="quantity"><button onclick="changeQty(\'' +
						n +
						"',-1)\">−</button><b>" +
						v.qty +
						"</b><button onclick=\"changeQty('" +
						n +
						"',1)\">+</button></div></div>",
				)
				.join("")
		: '<div class="empty">Корзина пока пуста. Выбери что-нибудь из меню.</div>';
	document.getElementById("cartSummary").innerHTML = lines.length
		? '<div class="total"><span>Итого</span><span>' +
			total +
			" ₽</span></div>"
		: "";
}
function addToCart(name, price) {
	if (!cart[name]) cart[name] = { price, qty: 0 };
	cart[name].qty++;
	updateCart();
	showToast(name + " добавлено в корзину");
}
function showToast(message) {
	const toast = document.getElementById("cartToast");
	toast.textContent = message;
	toast.classList.add("visible");
	clearTimeout(window.cartToastTimer);
	window.cartToastTimer = setTimeout(
		() => toast.classList.remove("visible"),
		1900,
	);
}
function changeQty(name, delta) {
	cart[name].qty += delta;
	if (cart[name].qty <= 0) delete cart[name];
	updateCart();
}
function openCart() {
	updateCart();
	document.getElementById("cartModal").classList.add("open");
}
function closeCart() {
	document.getElementById("cartModal").classList.remove("open");
}
function showCategory(type, button) {
	document
		.querySelectorAll(".category")
		.forEach((x) => x.classList.remove("active"));
	button.classList.add("active");
	document
		.querySelectorAll(".route-stop")
		.forEach((stop) => stop.classList.remove("is-selected"));
	document
		.querySelectorAll(".dish")
		.forEach(
			(card) =>
				(card.style.display =
					type === "all" || card.dataset.type === type ? "" : "none"),
		);
}
function selectRoute(type, stop) {
	const category = document.querySelector(
		`.category[data-category="${type}"]`,
	);
	showCategory(type, category);
	stop.classList.add("is-selected");
}
function sendOrder() {
	if (!Object.keys(cart).length) {
		alert("Добавь блюдо в корзину, чтобы продолжить.");
		return;
	}
	alert(
		"Корзина готова. Для реального приёма заказов подключите номер телефона или мессенджер.",
	);
}
document.addEventListener("keydown", (e) => {
	if (e.key === "Escape") closeCart();
});
updateCart();
