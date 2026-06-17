// ============================================================
//   GLOBAL SOFT — Головний JavaScript
// ============================================================


// ============================================================
//   ДАНІ ТОВАРІВ
// ============================================================

const PRODUCTS = [


  // ── OFFICE ─────────────────────────────────────────────────
  {
    id: 10, cat: 'office',
    name: 'Office 2024 Home & Business',
    image: 'images/office2024business.jpg',
    price: 8599, oldPrice: 8999,
    badge: '-20%', rating: 3,
    desc: 'Word, Excel, PowerPoint, OneNote — для дому та бізнесу.',
    specs: ['Версія: 2024', '1 ПК', 'Тип: Retail'],
  },
  {
    id: 11, cat: 'office',
    name: 'Office 2021 Pro Plus',
    image: 'images/office2021proplus.jpg',
    price: 2200, oldPrice: null,
    badge: 'NEW', rating: 2,
    desc: 'Повний Office 2021 Pro Plus для одного ПК без щомісячної плати.',
    specs: ['Версія: 2024', 'Тип: Professional', '1 ПК'],
  },
  {
    id: 12, cat: 'office',
    name: 'Office 365 Personal',
    image: 'images/Office365personal.png',
    price: 2999, oldPrice: null,
    badge: 'TOP', rating: 4,
    desc: 'Підписка на 1 рік. Завжди актуальна версія Office + 1 ТБ OneDrive.',
    specs: ['Підписка: 1 рік', '1 користувач', 'OneDrive 1TB'],
  },
  {
    id: 13, cat: 'office',
    name: 'Office 2024 Plus',
    image: 'images/office2024proplus.png',
    price: 5399, oldPrice: 5899,
    badge: '-20%', rating: 5,
    desc: 'Повний Office 2024 Pro Plus для одного ПК без щомісячної плати.',
    specs: ['Підписка: 1 рік', 'До 6 користувачів'],
  },
  {
    id: 14, cat: 'office',
    name: 'Office 2019 Pro Plus',
    image: 'images/office2019proplus.jpg',
    price: 4299, oldPrice: null,
    badge: '', rating: 4,
    desc: 'Повний Office 2019 Pro Plus для одного ПК без щомісячної плати.',
    specs: ['Версія: 2021', 'Тип: Retail', '1 ПК'],
  },
  {
    id: 15, cat: 'office',
    name: 'Access 2024 Plus',
    image: 'images/Access2024.png',
    price: 3499, oldPrice: null,
    badge: '', rating: 1,
    desc: 'Потужна СУБД для створення локальних баз даних.',
    specs: ['Версія: 2024', '1 ПК'],
  },

  // ── VISIO ──────────────────────────────────────────────────
  {
    id: 20, cat: 'visio',
    name: 'Visio 2019 Pro',
    image: 'images/Visio2019pro.jpg',
    price: 4999, oldPrice: null,
    badge: '', rating: 5,
    desc: 'Повний Visio 2019 Pro для одного ПК без щомісячної плати.',
    specs: ['Версія: 2019', 'Тип: Pro', '1 ПК'],
  },
  {
    id: 21, cat: 'visio',
    name: 'Visio Project 2019 Pro',
    image: 'images/Visio2019project.jpg',
    price: 8999, oldPrice: 9750,
    badge: '-13%', rating: 3,
    desc: 'Повний Visio Project 2019 Pro для одного ПК без щомісячної плати.',
    specs: ['Версія: 2019', 'Тип: Project Pro'],
  },
  {
    id: 22, cat: 'visio',
    name: 'Visio 2024 Pro',
    image: 'images/Visio2024pro.jpg',
    price: 23000, oldPrice: null,
    badge: 'NEW', rating: 4,
    desc: 'Повний Visio 2024 Pro для одного ПК без щомісячної плати.',
    specs: ['Версія: 2024', 'Тип: Pro'],
  },
  {
    id: 23, cat: 'visio',
    name: 'Visio Project 2024 Pro',
    image: 'images/Visio2024project.jpg',
    price: 46490, oldPrice: 50000,
    badge: 'TOP', rating: 2,
    desc: 'Повний Visio Project 2024 Pro для одного ПК без щомісячної плати.',
    specs: ['Версія: 2024', 'Тип: Project Pro'],
  },

  // ── PROJECT ────────────────────────────────────────────────
  {
    id: 30, cat: 'project',
    name: 'Project Professional 2024',
    image: 'images/Project2024prof.png',
    price: 5299, oldPrice: null,
    badge: 'NEW', rating: 5,
    desc: 'Управління складними проектами, ресурсами та командами.',
    specs: ['Версія: 2024', 'Тип: Professional'],
  },
  {
    id: 31, cat: 'project',
    name: 'Project Standard 2021',
    image: 'images/Projectstandard2021.png',
    price: 4199, oldPrice: 4800,
    badge: '-13%', rating: 4,
    desc: 'Планування та відстеження проектів без серверної інфраструктури.',
    specs: ['Версія: 2021', 'Тип: Standard'],
  },
  {
    id: 32, cat: 'project',
    name: 'Project Plan 1',
    image: 'images/Projectplan1.png',
    price: 999, oldPrice: null,
    badge: '', rating: 3,
    desc: 'Веб-орієнтована підписка для базового управління проектами.',
    specs: ['Підписка: 1 рік', 'Тільки веб'],
  },
  {
    id: 33, cat: 'project',
    name: 'Project Plan 3',
    image: 'images/Projectplan3.jpg',
    price: 2199, oldPrice: null,
    badge: '', rating: 4,
    desc: 'Повна підписка з десктопним клієнтом та розширеними звітами.',
    specs: ['Підписка: 1 рік', 'Десктоп + Веб'],
  },

  // ── SERVER ─────────────────────────────────────────────────
  {
    id: 40, cat: 'server',
    name: 'Windows Server 2022 Standard',
    image: 'images/Server2022standard.png',
    price: 34999, oldPrice: 40000,
    badge: '-15%', rating: 5,
    desc: 'Серверна ОС для середнього та великого бізнесу. До 2 ВМ включено.',
    specs: ['Тип: Standard', 'Ядер: 16', 'ВМ: 2'],
  },
  {
    id: 41, cat: 'server',
    name: 'Windows Server 2022 Datacenter',
    image: 'images/Server2022datacenter.png',
    price: 105990, oldPrice: null,
    badge: '', rating: 4,
    desc: 'Необмежена кількість ВМ. Для великих хмарних інфраструктур.',
    specs: ['Тип: Datacenter', 'ВМ: необмежено'],
  },
  {
    id: 42, cat: 'server',
    name: 'SQL Server 2022 Standard',
    image: 'images/SQLServer2022standard.png',
    price: 199999, oldPrice: null,
    badge: '', rating: 1,
    desc: 'Реляційна СУБД корпоративного рівня від Microsoft.',
    specs: ['Версія: 2022', 'Тип: Standard'],
  },
  {
    id: 43, cat: 'server',
    name: 'Exchange Server 2019',
    image: 'images/ExchangeServer2019.png',
    price: 9999, oldPrice: null,
    badge: '', rating: 4,
    desc: 'Корпоративний поштовий сервер з календарями та контактами.',
    specs: ['Версія: 2019', 'Тип: Standard'],
  },
  {
    id: 44, cat: 'server',
    name: 'SharePoint Server 2019',
    image: 'images/ShareServer2019.png',
    price: 299999, oldPrice: null,
    badge: '', rating: 2,
    desc: 'Платформа для корпоративного порталу та документообігу.',
    specs: ['Версія: 2019'],
  },
  
  // ── WINDOWS ────────────────────────────────────────────────
  {
    id: 1, cat: 'windows',
    name: 'Windows 11 Pro',
    image: 'images/Windows11pro.jpg',
    price: 1899, oldPrice: 2399,
    badge: '-17%', rating: 3,
    desc: 'Ліцензійна версія Windows 11 Pro. Підтримка BitLocker, Remote Desktop, Hyper-V.',
    specs: ['Версія: 22H2', 'Тип: Retail', 'Мова: UA/EN', 'Активація: онлайн'],
  },
  {
    id: 2, cat: 'windows',
    name: 'Windows 11 Home',
    image: 'images/Windows11home.jpg',
    price: 1500, oldPrice: null,
    badge: '', rating: 2,
    desc: 'Домашня версія Windows 11. Ідеальна для особистого використання.',
    specs: ['Версія: 22H2', 'Тип: OEM', 'Мова: UA/EN', 'Активація: онлайн'],
  },
  {
    id: 5, cat: 'windows',
    name: 'Windows 11 Education',
    image: 'images/Windows11education.jpg',
    price: 3899, oldPrice: null,
    badge: '', rating: 5,
    desc: 'Спеціальна версія для навчальних закладів з розширеними функціями.',
    specs: ['Тип: Education', 'Мова: UA/EN/Multi'],
  },
  {
    id: 6, cat: 'windows',
    name: 'Windows 11 Enterprise',
    image: 'images/Windows11enterprise.jpg',
    price: 4999, oldPrice: null,
    badge: '', rating: 3,
    desc: 'Корпоративна версія для великих організацій. Включає всі можливості Pro.',
    specs: ['Тип: Volume', 'Активація: KMS/MAK', 'Мова: Multi'],
  },  
  {
    id: 3, cat: 'windows',
    name: 'Windows 10 Pro',
    image: 'images/Windows10pro.jpg',
    price: 1799, oldPrice: 2200,
    badge: '-18%', rating: 5,
    desc: 'Стабільна та перевірена Windows 10 Pro з довгостроковою підтримкою.',
    specs: ['Версія: 22H2', 'Тип: Retail', 'Мова: UA/EN', 'Підтримка до 2025'],
  },
  {
    id: 4, cat: 'windows',
    name: 'Windows 10 Home',
    image: 'images/Windows10home.jpg',
    price: 1499, oldPrice: null,
    badge: '', rating: 4,
    desc: 'Базова версія Windows 10 для домашнього ПК.',
    specs: ['Версія: 22H2', 'Тип: OEM', 'Мова: UA/EN'],
  },

  // ── ANTIVIRUS ──────────────────────────────────────────────
  {
    id: 50, cat: 'antivirus',
    name: 'ESET NOD32 Antivirus',
    image: 'images/ESETNod32.jpg',
    price: 1299, oldPrice: 1099,
    badge: '-18%', rating: 3,
    desc: 'Легкий та потужний антивірус з мінімальним навантаженням на систему.',
    specs: ['Ліцензія: 1 рік', '1 ПК', 'Оновлення: автоматично'],
  },
  {
    id: 51, cat: 'antivirus',
    name: 'ESET Internet Security',
    image: 'images/ESETInternet.jpg',
    price: 799, oldPrice: null,
    badge: 'TOP', rating: 4,
    desc: 'Комплексний захист: антивірус, файрвол, захист банківських операцій.',
    specs: ['Ліцензія: 1 рік', 'До 3 ПК'],
  },
  {
    id: 52, cat: 'antivirus',
    name: 'Kaspersky Standard',
    image: 'images/Kasperskystandard.jpg',
    price: 450, oldPrice: 650,
    badge: '-19%', rating: 5,
    desc: 'Захист усіх пристроїв: ПК, Mac, Android, iOS.',
    specs: ['Ліцензія: 1 рік', 'До 5 пристроїв'],
  },
  {
    id: 53, cat: 'antivirus',
    name: 'Bitdefender Total Security',
    image: 'images/Bitdefender.png',
    price: 2200, oldPrice: null,
    badge: '', rating: 4,
    desc: 'Багаторівневий захист з нульовим впливом на продуктивність.',
    specs: ['Ліцензія: 1 рік', 'До 5 пристроїв'],
  },
  {
    id: 54, cat: 'antivirus',
    name: 'ESET Smart Security Premium',
    image: 'images/ESETSmart.jpg',
    price: 2099, oldPrice: null,
    badge: '', rating: 4,
    desc: 'Легкий та потужний антивірус з мінімальним навантаженням на телефон.',
    specs: ['Ліцензія: 1 рік', 'До 5 пристроїв', 'VPN включено'],
  },
  {
    id: 55, cat: 'antivirus',
    name: 'Avast Premium Security',
    image: 'images/AvastPrem.jpg',
    price: 120, oldPrice: 150,
    badge: '-22%', rating: 4,
    desc: 'Розширений захист від вірусів, шпигунів та хакерів.',
    specs: ['Ліцензія: 1 рік', '1 ПК'],
  },
  {
    id: 56, cat: 'antivirus',
    name: 'AVAST Ultimate Suite',
    image: 'images/AvastUltimate.jpg',
    price: 1099, oldPrice: 1299,
    badge: '-15%', rating: 2,
    desc: 'Розширений захист від вірусів, шпигунів та хакерів.',
    specs: ['Ліцензія: 1 рік', 'Необмежено пристроїв'],
  },
  {
    id: 57, cat: 'antivirus',
    name: 'Malwarebytes Premium',
    image: 'images/Malwarebytes.jpg',
    price: 300, oldPrice: null,
    badge: '', rating: 4,
    desc: 'Видалення шкідливого ПЗ, захист у реальному часі.',
    specs: ['Ліцензія: 1 рік', '1 ПК'],
  },

  // ── ADOBE ──────────────────────────────────────────────────
  {
    id: 60, cat: 'adobe',
    name: 'Adobe Creative Cloud',
    image: 'images/Adobecreative.jpg',
    price: 49999, oldPrice: 55000,
    badge: '-18%', rating: 5,
    desc: 'Весь пакет Adobe: Photoshop, Illustrator, Premiere, After Effects та ін.',
    specs: ['Підписка: 1 рік', 'Всі 20+ додатків', '100 ГБ хмари'],
  },
  {
    id: 61, cat: 'adobe',
    name: 'Adobe Photoshop 2024',
    image: 'images/Adobephotoshop.jpg',
    price: 4899, oldPrice: 6199,
    badge: '-21%', rating: 5,
    desc: 'Найпопулярніший редактор зображень у світі.',
    specs: ['Версія: 2024', 'Підписка: 1 рік'],
  },
  {
    id: 62, cat: 'adobe',
    name: 'Adobe Illustrator',
    image: 'images/AdobeIllustrator.png',
    price: 19999, oldPrice: null,
    badge: '', rating: 5,
    desc: 'Векторна графіка, логотипи, ілюстрації.',
    specs: ['Версія: 2024', 'Підписка: 1 рік'],
  },
  {
    id: 63, cat: 'adobe',
    name: 'Adobe Premiere Pro',
    image: 'images/Premierpro.jpg',
    price: 13999, oldPrice: null,
    badge: '', rating: 5,
    desc: 'Професійний відеомонтаж для кіно та YouTube.',
    specs: ['Версія: 2024', 'Підписка: 1 рік'],
  },
  {
    id: 64, cat: 'adobe',
    name: 'Adobe After Effects',
    image: 'images/Aftereffects.jpg',
    price: 2300, oldPrice: null,
    badge: '', rating: 4,
    desc: 'Візуальні ефекти та моушн-графіка.',
    specs: ['Версія: 2024', 'Підписка: 1 рік'],
  },
  {
    id: 65, cat: 'adobe',
    name: 'Adobe Acrobat Pro DC',
    image: 'images/Acrobatpro.jpg',
    price: 7999, oldPrice: 8999,
    badge: '-14%', rating: 4,
    desc: 'Редагування, підписання та конвертація PDF.',
    specs: ['Підписка: 1 рік'],
  },

  // ── UTILS ──────────────────────────────────────────────────
  {
    id: 70, cat: 'utils',
    name: 'WinRAR',
    image: 'images/Winrar.jpg',
    price: 299, oldPrice: null,
    badge: '', rating: 4,
    desc: 'Найпопулярніший архіватор. Підтримує RAR, ZIP, 7z та інші формати.',
    specs: ['Ліцензія: безстрокова', '1 ПК'],
  },
  {
    id: 71, cat: 'utils',
    name: 'CCleaner Professional',
    image: 'images/Ccleaner.jfif',
    price: 699, oldPrice: 899,
    badge: '-29%', rating: 4,
    desc: 'Очищення системи, реєстру та підвищення швидкодії ПК.',
    specs: ['Ліцензія: 1 рік', '1 ПК'],
  },
  {
    id: 72, cat: 'utils',
    name: 'Acronis True Image',
    image: 'images/Acronis.png',
    price: 2400, oldPrice: null,
    badge: 'TOP', rating: 5,
    desc: 'Резервне копіювання диску та відновлення системи.',
    specs: ['Ліцензія: 1 рік', '1 ПК', '500 ГБ хмари'],
  },
  {
    id: 73, cat: 'utils',
    name: 'TeamViewer',
    image: 'images/Teamviewer.jpg',
    price: 12999, oldPrice: null,
    badge: '', rating: 5,
    desc: 'Віддалений доступ та підтримка будь-якого пристрою.',
    specs: ['Ліцензія: 1 рік', '1 ПК'],
  },
  {
    id: 74, cat: 'utils',
    name: 'PDF-XChange Editor',
    image: 'images/PDFXChange.jpg',
    price: 2700, oldPrice: 3099,
    badge: '-20%', rating: 4,
    desc: 'Редактор PDF з OCR та розширеними інструментами.',
    specs: ['Ліцензія: безстрокова', '1 ПК'],
  },
];


