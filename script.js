
// =====================================
// ROSE BOUTIQUE — GAME ENGINE
// =====================================

let money = 3000;
let level = 1;
let day = 1;
let served = 0;
let reputation = 100;
let shopSize = 1;

let shopName = "ROSE BOUTIQUE";
let sellerName = "София";
let employeeName = "Анна";
let employee = false;

let isOpen = false;
let dayStarted = false;
let dayLength = 420;
let dayRemaining = 420;
let dayTimer = null;
let customerTimer = null;
let employeeTimer = null;

let customers = [];
let customerId = 0;
let customerCount = 0;
let maxCustomers = 8;
let missedToday = 0;

let dailySpinUsed = false;
let spinning = false;
let activeFilter = "Все";
let currentCustomerId = null;
let currentQuestion = null;
let currentProduct = null;
let collection = [];
let unlockedProducts = [1,2,3,4,5,6];

const products = [
  {
    id:1,
    name:"Кардиган Cloud",
    category:"Кофты",
    price:750,
    emoji:"🧥",
    brand:"Rose Atelier",
    level:1,
    description:"Нежный трикотажный кардиган с пуговицами, мягкой фактурой и свободным силуэтом.",
    details:{
      length:"58 см",
      material:"Хлопковый трикотаж",
      color:"Пудрово-розовый",
      size:"S, M, L",
      fit:"Свободный"
    }
  },
  {
    id:2,
    name:"Свитер Blush",
    category:"Кофты",
    price:950,
    emoji:"🩷",
    brand:"Pink Mood",
    level:1,
    description:"Объёмный свитер с красивой вязкой, спущенным плечом и мягким воротником.",
    details:{
      length:"62 см",
      material:"Акрил и шерсть",
      color:"Молочно-розовый",
      size:"XS, S, M",
      fit:"Оверсайз"
    }
  },
  {
    id:3,
    name:"Топ Ballet",
    category:"Кофты",
    price:500,
    emoji:"🎀",
    brand:"Rose Atelier",
    level:1,
    description:"Женственный базовый топ с аккуратным вырезом и нежной отделкой.",
    details:{
      length:"42 см",
      material:"Хлопок",
      color:"Белый",
      size:"XS, S, M",
      fit:"Приталенный"
    }
  },
  {
    id:4,
    name:"Куртка Teddy",
    category:"Куртки",
    price:1800,
    emoji:"🧥",
    brand:"Cozy Studio",
    level:1,
    description:"Тёплая плюшевая куртка с воротником, карманами и фактурным материалом.",
    details:{
      length:"65 см",
      material:"Искусственный мех",
      color:"Бежевый",
      size:"S, M, L",
      fit:"Свободный"
    }
  },
  {
    id:5,
    name:"Пальто Elegance",
    category:"Куртки",
    price:2500,
    emoji:"🤎",
    brand:"Rose Atelier",
    level:2,
    description:"Элегантное пальто с поясом, широкими лацканами и выразительным силуэтом.",
    details:{
      length:"105 см",
      material:"Шерсть и полиэстер",
      color:"Карамельный",
      size:"S, M, L",
      fit:"Прямой"
    }
  },
  {
    id:6,
    name:"Брюки Latte",
    category:"Штаны",
    price:650,
    emoji:"👖",
    brand:"Pink Mood",
    level:1,
    description:"Прямые брюки с высокой посадкой, аккуратными стрелками и поясом.",
    details:{
      length:"102 см",
      material:"Костюмная ткань",
      color:"Молочный",
      size:"XS, S, M, L",
      fit:"Прямой"
    }
  },
  {
    id:7,
    name:"Джинсы Paris",
    category:"Штаны",
    price:850,
    emoji:"👖",
    brand:"Paris Girl",
    level:2,
    description:"Джинсы прямого кроя с высокой талией, декоративными швами и карманами.",
    details:{
      length:"108 см",
      material:"Деним",
      color:"Голубой",
      size:"XS, S, M, L",
      fit:"Прямой"
    }
  },
  {
    id:8,
    name:"Кофта Ribbon",
    category:"Кофты",
    price:1000,
    emoji:"🎀",
    brand:"Pink Mood",
    level:3,
    description:"Мягкая кофта с бантиками, объёмными рукавами и красивой фактурной вязкой.",
    details:{
      length:"55 см",
      material:"Вискоза и хлопок",
      color:"Пудровый",
      size:"S, M, L",
      fit:"Свободный"
    }
  },
  {
    id:9,
    name:"Куртка Paris Chic",
    category:"Куртки",
    price:3200,
    emoji:"🧥",
    brand:"Paris Girl",
    level:4,
    description:"Укороченная дизайнерская куртка с декоративными застёжками и подкладкой.",
    details:{
      length:"52 см",
      material:"Эко-кожа",
      color:"Шоколадный",
      size:"S, M, L",
      fit:"Укороченный"
    }
  },
  {
    id:10,
    name:"Брюки Velvet",
    category:"Штаны",
    price:1200,
    emoji:"🤎",
    brand:"Velvet Club",
    level:4,
    description:"Бархатистые широкие брюки с высокой талией и безупречной посадкой.",
    details:{
      length:"106 см",
      material:"Бархат",
      color:"Бордовый",
      size:"S, M, L",
      fit:"Широкий"
    }
  },
  {
    id:11,
    name:"Жакет Princess",
    category:"Кофты",
    price:1900,
    emoji:"👚",
    brand:"Velvet Club",
    level:5,
    description:"Структурированный жакет с золотистыми пуговицами и атласной подкладкой.",
    details:{
      length:"60 см",
      material:"Твид",
      color:"Кремовый",
      size:"S, M, L",
      fit:"Приталенный"
    }
  },
  {
    id:12,
    name:"Куртка Diamond",
    category:"Куртки",
    price:4500,
    emoji:"✨",
    brand:"Diamond House",
    level:6,
    description:"Эксклюзивная модель с изящной прострочкой и премиальной фурнитурой.",
    details:{
      length:"70 см",
      material:"Премиальная экокожа",
      color:"Чёрный",
      size:"S, M, L",
      fit:"Свободный"
    }
  },
  {
    id:13,
    name:"Брюки Monaco",
    category:"Штаны",
    price:1600,
    emoji:"👖",
    brand:"Diamond House",
    level:7,
    description:"Широкие дизайнерские брюки с двойными защипами.",
    details:{
      length:"110 см",
      material:"Шерстяная ткань",
      color:"Графитовый",
      size:"S, M, L",
      fit:"Широкий"
    }
  },
  {
    id:14,
    name:"Свитер Cashmere",
    category:"Кофты",
    price:2700,
    emoji:"🤍",
    brand:"Cashmere Club",
    level:8,
    description:"Премиальный кашемировый свитер с объёмными манжетами.",
    details:{
      length:"60 см",
      material:"Кашемир",
      color:"Молочный",
      size:"XS, S, M",
      fit:"Свободный"
    }
  }
];

