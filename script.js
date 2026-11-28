
const products = [
    {
        id: 1,
        name: "Цвинтарні таємниці",
        category: "Торти",
        price: 185,
        weight: "150 г",
        description: "Ніжний шоколадний чізкейк на хрусткій основі з печива, вкритий шоколадним ганашем та шоколадною крихтою.",
        image: "https://github.com/TaniaOlshevska/Charmed/blob/main/images/cake1.webp?raw=true"
    },
    {
        id: 2,
        name: "Павуча магія",
        category: "Тістечка",
        price: 75,
        weight: "35 г / шт.",
        description: "Вишукані мигдальні макарони з ніжною шоколадною начинкою, хрусткою оболонкою та золотистим декором у вигляді павучків.",
        image: "https://github.com/TaniaOlshevska/Charmed/blob/main/images/pastries3.webp?raw=true"
    },
    {
        id: 3,
        name: "Кажанчики",
        category: "Печиво",
        price: 65,
        weight:"55 г / шт.",
        description:"Шоколадне печиво Oreo з ніжною кремовою начинкою, хрусткою текстурою та кумедним декором у вигляді оченят.",
        image: "https://github.com/TaniaOlshevska/Charmed/blob/main/images/cookie1.webp?raw=true"
    },
    {
        id: 4,
        name: "Шоко-черепки",
        category: "Шоколад",
        price: 95,
        weight:"80 г / шт.",
        description:"Ніжні шоколадні цукерки у формі черепів із насиченим какао-смаком, гладкою текстурою та витонченими деталями.",
        image: "https://github.com/TaniaOlshevska/Charmed/blob/main/images/chocolate1.webp?raw=true"
    },
    {
        id: 5,
        name: "Глінтвейн",
        category: "Напої",
        price: 145,
        weight:"250 мл / шт.",
        description:"Ароматний пряний напій із насиченим темним кольором, скибочками апельсина та лимона, зірочками бадьяну, паличкою кориці й ароматним кардамоном.",
        image: "https://github.com/TaniaOlshevska/Charmed/blob/main/images/drinks2.webp?raw=true"
    },
    {
        id: 6,
        name: "Очі мумії",
        category: "Тістечка",
        price: 110,
        weight:"95 г / шт.",
        description:"Щільний темний шоколадний брауні, загорнутий у хвилясті бинти з глазурі, пильно стежить за гостем цукровими очима.",
        image: "https://github.com/TaniaOlshevska/Charmed/blob/main/images/pastries1.webp?raw=true"
    },
    {
        id: 7,
        name: "Павутинка",
        category: "Печиво",
        price: 45,
        weight:"50 г / шт.",
        description:"Ніжне пісочне печиво, вкрите білою глазур’ю та темним шоколадом. Кожна половинка прикрашена витонченим візерунком павутинки з білої глазурі.",
        image: "https://github.com/TaniaOlshevska/Charmed/blob/main/images/cookie2.webp?raw=true"
    },
    {
        id: 8,
        name: "Бордова троянда",
        category: "Тістечка",
        price: 95,
        weight:"120 г / шт.",
        description:"Ніжний шоколадний капкейк із насиченим какао-смаком, прикрашений пишною бордовою шоколадною кремовою шапочкою.",
        image: "https://github.com/TaniaOlshevska/Charmed/blob/main/images/pastries2.webp?raw=true"
    },
    {
        id: 9,
        name: "Гарбузова магія",
        category: "Тістечка",
        price: 90,
        weight:"100 г / шт.",
        description:"Квадратні шматочки насиченого вологого шоколадного брауні з характерною хрусткою глянцевою скоринкою та їстівними помаранчевими гарбузиками.",
        image: "https://github.com/TaniaOlshevska/Charmed/blob/main/images/pastries4.webp?raw=true"
    },
    {
        id: 10,
        name: "Містичний сутінок",
        category: "Напої",
        price: 115,
        weight:"250 мл / шт.",
        description:"Освіжаючий авторський напій насиченого фіолетового відтінку на основі синього чаю анчан із додаванням льоду та яскравого соку лайма.",
        image: "https://github.com/TaniaOlshevska/Charmed/blob/main/images/drinks1.webp?raw=true"
    }
];