// ============================================================
//   СТАН ЗАСТОСУНКУ
// ============================================================

let currentCat    = 'all';
let cart          = JSON.parse(localStorage.getItem('shopua_cart') || '[]');
let currentPayMethod = 'card';


// ============================================================
//   АВТОРИЗАЦІЯ
// ============================================================

function getUsers()      { return JSON.parse(localStorage.getItem('shopua_users')   || '[]');   }
function saveUsers(u)    { localStorage.setItem('shopua_users', JSON.stringify(u));              }
function getCurrentUser(){ return JSON.parse(localStorage.getItem('shopua_current') || 'null'); }
function setCurrentUser(u){ localStorage.setItem('shopua_current', JSON.stringify(u));          }

// --- Вхід ---
function doLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPass').value;
  const err   = document.getElementById('loginError');

  if (!email || !pass) {
    err.textContent = 'Заповніть всі поля';
    return;
  }

  const users = getUsers();
  const user  = users.find(u => u.email === email && u.password === pass);

  if (!user) {
    err.textContent = 'Невірний email або пароль';
    return;
  }

  setCurrentUser(user);
  closeModal('loginOverlay');
  updateAuthUI();
  showToast('Ласкаво просимо, ' + user.name + '!', 'success');
}

// --- Реєстрація ---
function doRegister() {
  const name  = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass  = document.getElementById('regPass').value;
  const pass2 = document.getElementById('regPass2').value;
  const err   = document.getElementById('regError');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passRegex  = /^(?=.*[A-Z])(?=.*\d).{6,}$/;

  if (!name || !email || !pass || !pass2) {
    err.textContent = 'Заповніть всі поля'; return;
  }
  if (name.length < 2) {
    err.textContent = "Ім'я та прізвище закоротке"; return;
  }
  if (!emailRegex.test(email)) {
    err.textContent = 'Невірний формат email'; return;
  }
  if (!passRegex.test(pass)) {
    err.textContent = 'Пароль: мінімум 6 символів, 1 велика буква і цифра'; return;
  }
  if (pass !== pass2) {
    err.textContent = 'Паролі не співпадають'; return;
  }

  const users = getUsers();

  if (users.find(u => u.email === email)) {
    err.textContent = 'Email вже зареєстровано'; return;
  }

  const newUser = { name, email, password: pass };
  users.push(newUser);
  saveUsers(users);
  setCurrentUser(newUser);
  closeModal('regOverlay');
  updateAuthUI();
  showToast('Акаунт створено! Ласкаво просимо, ' + name + '!', 'success');
}