const names = [
  "Алиса","Полина","Виктория","Милана","Ева",
  "Арина","София","Диана","Кира","Валерия",
  "Мария","Ангелина","Лиза","Анастасия"
];

const avatars = ["👩🏻","👩🏼","👩🏽","👩🏼‍🦰","👩🏻‍🦱","👩🏾","👸🏻","💁🏼‍♀️"];

const questionTypes = [
  {field:"length",text:"А какая длина у этой модели?"},
  {field:"material",text:"Из какого материала сделана вещь?"},
  {field:"color",text:"А какого цвета эта модель?"},
  {field:"size",text:"Какие размеры есть в наличии?"},
  {field:"fit",text:"Какой у неё фасон?"}
];

const brands = [
  "Chanel Dream",
  "Pink Mood",
  "Velvet Club",
  "Paris Girl",
  "Diamond House",
  "Rose Atelier"
];

const bonusClothes = [
  "Платье Rose",
  "Юбка Princess",
  "Блузка Pearl",
  "Кардиган Sweet"
];

function fmt(n) {
  return Math.floor(n).toLocaleString("ru-RU");
}

function updateUI() {
  document.getElementById("money").textContent = "₽ " + fmt(money);
  document.getElementById("level").textContent = level;
  document.getElementById("day").textContent = day;
  document.getElementById("served").textContent = served;
  document.getElementById("reputation").textContent = reputation + "%";
  document.getElementById("brandDisplay").textContent = shopName.toUpperCase();

  document.getElementById("queueCount").textContent =
    customers.filter(c => !c.done && !c.failed).length;

  const expansionCost = 5000 + (shopSize - 1) * 7000;
  document.getElementById("expansionPrice").textContent =
    "Стоимость: ₽ " + fmt(expansionCost);

  document.getElementById("hireBtn").textContent =
    employee ? "Уже нанят ✓" : "Нанять ♡";

  document.getElementById("hirePrice").textContent =
    employee ? "Помощник работает!" :
    level < 5 ? "Доступно с 5 уровня" : "Стоимость: ₽ 3 000";

  document.getElementById("employeeName").textContent =
    employee ? employeeName + " — ваш помощник" : "Ваш будущий помощник";

  document.getElementById("employeeText").textContent =
    employee ? "● Помогает покупателям" : "Доступно с 5 уровня";

  document.querySelector(".employee-lock").textContent =
    employee ? "✓" : "🔒";

  renderCustomers();
  renderProducts();
  renderCollection();
}