// Налаштування доставки
const DELIVERY_PRICE = 60;

// Завантаження кошика
let cart = JSON.parse(
    localStorage.getItem("charmedCart") || "[]"
);

// Елементи сторінки
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryCards = document.getElementById("categoryCards");
const sortSelect = document.getElementById("sortSelect");

// Активна категорія
let activeCategory = "all";

// Форматування ціни
function formatPrice(price) {
    return price.toLocaleString("uk-UA") + " ₴";
}

// Отримання суми товарів
function getSubtotal() {
    return cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);

        return sum + (product ? product.price * item.quantity : 0);
    }, 0);
}

// Перевірка способу отримання
function getDeliveryType() {
    return document.querySelector(
        'input[name="deliveryType"]:checked'
    ).value;
}

// Розрахунок доставки
function getDeliveryCost() {
    if (cart.length === 0) return 0;

    return getDeliveryType() === "delivery"
        ? DELIVERY_PRICE
        : 0;
}

// Загальна сума
function getTotal() {
    return getSubtotal() + getDeliveryCost();
}


// ======================================
// ВІДОБРАЖЕННЯ КАРТОК КАТЕГОРІЙ
// ======================================

function renderCategories() {

    const categories = [
        {
            name: "Усі десерти",
            value: "all",
            image: "https://github.com/TaniaOlshevska/Charmed/blob/main/images/pngimages/all-desserts.png?raw=true"
        },
        {
            name: "Торти",
            value: "Торти",
            image: "https://github.com/TaniaOlshevska/Charmed/blob/main/images/pngimages/cakes.png?raw=true"
        },
        {
            name: "Тістечка",
            value: "Тістечка",
            image: "https://github.com/TaniaOlshevska/Charmed/blob/main/images/pngimages/pastries.png?raw=true"
        },
        {
            name: "Печиво",
            value: "Печиво",
            image: "https://github.com/TaniaOlshevska/Charmed/blob/main/images/pngimages/cookies.png?raw=true"
        },
        {
            name: "Шоколад",
            value: "Шоколад",
            image: "https://github.com/TaniaOlshevska/Charmed/blob/main/images/pngimages/chocolate.png?raw=true"
        },
        {
            name: "Напої",
            value: "Напої",
            image: "https://github.com/TaniaOlshevska/Charmed/blob/main/images/pngimages/drinks.png?raw=true"
        }
        
    ];

    categoryCards.innerHTML = categories.map(category => `
        <article
            class="category-card ${
                activeCategory === category.value ? "active" : ""
            }"
            data-category="${category.value}"
        >
            <h3>${category.name}</h3>

            <img
                src="${category.image}"
                alt="${category.name}"
                loading="lazy"
            >
        </article>
    `).join("");
}


// ======================================
// ВИБІР КАТЕГОРІЇ
// ======================================

categoryCards.addEventListener("click", function(event) {

    const card = event.target.closest(".category-card");

    if (!card) return;

    activeCategory = card.dataset.category;

    renderCategories();
    renderProducts();
});


// ======================================
// ВІДОБРАЖЕННЯ МЕНЮ
// ======================================

function renderProducts() {

    const searchText = searchInput.value.toLowerCase().trim();
    const category = activeCategory;

    let filteredProducts = products.filter(product => {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchText);

        const matchesCategory =
            category === "all" ||
            product.category === category;

        return matchesSearch && matchesCategory;
    });

    // Сортування
    if (sortSelect.value === "asc") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sortSelect.value === "desc") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    // Відображення товарів
    productGrid.innerHTML = filteredProducts.map(product => `
        <article class="product-card">

            <img
                src="${product.image}"
                alt="${product.name}"
                class="product-image"
                loading="lazy"
            >

            <p class="product-category">
                ${product.category}
            </p>

            <h3>${product.name}</h3>

            <p class="product-description">
                ${product.description}
            </p>

            <p class="product-weight">
                ${product.weight}
            </p>

            <div class="product-bottom">

                <span class="price">
                    ${formatPrice(product.price)}
                </span>

                <button
                    class="add-button"
                    data-id="${product.id}"
                >
                    До кошика
                </button>

            </div>

        </article>
    `).join("");

    document.getElementById("emptyMessage").hidden =
        filteredProducts.length > 0;
}