function doLogout() {
  localStorage.removeItem('shopua_current');
  updateAuthUI();
  showToast('Ви вийшли з акаунту');
}

function updateAuthUI() {
  const user = getCurrentUser();

  if (user) {
    document.getElementById('authButtons').style.display = 'none';
    document.getElementById('userPanel').style.display  = 'flex';
    document.getElementById('userName').textContent     = user.name;
  } else {
    document.getElementById('authButtons').style.display = 'flex';
    document.getElementById('userPanel').style.display  = 'none';
  }
}


// ============================================================
//   КОШИК
// ============================================================

function saveCart() {
  localStorage.setItem('shopua_cart', JSON.stringify(cart));
}

function addToCart(id, e) {
  e && e.stopPropagation();

  const prod     = PRODUCTS.find(p => p.id === id);
  if (!prod) return;

  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...prod, qty: 1 });
  }

  saveCart();
  updateCartCount();
  showToast(prod.name + ' додано до кошика 🛒', 'success');
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartCount();
  renderCart();
}

function updateCartCount() {
  const total = cart.reduce((sum, c) => sum + c.qty, 0);
  document.getElementById('cartCount').textContent = total;
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartCount();
}

function getCartTotal() {
  return cart.reduce((sum, c) => sum + c.price * c.qty, 0);
}