// =====================================
// НАСТРОЙКИ
// =====================================

function editNames() {
  openModal(`
    <h2>Настройки бутика ♡</h2>
    <p>Придумай название своему магазину и имя продавца.</p>

    <label>Название бутика</label>
    <input id="shopInput" value="${escapeHTML(shopName)}">

    <label>Имя продавца</label>
    <input id="sellerInput" value="${escapeHTML(sellerName)}">

    <button class="main-btn" onclick="saveNames()">Сохранить ♡</button>
  `);
}

function saveNames() {
  shopName = document.getElementById("shopInput").value.trim() || "ROSE BOUTIQUE";
  sellerName = document.getElementById("sellerInput").value.trim() || "София";
  updateUI();
  closeModal();
  notify("Настройки сохранены! ♡");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  }[char]));
}

// =====================================
// РАБОЧИЙ ДЕНЬ
// =====================================

function startDay() {
  if (isOpen || dayStarted) return;

  isOpen = true;
  dayStarted = true;
  missedToday = 0;
  customerCount = 0;
  customers = [];

  dayLength = level >= 5
    ? Math.min(600 + (level - 5) * 60, 900)
    : 420;

  dayRemaining = dayLength;
  maxCustomers = level <= 3 ? 7 + Math.floor(Math.random() * 2) :
    8 + (level - 3) * 3;

  document.getElementById("dayStatus").textContent = "● Магазин открыт";
  document.getElementById("startBtn").disabled = true;
  document.getElementById("startBtn").textContent = "Рабочий день идёт... ♡";

  document.getElementById("dayDescription").textContent =
    "Сегодня ожидается " + maxCustomers + " покупателей!";

  updateTimer();
  updateUI();

  addCustomer();

  customerTimer = setInterval(() => {
    if (isOpen && customerCount < maxCustomers) {
      addCustomer();
    }

    if (customerCount >= maxCustomers) {
      clearInterval(customerTimer);
    }
  }, Math.max(1000, dayLength * 1000 / maxCustomers));

  dayTimer = setInterval(() => {
    if (!isOpen) return;

    dayRemaining--;
    updateTimer();
    checkCustomerDeadlines();

    if (dayRemaining <= 0) {
      finishDay();
    }
  }, 1000);

  if (employee) {
    employeeTimer = setInterval(employeeWork, 60000);
  }

  notify("Бутик открыт! Встречай покупателей 🌸");
}

function updateTimer() {
  const min = Math.floor(dayRemaining / 60);
  const sec = dayRemaining % 60;

  document.getElementById("dayTimer").textContent =
    String(min).padStart(2,"0") + ":" +
    String(sec).padStart(2,"0");

  document.getElementById("dayProgress").style.width =
    ((dayLength - dayRemaining) / dayLength * 100) + "%";
}

function addCustomer() {
  if (!isOpen || customerCount >= maxCustomers) return;

  const available = products.filter(p =>
    unlockedProducts.includes(p.id) && p.level <= level
  );

  if (!available.length) return;

  customerCount++;

  const product = available[Math.floor(Math.random() * available.length)];

  const customer = {
    id: ++customerId,
    name: names[Math.floor(Math.random() * names.length)],
    avatar: avatars[Math.floor(Math.random() * avatars.length)],
    product: product,
    remaining: 240,
    done: false,
    failed: false,
    question: null
  };

  customers.push(customer);
  renderCustomers();

  notify("Новый покупатель: " + customer.name + " 🌷");
}

