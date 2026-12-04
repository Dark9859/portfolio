
const shoes = [
    {
        name: "Nike Air Force 1",
        price: 7990,
        category: "sport",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        name: "Adidas Superstar",
        price: 6139,
        category: "men",
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600"
    },
    {
        name: "Белые женские кеды",
        price: 1852,
        category: "women",
        image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600"
    },
    {
        name: "Skechers Sneakers",
        price: 3218,
        category: "sport",
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600"
    },
    {
        name: "Armani Exchange",
        price: 2760,
        category: "men",
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600"
    },
    {
        name: "Женские туфли",
        price: 5190,
        category: "women",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600"
    },
    {
        name: "Reebok Classic",
        price: 4486,
        category: "sport",
        image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600"
    },
    {
        name: "Vans Sneakers",
        price: 5037,
        category: "men",
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600"
    },
    {
        name: "Adidas женские",
        price: 4800,
        category: "women",
        image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600"
    }
];

let cart = [];
let activeCategory = "all";

function displayProducts(items) {
    const container = document.getElementById("products");
    container.innerHTML = "";

    if (items.length === 0) {
        container.innerHTML = "<h3>Товары не найдены</h3>";
        return;
    }

    items.forEach(shoe => {
        const index = shoes.indexOf(shoe);

        container.innerHTML += `
            <div class="product">
                <img src="${shoe.image}" alt="${shoe.name}"
                     onerror="this.src='https://placehold.co/600x400?text=Shoes'">

                <div class="product-info">
                    <h3>${shoe.name}</h3>
                    <p class="price">${shoe.price.toLocaleString("ru-RU")} сом</p>
                    <button onclick="addToCart(${index})">
                        🛒 Добавить в корзину
                    </button>
                </div>
            </div>
        `;
    });
}

function addToCart(index) {
    cart.push(shoes[index]);
    updateCart();
    alert("Товар добавлен в корзину!");
}

function updateCart() {
    document.getElementById("cart-count").textContent = cart.length;

    const items = document.getElementById("cart-items");
    items.innerHTML = "";

    let total = 0;

    cart.forEach((shoe, index) => {
        total += shoe.price;

        items.innerHTML += `
            <div class="cart-item">
                <span>${shoe.name} — ${shoe.price} сом</span>
                <button onclick="removeFromCart(${index})">
                    ❌
                </button>
            </div>
        `;
    });

    document.getElementById("total").textContent =
        total.toLocaleString("ru-RU");
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function showCart() {
    document.getElementById("cart-modal").style.display = "flex";
}

function closeCart() {
    document.getElementById("cart-modal").style.display = "none";
}

function filterProducts(category) {
    activeCategory = category;
    searchProducts();
}

function searchProducts() {
    const value = document.getElementById("search")
        .value.toLowerCase();

    let filtered = shoes.filter(shoe => {
        const matchesCategory =
            activeCategory === "all" ||
            shoe.category === activeCategory;

        const matchesSearch =
            shoe.name.toLowerCase().includes(value);

        return matchesCategory && matchesSearch;
    });

    displayProducts(filtered);
}

function orderProducts() {
    if (cart.length === 0) {
        alert("Сначала добавьте товары в корзину!");
        return;
    }

    let message = "Здравствуйте! Хочу заказать обувь:\n\n";

    let total = 0;

    cart.forEach(shoe => {
        message += shoe.name + " — " + shoe.price + " сом\n";
        total += shoe.price;
    });

    message += "\nИтого: " + total + " сом";
    message += "\nМой магазин STEP STYLE";

    const url =
        "https://wa.me/996552025250?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank");
}

displayProducts(shoes);
updateCart();

       