function openCart() {
  renderCart();
  openModal('cartOverlay');
}

function renderCart() {
  const el = document.getElementById('cartContent');

  if (!cart.length) {
    el.innerHTML = '<div class="cart-empty">🛒 Кошик порожній</div>';
    return;
  }

  let html = '<div class="cart-items">';
  cart.forEach(c => {
    html += `
      <div class="cart-item">
        <div class="ci-info">
          <div class="ci-name">${c.name}</div>
          <div class="ci-price">${(c.price * c.qty).toLocaleString()} ₴ × ${c.qty}</div>
        </div>
        <button class="ci-remove" onclick="removeFromCart(${c.id})">✕</button>
      </div>`;
  });
  html += '</div>';

  const total = getCartTotal();
  html += `<div class="cart-total"><span>Разом:</span><span>${total.toLocaleString()} ₴</span></div>`;
  html += `<button class="btn-primary" onclick="openCheckout()">Оформити замовлення →</button>`;

  el.innerHTML = html;
}


// ============================================================
//   ОФОРМЛЕННЯ ЗАМОВЛЕННЯ (CHECKOUT)
// ============================================================

function openCheckout() {
  if (!cart.length) {
    showToast('Кошик порожній', 'error');
    return;
  }

  closeModal('cartOverlay');

  const user = getCurrentUser();
  if (user) {
    document.getElementById('chkName').value  = user.name  || '';
    document.getElementById('chkEmail').value = user.email || '';
  }

  chkGoStep(1);
  openModal('checkoutOverlay');
}