function checkCustomerDeadlines() {
  customers.forEach(c => {
    if (!c.done && !c.failed) {
      c.remaining--;

      if (c.remaining <= 0) {
        c.failed = true;
        missedToday++;
        reputation = Math.max(0, reputation - 3);
        notify(c.name + " ушёл, не дождавшись обслуживания 😔");
      }
    }
  });

  renderCustomers();
}

function renderCustomers() {
  const container = document.getElementById("customers");

  const active = customers.filter(c => !c.done && !c.failed);

  document.getElementById("queueCount").textContent = active.length;

  if (!active.length) {
    container.innerHTML = `
      <div class="empty-state">
        ${isOpen ? "Ждём следующих покупателей... 🌷" :
        "Покупатели появятся после открытия магазина ♡"}
      </div>`;
    return;
  }

  container.innerHTML = active.map(c => {
    const m = Math.floor(c.remaining / 60);
    const s = c.remaining % 60;

    return `
      <div class="customer-card">
        <div class="customer-avatar">${c.avatar}</div>
        <div class="customer-info">
          <strong>${escapeHTML(c.name)}</strong>
          <small>Хочу купить: ${escapeHTML(c.product.name)}</small>
          <small>Стоимость: ₽ ${fmt(c.product.price)}</small>
        </div>
        <div class="customer-time">
          ${m}:${String(s).padStart(2,"0")}
        </div>
        <button class="serve-btn" onclick="askCustomer(${c.id})">
          Ответить
        </button>
      </div>
    `;
  }).join("");
}

// =====================================
// ВОПРОСЫ ПОКУПАТЕЛЕЙ
// =====================================

function askCustomer(id) {
  if (!isOpen) {
    notify("Сначала открой бутик!");
    return;
  }

  const c = customers.find(x => x.id === id);

  if (!c || c.done || c.failed) return;

  currentCustomerId = id;

  if (!c.question) {
    const possibleQuestions = questionTypes.filter(q =>
      c.product.details[q.field]
    );

    c.question = possibleQuestions[
      Math.floor(Math.random() * possibleQuestions.length)
    ];
  }

  currentQuestion = c.question;
  currentProduct = c.product;

  openModal(`
    <span class="eyebrow">CUSTOMER SERVICE ♡</span>
    <h2>${escapeHTML(c.name)} спрашивает...</h2>

    <div class="customer-dialog">
      <div style="font-size:48px">${c.avatar}</div>
      <p class="dialog-text">«${currentQuestion.text}»</p>
    </div>

    <div class="question-product">
      <div class="question-product-icon">${c.product.emoji}</div>
      <div>
        <strong>${escapeHTML(c.product.name)}</strong>
        <small>${escapeHTML(c.product.brand)}</small>
      </div>
    </div>

    <p>Чтобы ответить покупателю, изучи карточку товара.</p>

    <button class="main-btn" onclick="showCustomerProduct()">
      Открыть карточку товара ♡
    </button>
  `);
}

function showCustomerProduct() {
  const p = currentProduct;
  const d = p.details;

  openModal(`
    <span class="eyebrow">PRODUCT INFORMATION</span>
    <h2>${escapeHTML(p.name)}</h2>

    <div class="big-product-image">${p.emoji}</div>

    <p>${escapeHTML(p.description)}</p>

    <div class="details-list">
      <div><span>📏 Длина</span><strong>${escapeHTML(d.length)}</strong></div>
      <div><span>🧵 Материал</span><strong>${escapeHTML(d.material)}</strong></div>
      <div><span>🎨 Цвет</span><strong>${escapeHTML(d.color)}</strong></div>
      <div><span>👗 Размеры</span><strong>${escapeHTML(d.size)}</strong></div>
      <div><span>♡ Посадка</span><strong>${escapeHTML(d.fit)}</strong></div>
      <div><span>🏷️ Бренд</span><strong>${escapeHTML(p.brand)}</strong></div>
    </div>

    <button class="main-btn" onclick="returnToAnswer()">
      Я изучила товар! Ответить ♡
    </button>
  `);
}

