function showPage(pageId) {
    const pages = document.querySelectorAll('.page');

    pages.forEach(page => {
        page.classList.add('hidden');
    });

    document.getElementById(pageId).classList.remove('hidden');
}
let cart = [];

function addToCart(name, price) {
    let item = cart.find(product => product.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    renderCart();
    alert("Товар добавлен в заказ!");
}

function renderCart() {
    const container = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    container.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        container.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>${item.price} ₽ × ${item.quantity}</span>

                <button onclick="changeQuantity(${index}, -1)">−</button>
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="removeItem(${index})">Удалить</button>
            </div>
        `;
    });

    totalElement.textContent = "Итого: " + total + " ₽";
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    renderCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    renderCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Корзина пуста!");
        return;
    }

    document.getElementById("checkout-form").classList.remove("hidden");
}

function confirmOrder() {
    const name = document.getElementById("customer-name").value;
    const phone = document.getElementById("customer-phone").value;

    if (name.trim() === "" || phone.trim() === "") {
        alert("Заполните все поля!");
        return;
    }

    alert("Спасибо за заказ, " + name + "! Мы скоро с вами свяжемся.");

    cart = [];
    renderCart();

    document.getElementById("customer-name").value = "";
    document.getElementById("customer-phone").value = "";
    document.getElementById("checkout-form").classList.add("hidden");
}