function chkGoStep(n) {
  [1, 2, 3].forEach(i => {
    document.getElementById('step' + i).classList.toggle('active', i === n);

    const tab = document.getElementById('step' + i + 'tab');
    tab.classList.remove('active', 'done');
    if (i < n)      tab.classList.add('done');
    else if (i === n) tab.classList.add('active');
  });

  if (n === 2) renderOrderSummary();

  if (n === 3) {
    const ordId = 'UA-' + Date.now().toString().slice(-6);
    document.getElementById('orderId').textContent = '№ ' + ordId;
  }
}

function chkStep(n) {
	
if (n === 3) {
  const ordId = 'UA-' + Date.now().toString().slice(-6);
  document.getElementById('orderId').textContent = '№ ' + ordId;

  const user = getCurrentUser();
  if (user) {
    saveOrder({
      id: ordId,
      email: user.email,
      date: new Date().toISOString(),
      items: [...cart],
      total: getCartTotal() + (document.getElementById('chkDelivery').value === 'nova' ? 60 : document.getElementById('chkDelivery').value === 'ukr' ? 40 : 0),
      status: 'Обробляється'
    });
  }
}	
	

  if (n === 2) {
    const name  = document.getElementById('chkName').value.trim();
    const email = document.getElementById('chkEmail').value.trim();
    const phone = document.getElementById('chkPhone').value.trim();
    const city  = document.getElementById('chkCity').value.trim();
    const err   = document.getElementById('chkError1');

    if (!name || !email || !phone || !city) {
      err.textContent = 'Заповніть всі поля';
      return;
    }
    err.textContent = '';
  }

  if (n === 3 && currentPayMethod === 'card') {
    const num = document.getElementById('cardNum').value.replace(/\s/g, '');
    const exp = document.getElementById('cardExp').value;
    const cvv = document.getElementById('cardCvv').value;
    const err = document.getElementById('chkError2');

    if (num.length < 16)              { err.textContent = 'Введіть номер картки';           return; }
    if (!exp.match(/^\d{2}\/\d{2}$/)) { err.textContent = 'Невірний формат дати (MM/YY)';  return; }
    if (cvv.length < 3)               { err.textContent = 'Введіть CVV';                    return; }

    err.textContent = '';
  }

  chkGoStep(n);
}