function returnToAnswer() {
  const c = customers.find(x => x.id === currentCustomerId);

  if (!c || c.done || c.failed) {
    closeModal();
    return;
  }

  const field = currentQuestion.field;
  const correct = currentProduct.details[field];

  const otherValues = products
    .filter(p => p.details[field] && p.id !== currentProduct.id)
    .map(p => p.details[field])
    .filter(v => v !== correct);

  const choices = [...new Set([correct, ...otherValues])]
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  if (!choices.includes(correct)) {
    choices[0] = correct;
  }

  choices.sort(() => Math.random() - 0.5);

  openModal(`
    <span class="eyebrow">YOUR ANSWER ♡</span>
    <h2>Что ответим покупателю?</h2>
    <p>«${currentQuestion.text}»</p>

    <div class="answer-options">
      ${choices.map((option, i) => `
        <button class="answer-option"
          onclick="checkCustomerAnswer(${i})">
          ${escapeHTML(option)}
        </button>
      `).join("")}
    </div>

    <button class="small-btn" onclick="showCustomerProduct()">
      Посмотреть карточку ещё раз
    </button>
  `);

  window.currentAnswerOptions = choices;
}

function checkCustomerAnswer(index) {
  const c = customers.find(x => x.id === currentCustomerId);

  if (!c || c.done || c.failed) {
    closeModal();
    return;
  }

  const answer = window.currentAnswerOptions[index];
  const correct = c.product.details[currentQuestion.field];

  if (answer === correct) {
    openModal(`
      <div class="result-screen">
        <div class="result-emoji">💗</div>
        <h2>Правильно!</h2>
        <p>${escapeHTML(c.name)}: «Спасибо! Вы мне очень помогли. Беру эту вещь!»</p>
        <button class="main-btn" onclick="completeSale()">
          Продать товар ♡
        </button>
      </div>
    `);
  } else {
    openModal(`
      <div class="result-screen">
        <div class="result-emoji">🥺</div>
        <h2>Неверный ответ</h2>
        <p>${escapeHTML(c.name)}: «Кажется, это не совсем так. Проверьте, пожалуйста!»</p>
        <button class="main-btn" onclick="returnToAnswer()">
          Попробовать ещё раз
        </button>
        <p class="small-hint">Покупатель пока ждёт. Не забывай о таймере!</p>
      </div>
    `);
  }
}

function completeSale() {
  const id = currentCustomerId;
  closeModal();
  serveCustomer(id);
}

function serveCustomer(id, automatic = false) {
  if (!isOpen) return;

  const c = customers.find(x => x.id === id);

  if (!c || c.done || c.failed) return;

  c.done = true;
  served++;

  money += c.product.price;
  reputation = Math.min(100, reputation + 1);

  updateUI();

  notify(
    (automatic ? employeeName + " обслужила " : sellerName + " обслужила ") +
    c.name + "! +₽" + fmt(c.product.price) + " ♡"
  );
}

// =====================================
// СОТРУДНИК
// =====================================

function employeeWork() {
  if (!isOpen || !employee) return;

  const c = customers.find(x => !x.done && !x.failed);

  if (c) {
    serveCustomer(c.id, true);
  }
}

function hireEmployee() {
  if (employee) {
    notify("У тебя уже есть помощник!");
    return;
  }

  if (level < 5) {
    notify("Сотрудника можно нанять с 5 уровня!");
    return;
  }

  if (money < 3000) {
    notify("Для найма нужно ₽ 3 000.");
    return;
  }

  money -= 3000;
  employee = true;

  updateUI();

  openModal(`
    <div class="result-screen">
      <div class="result-emoji">👩🏻‍💼</div>
      <h2>Встречай Анну!</h2>
      <p>Теперь Анна будет помогать тебе обслуживать покупателей автоматически — по одному каждую минуту рабочего дня.</p>
      <button class="main-btn" onclick="closeModal()">Добро пожаловать! ♡</button>
    </div>
  `);
}

// =====================================
// КОЛЕСО УДАЧИ
// =====================================

