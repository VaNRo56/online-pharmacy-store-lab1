const burgerButton = document.getElementById('burgerButton');
const mobileMenu = document.getElementById('mobileMenu');
const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');

const products = [
  {
    id: 1,
    name: 'Парацетамол 500 мг',
    category: 'Знеболювальні',
    price: 58,
    stock: 'Є в наявності',
    description: 'Ефективний засіб для зниження температури та полегшення болю.'
  },
  {
    id: 2,
    name: 'Вітамін C 1000',
    category: 'Вітаміни',
    price: 149,
    stock: 'Є в наявності',
    description: 'Шипучі таблетки для підтримки імунної системи у сезон застуд.'
  },
  {
    id: 3,
    name: 'Хлоргексидин 0.05%',
    category: 'Антисептики',
    price: 69,
    stock: 'Є в наявності',
    description: 'Антисептичний розчин для локальної обробки шкіри та слизових.'
  },
  {
    id: 4,
    name: 'Тонометр автоматичний',
    category: 'Медтехніка',
    price: 1199,
    stock: 'Мало на складі',
    description: 'Зручний прилад для домашнього контролю артеріального тиску.'
  },
  {
    id: 5,
    name: 'Пластир бактерицидний',
    category: 'Перев’язувальні матеріали',
    price: 42,
    stock: 'Є в наявності',
    description: 'Комплект пластирів різного розміру для щоденного використання.'
  },
  {
    id: 6,
    name: 'Назальний спрей',
    category: 'Застуда та грип',
    price: 132,
    stock: 'Є в наявності',
    description: 'Спрей для полегшення дихання при закладеності носа.'
  }
];

function renderProducts(items) {
  productGrid.innerHTML = items.map((product) => `
    <article class="product-card fade-up">
      <div class="card-top">
        <span class="product-category">${product.category}</span>
        <span class="price-badge">${product.price} грн</span>
      </div>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="card-footer">
        <span class="stock-text">${product.stock}</span>
        <button class="buy-button" type="button">До кошика</button>
      </div>
    </article>
  `).join('');
}

burgerButton.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  burgerButton.classList.toggle('active', isOpen);
  burgerButton.setAttribute('aria-expanded', String(isOpen));
});

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    burgerButton.classList.remove('active');
    burgerButton.setAttribute('aria-expanded', 'false');
  });
});

searchInput.addEventListener('input', (event) => {
  const query = event.target.value.trim().toLowerCase();
  const filtered = products.filter((product) =>
    product.name.toLowerCase().includes(query) ||
    product.category.toLowerCase().includes(query)
  );
  renderProducts(filtered);
});

renderProducts(products);