function renderOrderSummary() {
  const deliveryVal  = document.getElementById('chkDelivery').value;
  const deliveryCost = deliveryVal === 'nova' ? 60 : deliveryVal === 'ukr' ? 40 : 0;
  const subtotal     = getCartTotal();
  const total        = subtotal + deliveryCost;

  let html = '';

  cart.forEach(c => {
    html += `
      <div class="order-row">
        <span>${c.name} × ${c.qty}</span>
        <span>${(c.price * c.qty).toLocaleString()} ₴</span>
      </div>`;
  });

  html += `<div class="order-row"><span>Доставка</span><span>${deliveryCost ? deliveryCost + ' ₴' : 'Безкоштовно'}</span></div>`;
  html += `<div class="order-row total"><span>Разом</span><span>${total.toLocaleString()} ₴</span></div>`;

  document.getElementById('orderSummary').innerHTML = html;
}

function selectPay(method) {
  currentPayMethod = method;

  ['card', 'cash', 'mono'].forEach(m => {
    document.getElementById('pm_' + m).classList.toggle('selected', m === method);
  });

  document.getElementById('cardFields').style.display = method === 'card' ? 'block' : 'none';
}

document.addEventListener('input', function (e) {
  if (e.target.id === 'cardNum') {
    let v = e.target.value.replace(/\D/g, '').substring(0, 16);
    e.target.value = v.replace(/(.{4})/g, '$1 ').trim();
  }
  if (e.target.id === 'cardExp') {
    let v = e.target.value.replace(/\D/g, '').substring(0, 4);
    if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2);
    e.target.value = v;
  }
});


// ============================================================
//   ТОВАРИ — ФІЛЬТР, СОРТУВАННЯ, РЕНДЕР
// ============================================================

const CATEGORY_TITLES = {
  all:       'Всі товари',
  windows:   'Windows',
  office:    'Office',
  visio:     'Visio',
  project:   'Project',
  server:    'Server',
  antivirus: 'Antivirus',
  adobe:     'Adobe',
  utils:     'Утиліти',
};

function filterCategory(cat) {
  currentCat = cat;

  document.querySelectorAll('#catNav li').forEach(li => {
    li.classList.toggle('active', li.dataset.cat === cat);
  });

  document.querySelectorAll('#sidebarList li').forEach(li => {
    li.classList.toggle('active', li.dataset.cat === cat);
  });

  document.getElementById('sectionTitle').textContent = CATEGORY_TITLES[cat] || cat;

  applySortAndRender();
}

function getFiltered() {
  if (currentCat === 'all') return [...PRODUCTS];
  return PRODUCTS.filter(p => p.cat === currentCat);
}

function applySortAndRender() {
  const sort = document.getElementById('sortSelect').value;
  let list   = getFiltered();

  if      (sort === 'price_asc')  list.sort((a, b) => a.price - b.price);
  else if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);
  else if (sort === 'name_asc')   list.sort((a, b) => a.name.localeCompare(b.name, 'uk'))
  else if (sort === 'rating_desc') list.sort((a, b) => b.rating - a.rating);

  renderProducts(list);
}