function spinWheel() {
  if (dailySpinUsed || spinning) return;

  dailySpinUsed = true;
  spinning = true;

  document.getElementById("spinBtn").disabled = true;

  const prize = Math.floor(Math.random() * 3);
  const wheel = document.getElementById("wheel");

  const rotations = 360 * 5 + [60,180,300][prize];

  wheel.style.transform = "rotate(" + rotations + "deg)";

  setTimeout(() => {
    spinning = false;

    let message = "";

    if (prize === 0) {
      money += 500;
      message = "Ты выиграла 500 рублей! 💰";
    } else if (prize === 1) {
      const brand = brands[Math.floor(Math.random() * brands.length)];

      if (!collection.includes(brand)) collection.push(brand);

      message = "Новый бренд: " + brand + "! ✨";
    } else {
      const item = bonusClothes[
        Math.floor(Math.random() * bonusClothes.length)
      ];

      collection.push(item);
      message = "Новая одежда: " + item + "! 👗";
    }

    updateUI();

    openModal(`
      <div class="result-screen">
        <div class="result-emoji">🎁</div>
        <h2>Поздравляем!</h2>
        <p>${escapeHTML(message)}</p>
        <button class="main-btn" onclick="closeModal()">Ура! ♡</button>
      </div>
    `);

    document.getElementById("wheelNote").textContent =
      "Следующее вращение — завтра ♡";

  }, 4100);
}

// =====================================
// КАТАЛОГ
// =====================================

function filterProducts(category, button) {
  activeFilter = category;

  document.querySelectorAll(".filter").forEach(b =>
    b.classList.remove("active")
  );

  button.classList.add("active");
  renderProducts();
}

function renderProducts() {
  const container = document.getElementById("products");

  const list = products.filter(p =>
    unlockedProducts.includes(p.id) &&
    p.level <= level &&
    (activeFilter === "Все" || p.category === activeFilter)
  );

  container.innerHTML = list.map(p => `
    <div class="product-card">
      <div class="product-image">
        <span>${escapeHTML(p.brand)}</span>
        ${p.emoji}
      </div>

      <div class="product-details">
        <strong>${escapeHTML(p.name)}</strong>
        <small>${escapeHTML(p.category)} · ${escapeHTML(p.brand)}</small>
        <small>${escapeHTML(p.description)}</small>
        <div class="product-price">₽ ${fmt(p.price)}</div>

        <button class="small-btn product-details-btn"
          onclick="showProductDetails(${p.id})">
          Характеристики
        </button>
      </div>
    </div>
  `).join("") || `
    <div class="empty-state">Пока нет одежды в этой категории ♡</div>
  `;
}

function showProductDetails(id) {
  const p = products.find(x => x.id === id);

  if (!p) return;

  currentProduct = p;

  const d = p.details;

  openModal(`
    <span class="eyebrow">FASHION COLLECTION</span>
    <h2>${escapeHTML(p.name)}</h2>
    <div class="big-product-image">${p.emoji}</div>
    <p>${escapeHTML(p.description)}</p>

    <div class="details-list">
      <div><span>📏 Длина</span><strong>${escapeHTML(d.length)}</strong></div>
      <div><span>🧵 Материал</span><strong>${escapeHTML(d.material)}</strong></div>
      <div><span>🎨 Цвет</span><strong>${escapeHTML(d.color)}</strong></div>
      <div><span>👗 Размеры</span><strong>${escapeHTML(d.size)}</strong></div>
      <div><span>♡ Посадка</span><strong>${escapeHTML(d.fit)}</strong></div>
      <div><span>🏷️ Бренд</span><strong>${escapeHTML(p.brand)}</strong></div>
    </div>

    <h3 style="margin-top:15px;color:#b86e8a">Цена: ₽ ${fmt(p.price)}</h3>
  `);
}

// =====================================
// ЗАКАЗЫ
// =====================================

function openOrders() {
  const list = products.filter(p =>
    !unlockedProducts.includes(p.id)
  );

  openModal(`
    <span class="eyebrow">EXCLUSIVE COLLECTION</span>
    <h2>Каталог заказов ♡</h2>
    <p>Покупай новые модели и пополняй ассортимент своего бутика!</p>

    ${list.map(p => `
      <div class="order-item">
        <div class="order-icon">${p.emoji}</div>
        <div>
          <strong>${escapeHTML(p.name)}</strong>
          <small>${escapeHTML(p.brand)} · ${escapeHTML(p.category)}</small>
          <small>Откроется на ${p.level} уровне</small>
          <small>Цена закупки: ₽ ${fmt(p.price * 2)}</small>
        </div>
        <button class="small-btn"
          ${level < p.level ? "disabled" : ""}
          onclick="buyProduct(${p.id})">
          Заказать
        </button>
      </div>
    `).join("")}
  `);
}