// ======================================
// ДОДАВАННЯ ДО КОШИКА
// ======================================

function addToCart(id) {

    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            id: id,
            quantity: 1
        });
    }

    saveCart();
}


// ======================================
// ЗМІНА КІЛЬКОСТІ
// ======================================

function changeQuantity(id, change) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(id);
    } else {
        saveCart();
    }
}


// ======================================
// ВИДАЛЕННЯ ТОВАРУ
// ======================================

function removeFromCart(id) {

    cart = cart.filter(product => product.id !== id);

    saveCart();
}


// ======================================
// ЗБЕРЕЖЕННЯ КОШИКА
// ======================================

function saveCart() {

    localStorage.setItem(
        "charmedCart",
        JSON.stringify(cart)
    );

    renderCart();
}


// ======================================
// ВІДОБРАЖЕННЯ КОШИКА
// ======================================

function renderCart() {

    const cartItems = document.getElementById("cartItems");

    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const subtotal = getSubtotal();
    const delivery = getDeliveryCost();
    const total = subtotal + delivery;

    document.getElementById("cartCount").textContent = count;

    document.getElementById("cartSubtotal").textContent =
        formatPrice(subtotal);

    document.getElementById("cartDelivery").textContent =
        formatPrice(delivery);

    document.getElementById("cartTotal").textContent =
        formatPrice(total);

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="cart-empty">
                Твій кошик поки порожній.
            </p>
        `;

        return;
    }

    cartItems.innerHTML = cart.map(item => {

        const product = products.find(p => p.id === item.id);

        if (!product) return "";

        return `
            <div class="cart-item">

                <img src="${product.image}" alt="${product.name}">

                <div>
                    <h3>${product.name}</h3>

                    <p>${formatPrice(product.price)}</p>

                    <div class="quantity">

                        <button
                            data-action="minus"
                            data-id="${product.id}"
                        >−</button>

                        <span>${item.quantity}</span>

                        <button
                            data-action="plus"
                            data-id="${product.id}"
                        >+</button>

                    </div>
                </div>

                <button
                    class="remove-button"
                    data-action="remove"
                    data-id="${product.id}"
                >
                    Видалити
                </button>

            </div>
        `;

    }).join("");
}


// ======================================
// ВІДКРИТТЯ КОШИКА
// ======================================

function toggleCart(isOpen) {

    document.getElementById("cartPanel")
        .classList.toggle("open", isOpen);

    document.getElementById("overlay")
        .classList.toggle("active", isOpen);
}


// ======================================
// ВІДКРИТТЯ ФОРМИ
// ======================================

function openCheckout() {

    if (cart.length === 0) {
        alert("Спочатку додай десерти до кошика!");
        return;
    }

    toggleCart(false);

    document.getElementById("checkoutModal")
        .classList.add("active");

    updateCheckoutForm();
}


// ======================================
// ОНОВЛЕННЯ ФОРМИ
// ======================================

function updateCheckoutForm() {

    const deliveryType = getDeliveryType();

    const addressGroup =
        document.getElementById("addressGroup");

    const addressInput =
        document.getElementById("customerAddress");

    const delivery = deliveryType === "delivery";

    addressGroup.hidden = !delivery;
    addressInput.required = delivery;

    document.getElementById("formTotal").textContent =
        formatPrice(getTotal());

    renderCart();
}


// ======================================
// ЗМІНА СПОСОБУ ОТРИМАННЯ
// ======================================

document.querySelectorAll(
    'input[name="deliveryType"]'
).forEach(input => {

    input.addEventListener("change", updateCheckoutForm);

});


// ======================================
// ОБРОБНИКИ МЕНЮ
// ======================================

productGrid.addEventListener("click", function(event) {

    const button = event.target.closest(".add-button");

    if (button) {
        addToCart(Number(button.dataset.id));
    }

});

// Пошук
searchInput.addEventListener("input", renderProducts);

// Сортування
sortSelect.addEventListener("change", renderProducts);


// ======================================
// ОБРОБНИКИ КОШИКА
// ======================================
document.getElementById("cartItems").addEventListener(
    "click",
    function(event) {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const id = Number(button.dataset.id);
        const action = button.dataset.action;

        if (action === "plus") {
            changeQuantity(id, 1);
        }

        if (action === "minus") {
            changeQuantity(id, -1);
        }

        if (action === "remove") {
            removeFromCart(id);
        }

    }
);




// ======================================
// ВІДКРИТТЯ ТА ЗАКРИТТЯ
// ======================================

document.getElementById("cartToggle").addEventListener(
    "click",
    () => toggleCart(true)
);

document.getElementById("cartClose").addEventListener(
    "click",
    () => toggleCart(false)
);

document.getElementById("overlay").addEventListener(
    "click",
    () => toggleCart(false)
);


// ======================================
// ОФОРМЛЕННЯ ЗАМОВЛЕННЯ
// ======================================

document.getElementById("checkoutButton").addEventListener(
    "click",
    openCheckout
);


// ======================================
// ЗАКРИТТЯ ФОРМИ
// ======================================

document.getElementById("modalClose").addEventListener(
    "click",
    () => {
        document.getElementById("checkoutModal")
            .classList.remove("active");
    }
);



// ======================================
// ПІДТВЕРДЖЕННЯ ТА НАДСИЛАННЯ ЗАМОВЛЕННЯ
// ======================================

document.getElementById("checkoutForm").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        if (cart.length === 0) return;

        const submitButton = event.submitter;

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Надсилання...";
        }

        const name =
            document.getElementById("customerName").value.trim();

        const phone =
            document.getElementById("customerPhone").value.trim();

        const address =
            document.getElementById("customerAddress").value.trim();

        const comment =
            document.getElementById("orderComment").value.trim();

        const deliveryType = getDeliveryType();

        // Орієнтовний час приготування та доставки
        const estimatedMinutes =
            deliveryType === "delivery" ? 60 : 30;

        const estimatedDate = new Date(
            Date.now() + estimatedMinutes * 60 * 1000
        );

        const estimatedArrival = estimatedDate.toLocaleTimeString(
            "uk-UA",
            {
                hour: "2-digit",
                minute: "2-digit"
            }
        );

        // Формування списку товарів із фотографіями
        const orderProducts = cart.map(item => {

            const product = products.find(p => p.id === item.id);

            if (!product) return "";

            // Отримання повного URL фотографії
            const imageUrl = product.image;

            return `
                <table width="100%" cellpadding="0" cellspacing="0"
                    style="
                        background-color: #100D0E;
                        border: 1px solid #38272A;
                        margin-bottom: 12px;
                        border-collapse: collapse;
                    ">

                    <tr>

                        <td width="115" style="padding: 12px;">

                            <img
                                src="${imageUrl}"
                                alt="${product.name}"
                                width="100"
                                height="110"
                                style="
                                    display: block;
                                    width: 100px;
                                    height: 110px;
                                    object-fit: cover;
                                    border: 1px solid #38272A;
                                "
                            >

                        </td>

                        <td style="
                            padding: 12px;
                            font-family: Arial, sans-serif;
                            font-size: 13px;
                            line-height: 1.7;
                            color: #E5E5E5;
                        ">

                            <div style="
                                font-family: Georgia, serif;
                                font-size: 17px;
                                color: #E5E5E5;
                            ">
                                ${product.name}
                            </div>

                            <div style="color: #91898A;">
                                ${product.weight || ""}
                            </div>

                            <div style="
                                margin-top: 7px;
                                color: #FFB35D;
                                font-weight: bold;
                            ">
                                ${item.quantity} × ${formatPrice(product.price)}
                            </div>

                            <div style="color: #FFB35D;">
                                Разом:
                                ${formatPrice(product.price * item.quantity)}
                            </div>

                        </td>

                    </tr>

                </table>
            `;

        }).filter(Boolean).join("");

        const subtotal = getSubtotal();
        const delivery = getDeliveryCost();
        const total = getTotal();

        const deliveryLabel =
            deliveryType === "delivery"
                ? "Доставка"
                : "Самовивіз";

        // Дані замовлення
        const order = {
            id: Date.now(),
            name: name,
            phone: phone,
            address: deliveryType === "delivery"
                ? address
                : "Самовивіз",
            deliveryType: deliveryType,
            comment: comment,
            products: [...cart],
            subtotal: subtotal,
            delivery: delivery,
            total: total,
            date: new Date().toLocaleString("uk-UA"),
            estimatedArrival: estimatedArrival
        };

        try {

            // Надсилання листа через EmailJS
            await emailjs.send(
                "service_yx7obe8",
                "template_t4o5q7m",
                {
                    customer_name: name,
                    customer_phone: phone,
                    customer_address: order.address,
                    delivery_type: deliveryLabel,

                    // HTML-картки товарів із фотографіями
                    order_products: orderProducts,

                    order_subtotal: formatPrice(subtotal),
                    order_delivery: formatPrice(delivery),
                    order_total: formatPrice(total),

                    order_comment: comment || "Не вказано",

                    order_date: order.date,
                    order_id: order.id,

                    estimated_arrival:
                        `${estimatedArrival} (приблизно через ${estimatedMinutes} хв.)`
                }
            );

            // Збереження замовлення
            let orders = JSON.parse(
                localStorage.getItem("charmedOrders") || "[]"
            );

            orders.push(order);

            localStorage.setItem(
                "charmedOrders",
                JSON.stringify(orders)
            );

            // Очищення кошика
            cart = [];

            saveCart();

            document.getElementById("checkoutForm").reset();

            document.getElementById("checkoutModal")
                .classList.remove("active");

            // Повідомлення про успіх
            document.getElementById("successMessage").textContent =
                `Дякуємо, ${name}! Ваше замовлення прийнято. ` +
                `Орієнтовний час ${deliveryType === "delivery"
                    ? "доставки"
                    : "готовності замовлення"} — ${estimatedArrival}.`;

            document.getElementById("successModal")
                .classList.add("active");

        } catch (error) {

            console.error("Order EmailJS error:", error);

            alert(
                "Не вдалося надіслати замовлення. " +
                "Спробуйте ще раз."
            );

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Підтвердити замовлення";
            }

        }

    }
);


// ======================================
// ЗАКРИТТЯ УСПІШНОГО ЗАМОВЛЕННЯ
// ======================================

document.getElementById("successClose").addEventListener(
    "click",
    () => {
        document.getElementById("successModal")
            .classList.remove("active");
    }
);


// ======================================
// ПОЧАТКОВЕ ВІДОБРАЖЕННЯ
// ======================================

renderCategories();
renderProducts();
renderCart();


// ======================================
// ІНІЦІАЛІЗАЦІЯ EMAILJS
// ======================================

emailjs.init({
    publicKey: "05-UHcBgNnhFnN--G"
});

// ======================================
// ДОДАВАННЯ МУЗИКИ
// ======================================

const tracks = [
    {
        title: "Cemetery Drive",
        artist: "My Chemical Romance",
        image: "https://github.com/TaniaOlshevska/Charmed/blob/main/musictracks/TCFSR.webp?raw=true",
        audio: "https://github.com/TaniaOlshevska/Charmed/blob/main/music/BringMeToLife.mp3",
        description: "Three Cheers for Sweet Revenge is the second studio album by the American rock band My Chemical Romance, released on June 8, 2004, via Reprise Records. Produced by Howard Benson, the album blends emo, alternative rock, post-hardcore, pop-punk, and punk rock."
    },
    {
        title: "I Don't Wanna Be Me",
        artist: "Type O Negative",
        image: "https://github.com/TaniaOlshevska/Charmed/blob/main/musictracks/TON.webp?raw=true",
        audio: "https://github.com/TaniaOlshevska/Charmed/blob/main/music/JoinMeInDeath.mp3",
        description: "Life Is Killing Me is the sixth studio album by American gothic metal band Type O Negative, released on June 17, 2003, via Roadrunner Records. It was the band's final album on Roadrunner and their last to feature a drum machine."
    },
    {
        title: "Torture",
        artist: "Picture Me Broken",
        image: "https://github.com/TaniaOlshevska/Charmed/blob/main/musictracks/PMB.webp?raw=true",
        audio: "https://github.com/TaniaOlshevska/Charmed/blob/main/music/Torture.mp3",
        description: "Mannequins is a four-track EP by American rock band Picture Me Broken , released on December 18, 2012, through Standby Records. It blends alternative metal, post-hardcore, melodic metalcore, and hard rock, combining heavy guitar riffs, powerful drums and emotional piano melodies."
    },
    {
        title: "Bring Me To Life",
        artist: "Evanescense",
        image: "https://github.com/TaniaOlshevska/Charmed/blob/main/musictracks/eva.webp?raw=true",
        audio: "https://github.com/TaniaOlshevska/Charmed/blob/main/music/BringMeToLife.mp3",
        description: "Fallen is the debut studio album by American rock band Evanescence , released in 2003. Blending alternative rock, gothic rock, and nu metal, it combines haunting piano melodies, heavy guitar riffs, orchestral elements, and Amy Lee’s powerful, emotionally charged vocals."
    },
    {
        title: "Join Me In Death",
        artist: "HIM",
        image: "https://github.com/TaniaOlshevska/Charmed/blob/main/musictracks/HIM.webp?raw=true",
        audio: "https://github.com/TaniaOlshevska/Charmed/blob/main/music/JoinMeInDeath.mp3",
        description: "Razorblade Romance is a dark, melancholic journey through the beautiful yet destructive sides of love. Blending gothic rock, alternative rock and metal with atmospheric keyboards and heavy guitars."
    }
];

const musicContainer = document.getElementById("musicTracks");
const musicCounter = document.getElementById("musicCounter");
const musicDisc = document.getElementById("musicDisc");
const musicPlayer = document.querySelector(".music-player");

let currentTrack = 0;


// ======================================
// ВІДОБРАЖЕННЯ КОМПОЗИЦІЇ
// ======================================

function renderTracks() {

    const track = tracks[currentTrack];

    musicDisc.querySelector(".album-cover").src = track.image;

    musicContainer.innerHTML = `
        <div class="track">

            <div class="track-info">

                <h3>${track.title}</h3>

                <p>${track.artist}</p>

                <br>

                <p>${track.description}</p>

            </div>


            <div class="custom-player">

                <audio id="audioPlayer" preload="metadata">
                    <source src="${track.audio}" type="audio/mpeg">
                </audio>

                <button class="play-button" id="playButton">
                    <span id="playIcon">▶</span>
                </button>

                <span class="current-time" id="currentTime">0:00</span>

                <input
                    type="range"
                    class="progress-bar"
                    id="progressBar"
                    value="0"
                    min="0"
                    max="100"
                >

                <span class="duration" id="duration">0:00</span>

                <button class="volume-button" id="volumeButton">♪</button>

                <input
                    type="range"
                    class="volume-slider"
                    id="volumeSlider"
                    min="0"
                    max="1"
                    step="0.01"
                    value="1"
                >

            </div>

        </div>
    `;


    const audio = document.getElementById("audioPlayer");
    const playButton = document.getElementById("playButton");
    const playIcon = document.getElementById("playIcon");

    const progressBar = document.getElementById("progressBar");
    const currentTime = document.getElementById("currentTime");
    const duration = document.getElementById("duration");

    const volumeButton = document.getElementById("volumeButton");
    const volumeSlider = document.getElementById("volumeSlider");


    // Форматування часу

    function formatTime(time) {

        if (!Number.isFinite(time)) return "0:00";

        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);

        return `${minutes}:${String(seconds).padStart(2, "0")}`;

    }


    // Відтворення та пауза

    playButton.addEventListener("click", () => {

        if (audio.paused) {

            audio.play();

        } else {

            audio.pause();

        }

    });


    // Початок відтворення

    audio.addEventListener("play", () => {

        playIcon.textContent = "| |";

        musicDisc.classList.add("playing");

    });


    // Пауза

    audio.addEventListener("pause", () => {

        playIcon.textContent = "▶";

        musicDisc.classList.remove("playing");

    });


    // Завершення треку

    audio.addEventListener("ended", () => {

        playIcon.textContent = "▶";

        musicDisc.classList.remove("playing");

    });


    // Завантаження тривалості

    audio.addEventListener("loadedmetadata", () => {

        duration.textContent = formatTime(audio.duration);

    });


    // Оновлення часу

    audio.addEventListener("timeupdate", () => {

        currentTime.textContent = formatTime(audio.currentTime);

        if (Number.isFinite(audio.duration) && audio.duration > 0) {

            progressBar.value =
                (audio.currentTime / audio.duration) * 100;

        }

    });


    // Перемотування треку

    progressBar.addEventListener("input", () => {

        if (Number.isFinite(audio.duration) && audio.duration > 0) {

            audio.currentTime =
                (progressBar.value / 100) * audio.duration;

        }

    });


    // Регулювання гучності

    volumeSlider.addEventListener("input", () => {

        audio.volume = Number(volumeSlider.value);

        audio.muted = audio.volume === 0;

        volumeButton.textContent = audio.muted ? "×" : "♪";

    });


    // Вимкнення звуку

    volumeButton.addEventListener("click", () => {

        audio.muted = !audio.muted;

        volumeButton.textContent = audio.muted ? "×" : "♪";

    });

}


// ======================================
// АНІМАЦІЯ ПЕРЕМИКАННЯ ТРЕКІВ
// ======================================

let isChangingTrack = false;

function changeTrack(direction) {

    if (isChangingTrack) return;

    isChangingTrack = true;


    const exitClass = direction === "next"
        ? "is-exiting-next"
        : "is-exiting-prev";

    const enterClass = direction === "next"
        ? "is-entering-next"
        : "is-entering-prev";


    // Зникнення поточного треку

    musicPlayer.classList.add(exitClass);


    setTimeout(() => {

        // Зміна індексу композиції

        if (direction === "next") {

            currentTrack = (currentTrack + 1) % tracks.length;

        } else {

            currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;

        }


        // Відображення нового треку

        renderTracks();

        musicPlayer.classList.remove(exitClass);

        musicPlayer.classList.add(enterClass);


        // Завершення анімації появи

        setTimeout(() => {

            musicPlayer.classList.remove(enterClass);

            isChangingTrack = false;

        }, 450);

    }, 250);

}


// ======================================
// НАСТУПНА КОМПОЗИЦІЯ
// ======================================

document.getElementById("nextTrack").addEventListener("click", () => {

    changeTrack("next");

});


// ======================================
// ПОПЕРЕДНЯ КОМПОЗИЦІЯ
// ======================================

document.getElementById("prevTrack").addEventListener("click", () => {

    changeTrack("prev");

});


// ======================================
// ЗАБОРОНА ОДНОЧАСНОГО ВІДТВОРЕННЯ
// ======================================

musicContainer.addEventListener("play", function(event) {

    if (event.target.tagName === "AUDIO") {

        document.querySelectorAll(".music-tracks audio").forEach(audio => {

            if (audio !== event.target) {

                audio.pause();

            }

        });

    }

}, true);


// ======================================
// ПОЧАТКОВЕ ВІДОБРАЖЕННЯ МУЗИКИ
// ======================================

if (tracks.length > 0) {

    renderTracks();

}

// ======================================
// ФОРМА ПОРАД
// ======================================

const adviceForm = document.getElementById("adviceForm");

adviceForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const button = document.getElementById("adviceButton");
    const status = document.getElementById("adviceStatus");

    const name = document.getElementById("adviceName").value;
    const email = document.getElementById("adviceEmail").value;
    const message = document.getElementById("adviceMessage").value;

    button.disabled = true;
    button.textContent = "Надсилання...";
    status.textContent = "";

    try {

        await emailjs.send(
            "service_yx7obe8",
            "template_nve8g2o",
            {
                from_name: name,
                reply_to: email,
                message: message
            }
        );

        status.textContent = "Дякуємо! Вашу пораду надіслано 💜";
        adviceForm.reset();

    } catch (error) {

        console.error("EmailJS error:", error);

        status.textContent = "Помилка: " +
            (error.text || error.message || "Невідома помилка");

    }

    button.disabled = false;
    button.textContent = "Надіслати пораду";

});