function renderProducts(list) {
  document.getElementById('productCount').textContent = 'Показано: ' + list.length + ' товарів';

  const grid = document.getElementById('productsGrid');

  if (!list.length) {
    grid.innerHTML = '<div class="empty-state">😕 Товарів у цій категорії немає</div>';
    return;
  }

  grid.innerHTML = list.map(p => `
    <div class="product-card" onclick="openDetail(${p.id})">

      ${p.badge ? `<span class="badge ${p.badge === 'NEW' ? 'new' : p.badge === 'TOP' ? 'top' : ''}">${p.badge}</span>` : ''}

      <div class="thumb"><img src="${p.image}" alt="${p.name}"></div>
      <div class="name">${p.name}</div>
      <div class="meta">${'★'.repeat(p.rating)}${'☆'.repeat(5 - p.rating)}</div>

      ${p.oldPrice ? `<div class="old-price">${p.oldPrice.toLocaleString()} ₴</div>` : ''}
      <div class="price">${p.price ? p.price.toLocaleString() + ' ₴' : 'Безкоштовно'}</div>

      <button class="add-to-cart" onclick="addToCart(${p.id}, event)">+ До кошика</button>

    </div>
  `).join('');
}

function openDetail(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;

  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

  document.getElementById('detailContent').innerHTML = `
    <div>
      <div class="detail-thumb"><img src="${p.image}" alt="${p.name}"></div>
    </div>
    <div class="detail-info">
      <h3>${p.name}</h3>
      <div class="rating">${'★'.repeat(p.rating)}${'☆'.repeat(5 - p.rating)} (${p.rating}.0)</div>

      ${p.oldPrice ? `
        <div style="display:flex; align-items:center; gap:8px;">
          <div class="old-price" style="font-size:14px;">${p.oldPrice.toLocaleString()} ₴</div>
          <span style="background:var(--red); color:#fff; font-size:11px; padding:2px 6px; border-radius:4px; font-weight:700;">
            -${discount}%
          </span>
        </div>` : ''}

      <div class="price">${p.price ? p.price.toLocaleString() + ' ₴' : 'Безкоштовно'}</div>
      <div class="desc">${p.desc}</div>
      <div class="specs">${p.specs.map(s => `<span>✔ ${s}</span>`).join('')}</div>

      <button class="btn-primary"
        onclick="addToCart(${p.id}); closeModal('detailOverlay');"
        style="width:auto; padding:10px 24px;">
        🛒 Додати до кошика
      </button>
    </div>
  `;

  openModal('detailOverlay');
}

function updateCounts() {
  const cats = ['all', 'windows', 'office', 'visio', 'project', 'server', 'antivirus', 'adobe', 'utils'];

  cats.forEach(cat => {
    const count = cat === 'all'
      ? PRODUCTS.length
      : PRODUCTS.filter(p => p.cat === cat).length;

    const el = document.getElementById('cnt_' + cat);
    if (el) el.textContent = count;
  });
}


// ============================================================
//   МОДАЛЬНІ ВІКНА — утиліти
// ============================================================

function openModal(id)          { document.getElementById(id).classList.add('active');    }
function closeModal(id)         { document.getElementById(id).classList.remove('active'); }
function switchModal(from, to)  { closeModal(from); openModal(to);                        }

document.querySelectorAll('.overlay').forEach(overlay => {
  overlay.addEventListener('click', function (e) {
    if (e.target === this) this.classList.remove('active');
  });
});


// ============================================================
//   TOAST — спливаюче повідомлення
// ============================================================

function showToast(msg, type = '') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className   = 'toast ' + type;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}


// ============================================================
//   ІНІЦІАЛІЗАЦІЯ
// ============================================================

updateAuthUI();
updateCartCount();
updateCounts();
filterCategory('all');


// ============================================================
//   ІНФОРМАЦІЙНІ ВКЛАДКИ (модалки)
// ============================================================

const INFO_DATA = {
  about: {
    icon: 'ℹ️',
    title: 'Про нас',
    lines: [
      'Global Allsofts — сучасний магазин ліцензійного програмного забезпечення.',
      'Ми спеціалізуємось на продажі Windows, Office, антивірусів, серверних рішень та професійного софту для бізнесу й дому.',
      '✔ Офіційні ліцензії<br>✔ Миттєва доставка ключів<br>✔ Підтримка 24/7<br>✔ Гарантія активації',
    ],
  },
  delivery: {
    icon: '🚚',
    title: 'Доставка',
    lines: [
      'Після оплати замовлення ліцензійний ключ автоматично надсилається на вашу email адресу протягом 1–5 хвилин.',
      '📧 Email доставка — безкоштовно<br>📦 Нова Пошта — від 60 ₴<br>📮 Укрпошта — від 40 ₴<br>🚗 Самовивіз — безкоштовно',
    ],
  },
  refund: {
    icon: '↩️',
    title: 'Повернення',
    lines: [
      'Якщо ключ активації не працює — зверніться до нашої підтримки.',
      '✔ Безкоштовна заміна ключа<br>✔ Допомога з активацією<br>✔ Повернення коштів при проблемі',
    ],
  },
  contacts: {
    icon: '📞',
    title: 'Контакти',
    lines: [
      '📧 support@globalallsofts.com',
      '📱 Telegram: @globalallsofts',
      '🕒 Підтримка працює щодня з 09:00 до 22:00',
    ],
  },
};