function buyProduct(id) {
  const p = products.find(x => x.id === id);

  if (!p || unlockedProducts.includes(id)) return;

  const cost = p.price * 2;

  if (level < p.level) {
    notify("Эта коллекция пока закрыта!");
    return;
  }

  if (money < cost) {
    notify("Недостаточно денег для заказа!");
    return;
  }

  money -= cost;
  unlockedProducts.push(id);

  if (!collection.includes(p.brand)) {
    collection.push(p.brand);
  }

  updateUI();
  openOrders();

  notify("Новая модель поступила в магазин! 👗");
}

// =====================================
// РАСШИРЕНИЕ
// =====================================

function expandShop() {
  const cost = 5000 + (shopSize - 1) * 7000;

  if (money < cost) {
    notify("Пока недостаточно денег 💗");
    return;
  }

  money -= cost;
  shopSize++;

  const newBrand = "Boutique Collection " + shopSize;

  collection.push(newBrand);

  updateUI();

  openModal(`
    <div class="result-screen">
      <div class="result-emoji">🏬</div>
      <h2>Бутик расширен!</h2>
      <p>Ты открыла новое пространство для своей модной империи.</p>
      <p>Новый бренд: ${escapeHTML(newBrand)}</p>
      <button class="main-btn" onclick="closeModal()">Ура! ♡</button>
    </div>
  `);
}

// =====================================
// КОЛЛЕКЦИЯ
// =====================================

function renderCollection() {
  const container = document.getElementById("collection");

  if (!collection.length) {
    container.innerHTML = `
      <span class="empty-state">Здесь появятся твои бренды ♡</span>
    `;
    return;
  }

  container.innerHTML = collection.map(item =>
    `<div class="collection-item">✧ ${escapeHTML(item)}</div>`
  ).join("");
}

// =====================================
// ЗАВЕРШЕНИЕ ДНЯ
// =====================================

function finishDay() {
  if (!isOpen) return;

  isOpen = false;

  clearInterval(dayTimer);
  clearInterval(customerTimer);
  clearInterval(employeeTimer);

  customers.forEach(c => {
    if (!c.done && !c.failed) {
      c.failed = true;
      missedToday++;
      reputation = Math.max(0, reputation - 3);
    }
  });

  document.getElementById("dayStatus").textContent = "● Магазин закрыт";
  document.getElementById("startBtn").disabled = false;
  document.getElementById("startBtn").textContent = "Начать следующий день ♡";

  day++;
  level++;

  const bonus = 300 + level * 100;
  money += bonus;

  dayStarted = false;
  dailySpinUsed = false;

  document.getElementById("spinBtn").disabled = false;
  document.getElementById("wheel").style.transform = "rotate(0deg)";
  document.getElementById("wheelNote").textContent =
    "Новое вращение уже доступно!";

  updateUI();

  const sold = customers.filter(c => c.done).length;

  openModal(`
    <div class="result-screen">
      <div class="result-emoji">🌸</div>
      <span class="eyebrow">DAILY REPORT</span>
      <h2>Рабочий день завершён!</h2>

      <div class="report">
        <p>Обслужено покупателей: <b>${sold}</b></p>
        <p>Не дождались: <b>${missedToday}</b></p>
        <p>Награда за день: <b>₽ ${fmt(bonus)}</b></p>
        <p>Новый уровень: <b>${level}</b></p>
      </div>

      <button class="main-btn" onclick="closeModal()">
        Продолжить ♡
      </button>
    </div>
  `);
}

// =====================================
// МОДАЛЬНЫЕ ОКНА И УВЕДОМЛЕНИЯ
// =====================================

function openModal(html) {
  document.getElementById("modalContent").innerHTML = html;
  document.getElementById("modal").classList.add("show");
}

function closeModal() {
  document.getElementById("modal").classList.remove("show");
}

function notify(message) {
  let toast = document.getElementById("toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";

    toast.style.cssText = `
      position:fixed;
      bottom:25px;
      left:50%;
      transform:translateX(-50%);
      background:#a96e84;
      color:white;
      padding:13px 22px;
      border-radius:30px;
      font-size:12px;
      z-index:30;
      box-shadow:0 5px 20px #0002;
      text-align:center;
      max-width:90%;
      transition:opacity .2s;
    `;

    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.style.opacity = "1";

  clearTimeout(toast.hideTimer);

  toast.hideTimer = setTimeout(() => {
    toast.style.opacity = "0";
  }, 2500);
}

// =====================================
// ЗАПУСК
// =====================================

updateUI();
