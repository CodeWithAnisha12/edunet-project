const menuCards = [...document.querySelectorAll(".menu-card")];
const filterButtons = [...document.querySelectorAll(".filter-button")];
const cart = new Map();
const cartCount = document.querySelector("#cart-count");
const cartDialog = document.querySelector("#cart-dialog");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartFooter = document.querySelector("#cart-footer");
const cartTotal = document.querySelector("#cart-total");
const toast = document.querySelector("#toast");
let toastTimeout;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
        toast.classList.remove("is-visible");
    }, 2200);
}

function updateCart() {
    const items = [...cart.values()];
    const itemCount = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

    cartCount.textContent = itemCount;
    cartItems.replaceChildren();
    cartEmpty.hidden = items.length > 0;
    cartFooter.hidden = items.length === 0;
    cartTotal.textContent = `$${subtotal.toFixed(2)}`;

    items.forEach((item) => {
        const row = document.createElement("div");
        row.className = "cart-row";

        const name = document.createElement("span");
        name.className = "cart-row-name";
        name.textContent = item.name;

        const price = document.createElement("span");
        price.className = "cart-row-price";
        price.textContent = `$${(item.price * item.quantity).toFixed(2)}`;

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.dataset.cartAction = "decrease";
        decrease.dataset.id = item.id;
        decrease.setAttribute("aria-label", `Remove one ${item.name}`);
        decrease.textContent = "−";

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const increase = document.createElement("button");
        increase.type = "button";
        increase.dataset.cartAction = "increase";
        increase.dataset.id = item.id;
        increase.setAttribute("aria-label", `Add one ${item.name}`);
        increase.textContent = "+";

        controls.append(decrease, quantity, increase);
        row.append(name, price, controls);
        cartItems.append(row);
    });
}

function addToCart(card) {
    const id = card.dataset.id;
    const existing = cart.get(id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.set(id, {
            id,
            name: card.dataset.name,
            price: Number(card.dataset.price),
            quantity: 1
        });
    }

    updateCart();
    showToast(`${card.dataset.name} added to your order`);
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        filterButtons.forEach((filterButton) => {
            const isActive = filterButton === button;
            filterButton.classList.toggle("is-active", isActive);
            filterButton.setAttribute("aria-pressed", String(isActive));
        });

        menuCards.forEach((card) => {
            card.hidden = filter !== "all" && card.dataset.category !== filter;
        });
    });
});

document.querySelector("#menu-grid").addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add]");
    if (addButton) {
        addToCart(addButton.closest(".menu-card"));
    }
});

document.querySelector("#open-cart").addEventListener("click", () => {
    cartDialog.showModal();
});

document.querySelector("#close-cart").addEventListener("click", () => {
    cartDialog.close();
});

document.querySelector("#browse-menu").addEventListener("click", () => {
    cartDialog.close();
    document.querySelector("#menu").scrollIntoView({ behavior: "smooth" });
});

cartItems.addEventListener("click", (event) => {
    const control = event.target.closest("[data-cart-action]");
    if (!control) {
        return;
    }

    const item = cart.get(control.dataset.id);
    if (!item) {
        return;
    }

    if (control.dataset.cartAction === "increase") {
        item.quantity += 1;
    } else if (item.quantity > 1) {
        item.quantity -= 1;
    } else {
        cart.delete(item.id);
    }

    updateCart();
});

document.querySelector("#checkout-button").addEventListener("click", () => {
    cart.clear();
    updateCart();
    cartDialog.close();
    showToast("Thanks! Please place your order with us in person.");
});

const menuToggle = document.querySelector("#menu-toggle");
const siteNav = document.querySelector("#site-nav");

menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        siteNav.classList.remove("is-open");
    }
});

updateCart();