function openInfo(key) {
  const data = INFO_DATA[key];
  if (!data) return;

  const iconEl  = document.getElementById('infoIcon');
  const titleEl = document.getElementById('infoTitle');
  const bodyEl  = document.getElementById('infoBody');

  if (iconEl)  iconEl.textContent   = data.icon;
  if (titleEl) titleEl.textContent  = data.title;
  if (bodyEl)  bodyEl.innerHTML     = data.lines.map(l => '<p>' + l + '</p>').join('');

  document.querySelectorAll('[data-info]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.info === key);
  });

  openModal('infoOverlay');
}

function closeInfo() {
  closeModal('infoOverlay');
  document.querySelectorAll('[data-info]').forEach(btn => {
    btn.classList.remove('active');
  });
}

document.addEventListener('click', function (e) {
  const overlay = document.getElementById('infoOverlay');
  if (overlay && e.target === overlay) {
    closeInfo();
  }
});

document.addEventListener('keydown', function (e) {
  const overlay = document.getElementById('infoOverlay');
  if (e.key === 'Escape' && overlay && overlay.classList.contains('active')) {
    closeInfo();
  }
});

function scrollToProducts() {
  const target = document.querySelector('.products-section')
              || document.getElementById('productsGrid');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  filterCategory('all');
}

function openProfile() {
  const user = getCurrentUser();
  if (!user) return;
  
  document.getElementById('profileName').textContent = user.name;
  document.getElementById('profileEmail').textContent = user.email;
  document.getElementById('profileAvatar').textContent = user.name.charAt(0).toUpperCase();
  document.getElementById('editName').value = user.name;
  document.getElementById('editEmail').value = user.email;

  loadUserOrders();
  
  openModal('profileOverlay');
}

function switchProfileTab(tab) {
  document.querySelectorAll('.profile-tab').forEach(btn => {
    btn.style.borderBottomColor = 'transparent';
    btn.style.color = 'var(--muted)';
  });
  document.getElementById('tab-' + tab).style.borderBottomColor = 'var(--blue)';
  document.getElementById('tab-' + tab).style.color = 'var(--blue)';
  
  document.querySelectorAll('.profile-content').forEach(div => {
    div.style.display = 'none';
  });
  document.getElementById('profile-' + tab).style.display = 'block';
}

function saveProfile() {
  const user = getCurrentUser();
  const newName = document.getElementById('editName').value.trim();
  const newPass = document.getElementById('editPass').value;
  
  if (!newName || newName.length < 2) {
    showToast('Ім\'я закоротке', 'error');
    return;
  }
  
  const users = getUsers();
  const userIndex = users.findIndex(u => u.email === user.email);
  
  if (userIndex !== -1) {
    users[userIndex].name = newName;
    if (newPass && newPass.length >= 6) {
      users[userIndex].password = newPass;
    }
    saveUsers(users);
    
    const updatedUser = { ...user, name: newName };
    if (newPass) updatedUser.password = newPass;
    setCurrentUser(updatedUser);
    
    updateAuthUI();
    showToast('Профіль оновлено!', 'success');
    closeModal('profileOverlay');
  }
}

function loadUserOrders() {
  const user = getCurrentUser();
  const orders = JSON.parse(localStorage.getItem('shopua_orders') || '[]');
  const userOrders = orders.filter(o => o.email === user.email);
  
  document.getElementById('profileOrders').textContent = userOrders.length;
  const totalSpent = userOrders.reduce((sum, o) => sum + o.total, 0);
  document.getElementById('profileSpent').textContent = totalSpent.toLocaleString() + ' ₴';
  
  const ordersList = document.getElementById('ordersList');
  if (userOrders.length === 0) {
    ordersList.innerHTML = '<div style="text-align: center; padding: 40px; color: var(--muted);">Поки немає замовлень</div>';
    return;
  }
  
  ordersList.innerHTML = userOrders.map(order => `
    <div style="background: var(--bg); padding: 12px; border-radius: 8px; margin-bottom: 8px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
        <span style="font-weight: 700; font-size: 13px;">${order.id}</span>
        <span style="font-size: 11px; color: var(--muted);">${new Date(order.date).toLocaleDateString('uk-UA')}</span>
      </div>
      <div style="font-size: 12px; color: var(--muted); margin-bottom: 4px;">${order.items.map(i => i.name).join(', ')}</div>
      <div style="font-weight: 700; color: var(--blue);">${order.total.toLocaleString()} ₴</div>
    </div>
  `).join('');
}

function saveOrder(orderData) {
  const orders = JSON.parse(localStorage.getItem('shopua_orders') || '[]');
  orders.unshift(orderData);
  localStorage.setItem('shopua_orders', JSON.stringify(orders));
}