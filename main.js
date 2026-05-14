// === БАЗА ТОВАРОВ (С подарочными картами и акциями) ===
const products = [
    // Костюмы и Пиджаки
    { id: 1, name: 'Классический костюм-тройка', price: 35000, category: 'Костюмы', img: 'https://images.unsplash.com/photo-1594938298593-70f11ac80371?w=600&fit=crop', isNew: true, colors: ['черный', 'синий'], sizes: ['M', 'L', 'XL'], isPromo: true },
    { id: 2, name: 'Твидовый пиджак', price: 18000, category: 'Пиджаки', img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&fit=crop', isLimited: true, colors: ['серый', 'коричневый'], sizes: ['M', 'L'] },
    
    // Брюки и Джинсы
    { id: 3, name: 'Брюки чинос (хаки)', price: 5500, category: 'Брюки', img: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&fit=crop', colors: ['хаки', 'бежевый'], sizes: ['S', 'M', 'L'] },
    { id: 4, name: 'Классические прямые джинсы', price: 4500, category: 'Джинсы', img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&fit=crop', isSale: true, colors: ['синий', 'черный'], sizes: ['M', 'L', 'XL'] },
    
    // Рубашки, Поло, Футболки
    { id: 5, name: 'Белая хлопковая сорочка', price: 3000, category: 'Рубашки и сорочки', img: 'https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=600&fit=crop', colors: ['белый', 'голубой'], sizes: ['S', 'M', 'L', 'XL'] },
    { id: 6, name: 'Льняная рубашка свободная', price: 4200, category: 'Лён', img: 'https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?w=600&fit=crop', isNew: true, colors: ['белый', 'бежевый'], sizes: ['M', 'L'] },
    { id: 7, name: 'Поло базовое темно-синее', price: 2500, category: 'Поло', img: 'https://images.unsplash.com/photo-1586363104862-3a5e222ee513?w=600&fit=crop', colors: ['синий', 'белый', 'черный'], sizes: ['S', 'M', 'L'], isPromo: true },
    { id: 8, name: 'Лонгслив в полоску', price: 2000, category: 'Футболки и лонгсливы', img: 'https://images.unsplash.com/photo-1618517351616-38fb9c52e0c6?w=600&fit=crop', isSale: true, colors: ['белый', 'серый'], sizes: ['M', 'L'] },

    // Верхняя одежда (Куртки, Пальто, Жилеты)
    { id: 9, name: 'Шерстяное двубортное пальто', price: 28000, category: 'Пальто', img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&fit=crop', isLimited: true, colors: ['черный', 'серый'], sizes: ['L', 'XL'] },
    { id: 10, name: 'Кожаная куртка-косуха', price: 22000, category: 'Куртки', img: 'https://images.unsplash.com/photo-1520975954732-57dd22299614?w=600&fit=crop', colors: ['черный'], sizes: ['M', 'L'], isPromo: true },
    { id: 11, name: 'Дутый стеганый жилет', price: 7000, category: 'Жилеты', img: 'https://images.unsplash.com/photo-1584680231920-99434444e0dd?w=600&fit=crop', isSale: true, colors: ['черный', 'хаки'], sizes: ['M', 'L', 'XL'] },
    { id: 12, name: 'Тренчкот демисезонный', price: 16000, category: 'Верхняя одежда', img: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&fit=crop', isNew: true, colors: ['бежевый', 'хаки'], sizes: ['S', 'M', 'L'] },

    // Трикотаж (Водолазки, Джемперы, Кардиганы)
    { id: 13, name: 'Кашемировый джемпер', price: 8000, category: 'Джемперы', img: 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=600&fit=crop', colors: ['серый', 'бежевый'], sizes: ['S', 'M', 'L'] },
    { id: 14, name: 'Черная базовая водолазка', price: 3500, category: 'Водолазки', img: 'https://images.unsplash.com/photo-1599839619722-39751411ea63?w=600&fit=crop', colors: ['черный', 'белый'], sizes: ['M', 'L', 'XL'] },
    { id: 15, name: 'Кардиган крупной вязки', price: 6500, category: 'Кардиганы', img: 'https://images.unsplash.com/photo-1614771563283-f368eb920405?w=600&fit=crop', isLimited: true, colors: ['серый', 'синий'], sizes: ['M', 'L'] },
    { id: 16, name: 'Теплый свитер (Трикотаж)', price: 5000, category: 'Трикотаж', img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&fit=crop', isSale: true, colors: ['белый', 'красный'], sizes: ['M', 'L'] },

    // Спорт и дом
    { id: 17, name: 'Спортивный костюм', price: 9000, category: 'Спортивная одежда', img: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600&fit=crop', colors: ['серый', 'черный'], sizes: ['S', 'M', 'L', 'XL'] },
    { id: 18, name: 'Шелковая пижама', price: 12000, category: 'Одежда для дома', img: 'https://images.unsplash.com/photo-1548624149-808fc563d12f?w=600&fit=crop', isNew: true, colors: ['синий', 'белый'], sizes: ['M', 'L'] },

    // Новые разделы: Подарочные карты
    { id: 19, name: 'Подарочная карта    <br>  5 000 ₽', price: 5000, category: 'Подарочные карты', img: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=600&fit=crop', colors: ['черный'], sizes: ['Универсальный'] },
    { id: 20, name: 'Подарочная VIP карта 10 000 ₽', price: 10000, category: 'Подарочные карты', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&fit=crop', colors: ['золотой'], sizes: ['Универсальный'], isPromo: true }
];

let cart = [];
let favorites = [];

// === ИНИЦИАЛИЗАЦИЯ И РЕНДЕР КАРТОЧЕК ===
const productsContainer = document.querySelector('.m-rigt');

function renderProducts(items) {
    productsContainer.innerHTML = ''; 
    productsContainer.style.display = 'grid';
    productsContainer.style.gridTemplateColumns = 'repeat(auto-fill, minmax(250px, 1fr))';
    productsContainer.style.gap = '20px';

    if (items.length === 0) {
        productsContainer.innerHTML = '<h3 style="grid-column: 1/-1; padding: 20px; color: gray;">По вашему запросу товары не найдены.</h3>';
        return;
    }

    items.forEach(product => {
        let badges = '';
        if (product.isNew) badges += '<span style="background: green; color: white; padding: 3px 8px; font-size: 12px; border-radius: 3px; position: absolute; top: 10px; left: 10px; z-index: 2;">Новинка</span>';
        if (product.isSale) badges += '<span style="background: red; color: white; padding: 3px 8px; font-size: 12px; border-radius: 3px; position: absolute; top: 10px; left: 10px; z-index: 2;">Sale</span>';
        if (product.isLimited) badges += '<span style="background: gold; color: black; padding: 3px 8px; font-size: 12px; border-radius: 3px; position: absolute; top: 10px; left: 10px; z-index: 2;">Limited</span>';
        if (product.isPromo) badges += '<span style="background: #9b59b6; color: white; padding: 3px 8px; font-size: 12px; border-radius: 3px; position: absolute; top: 10px; right: 10px; z-index: 2;">Акция</span>';

        const sizesStr = product.sizes.join(', ');
        const colorsStr = product.colors.join(', ');

        const card = document.createElement('div');
        card.className = 'm-card';
        card.innerHTML = `
            <div class="mc-img" style="background-image: url('${product.img}'); position: relative;">
                ${badges}
            </div>
            <h2 class="mc-title">${product.name}</h2>
            <span class="mc-price">${product.price} ₽</span>
            <div style="padding: 0 15px; font-size: 12px; color: gray;">Цвета: ${colorsStr} | Размеры: ${sizesStr}</div>
            <div class="card-actions">
                <button class="hd-button" onclick="addToCart(${product.id}, event)" style="font-size: 14px; padding: 5px 10px; cursor: pointer;">В корзину</button>
                <i class="ph ph-heart" onclick="toggleFavorite(${product.id}, event)" style="cursor: pointer; color: ${favorites.includes(product.id) ? 'red' : 'black'}; font-size: 24px;"></i>
            </div>
        `;
        productsContainer.appendChild(card);
    });
}

// Рендерим все товары при первой загрузке
renderProducts(products);

// === СОЗДАНИЕ МОДАЛЬНОГО ОКНА ДЛЯ ФИЛЬТРОВ ЧЕРЕЗ JS ===
const filterModalDiv = document.createElement('div');
filterModalDiv.id = 'filter-modal';
filterModalDiv.className = 'modal';
filterModalDiv.innerHTML = `
    <div class="modal-content">
        <span class="close-btn" data-target="filter-modal">&times;</span>
        <h2>Фильтры товаров</h2>
        <div style="margin-top: 15px;">
            <label style="display:block; margin-bottom:5px; font-weight:bold;">Размер:</label>
            <select id="filter-size" style="width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 5px;">
                <option value="">Все размеры</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
                <option value="Универсальный">Универсальный (для карт)</option>
            </select>
        </div>
        <div style="margin-top: 15px;">
            <label style="display:block; margin-bottom:5px; font-weight:bold;">Цвет:</label>
            <select id="filter-color" style="width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 5px;">
                <option value="">Все цвета</option>
                <option value="черный">Черный</option>
                <option value="белый">Белый</option>
                <option value="серый">Серый</option>
                <option value="синий">Синий</option>
                <option value="хаки">Хаки</option>
                <option value="бежевый">Бежевый</option>
                <option value="коричневый">Коричневый</option>
                <option value="красный">Красный</option>
                <option value="золотой">Золотой</option>
            </select>
        </div>
        <button class="hd-button" id="apply-filters-btn" style="width: 100%; margin-top: 20px; background: black; color: white;">Применить фильтры</button>
        <button id="reset-filters-btn" style="width: 100%; margin-top: 10px; background: transparent; border: none; color: gray; cursor: pointer; text-decoration: underline;">Сбросить фильтры</button>
    </div>
`;
document.body.appendChild(filterModalDiv);

// === ФИЛЬТРАЦИЯ ПО БОКОВОМУ МЕНЮ ===
document.querySelectorAll('.ml-btm').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const categoryName = e.target.innerText.trim(); 
        document.getElementById('filter-size').value = '';
        document.getElementById('filter-color').value = '';
        setActiveFilterButton(null); 
        
        applyCategoryFilter(categoryName);
    });
});

// Единая функция применения категории для сайдбара и шапки
function applyCategoryFilter(categoryName) {
    const mainTitle = document.querySelector('.ht-title');
    const mainAmount = document.querySelector('.ht-amount');
    let filtered = [];

    if (categoryName === 'Вся одежда' || categoryName === 'Одежда') {
        filtered = products;
    } else if (categoryName === 'Новинка' || categoryName === 'Новинки') {
        filtered = products.filter(p => p.isNew);
    } else if (categoryName === 'Лимитированная коллекция') {
        filtered = products.filter(p => p.isLimited);
    } else if (categoryName === 'Распрадажа' || categoryName === 'Распродажа') {
        filtered = products.filter(p => p.isSale);
    } else if (categoryName === 'Акции') {
        filtered = products.filter(p => p.isPromo || p.isSale);
    } else {
        filtered = products.filter(p => p.category === categoryName);
    }

    if(mainTitle && mainAmount) {
        mainTitle.innerText = categoryName;
        mainAmount.innerText = filtered.length;
    }
    renderProducts(filtered);
}

// === ФУНКЦИОНАЛ ССЫЛОК В ШАПКЕ (header-top, hd-left, header-btm) ===
document.querySelectorAll('.header-top .ht-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const text = e.target.innerText.trim();
        if (text === 'Москва') alert('Выбор города: Пока доступна только Москва. Окно выбора города в разработке.');
        else if (text === 'Доставка') alert('Раздел "Доставка": Бесплатная доставка при заказе от 10 000 ₽.');
        else if (text === 'Магазин') alert('Раздел "Магазин": Наши адреса появятся здесь позже.');
        else if (text === 'РУ') alert('Смена языка: В данный момент доступен только русский (РУ).');
    });
});

document.querySelectorAll('.hd-left .hd-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const text = e.target.innerText.trim();
        const mainTitle = document.querySelector('.ht-title');
        
        const resetBtn = document.getElementById('reset-filters-btn');
        if(resetBtn) resetBtn.click();
        
        let filtered = [];
        if (text === 'Класика' || text === 'Классика') {
            const classicCategories = ['Костюмы', 'Пиджаки', 'Брюки', 'Рубашки и сорочки', 'Пальто', 'Жилеты'];
            filtered = products.filter(p => classicCategories.includes(p.category));
        } else if (text === 'Повсидневка' || text === 'Повседневневка' || text === 'Повседневная') {
            const casualCategories = ['Джинсы', 'Поло', 'Футболки и лонгсливы', 'Куртки', 'Трикотаж', 'Водолазки', 'Джемперы', 'Кардиганы', 'Лён', 'Спортивная одежда'];
            filtered = products.filter(p => casualCategories.includes(p.category));
        }
        
        if (mainTitle) {
            mainTitle.innerText = text;
            const mainAmount = document.querySelector('.ht-amount');
            if(mainAmount) mainAmount.innerText = filtered.length;
        }
        renderProducts(filtered);
    });
});

document.querySelectorAll('.header-btm .hd-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const text = e.target.innerText.trim();
        
        // Обувь и Аксессуары показывают пустую страницу (заглушка)
        if (text === 'Обувь' || text === 'Аксесуары' || text === 'Аксессуары') {
            const mainTitle = document.querySelector('.ht-title');
            if (mainTitle) {
                mainTitle.innerText = text;
                const mainAmount = document.querySelector('.ht-amount');
                if(mainAmount) mainAmount.innerText = '0';
            }
            renderProducts([]);
            return;
        }

        const resetBtn = document.getElementById('reset-filters-btn');
        if(resetBtn) resetBtn.click();
        
        // Для всех остальных (Новинка, Одежда, Распродажа, Подарочные карты, Акции)
        applyCategoryFilter(text);
    });
});

// === ФУНКЦИОНАЛ КОРЗИНЫ И ИЗБРАННОГО ===
window.addToCart = (id, event) => {
    event.stopPropagation();
    const product = products.find(p => p.id === id);
    cart.push(product);
    alert(`Товар "${product.name}" добавлен в корзину!`);
    updateCartModal();
};

window.toggleFavorite = (id, event) => {
    event.stopPropagation();
    if (favorites.includes(id)) {
        favorites = favorites.filter(favId => favId !== id);
    } else {
        favorites.push(id);
    }
    document.getElementById('apply-filters-btn').click(); 
    updateFavModal();
};

// === МОДАЛЬНЫЕ ОКНА (Шапка) ===
const icons = document.querySelectorAll('.hd-right i');
const searchModal = document.getElementById('search-modal');
const favModal = document.getElementById('fav-modal');
const cartModal = document.getElementById('cart-modal');

if(icons.length >= 3) {
    icons[0].style.cursor = 'pointer';
    icons[0].addEventListener('click', () => searchModal.classList.add('active'));
    
    icons[1].style.cursor = 'pointer';
    icons[1].addEventListener('click', () => { updateFavModal(); favModal.classList.add('active'); });
    
    icons[2].style.cursor = 'pointer';
    icons[2].addEventListener('click', () => { updateCartModal(); cartModal.classList.add('active'); });
}

document.querySelectorAll('.close-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const targetId = e.target.getAttribute('data-target');
        const modal = document.getElementById(targetId);
        if(modal) modal.classList.remove('active');
    });
});

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// === ОБНОВЛЕНИЕ ДАННЫХ В ОКНАХ ===
function updateCartModal() {
    const container = document.getElementById('cart-items');
    const btn = document.getElementById('checkout-btn');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = 'Корзина пуста';
        if(btn) btn.style.display = 'none';
        return;
    }
    
    if(btn) btn.style.display = 'block';
    container.innerHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        total += item.price;
        container.innerHTML += `
            <div class="modal-list-item">
                <span>${item.name}</span>
                <span>${item.price} ₽ <span style="cursor:pointer; color:red; margin-left:10px;" onclick="removeFromCart(${index})">✕</span></span>
            </div>
        `;
    });
    container.innerHTML += `<div style="text-align:right; margin-top:15px; font-weight:bold;">Итого: ${total} ₽</div>`;
}

window.removeFromCart = (index) => {
    cart.splice(index, 1);
    updateCartModal();
};

function updateFavModal() {
    const container = document.getElementById('fav-items');
    if (!container) return;

    if (favorites.length === 0) {
        container.innerHTML = 'Список пуст';
        return;
    }
    container.innerHTML = '';
    favorites.forEach(id => {
        const item = products.find(p => p.id === id);
        container.innerHTML += `
            <div class="modal-list-item">
                <span>${item.name}</span>
                <span>${item.price} ₽</span>
            </div>
        `;
    });
}

// === ПОИСК ===
const searchInput = document.getElementById('search-input');
if(searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = products.filter(p => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
        renderProducts(filtered);
        
        const mainTitle = document.querySelector('.ht-title');
        if(mainTitle) mainTitle.innerText = 'Результаты поиска';
    });
}

// === ОБНОВЛЕНИЕ СЧЕТЧИКОВ КАТЕГОРИЙ ===
function updateCategoryCounts() {
    const menuItems = document.querySelectorAll('.ml-item');

    menuItems.forEach(item => {
        const categoryLink = item.querySelector('.ml-btm');
        const amountDiv = item.querySelector('.ml-amount');
        
        if (!categoryLink || !amountDiv) return;

        const categoryName = categoryLink.innerText.trim();
        let count = 0;

        if (categoryName === 'Вся одежда') count = products.length;
        else if (categoryName === 'Новинки') count = products.filter(p => p.isNew).length;
        else if (categoryName === 'Лимитированная коллекция') count = products.filter(p => p.isLimited).length;
        else if (categoryName === 'Распродажа') count = products.filter(p => p.isSale).length;
        else count = products.filter(p => p.category === categoryName).length;

        amountDiv.innerText = count;

        if (count === 0) {
            categoryLink.style.color = '#ccc';
            amountDiv.style.color = '#ccc';
            categoryLink.style.pointerEvents = 'none'; 
        }
    });
}
updateCategoryCounts();

const mainTotalAmount = document.querySelector('.hero-title .ht-amount');
if (mainTotalAmount) {
    mainTotalAmount.innerText = products.length;
}

// === ФУНКЦИОНАЛ ВЕРХНИХ ФИЛЬТРОВ (hero-filters) И ЦВЕТ/РАЗМЕР ===
const filterButtons = document.querySelectorAll('.hero-filters .hd-button');
let priceSortAsc = true; 

if (filterButtons.length > 0) {
    filterButtons[0].addEventListener('click', (e) => {
        e.preventDefault(); 
        document.getElementById('reset-filters-btn').click();
        setActiveFilterButton(filterButtons[0]);
    });

    [1, 2, 4].forEach(index => {
        if (filterButtons[index]) {
            filterButtons[index].addEventListener('click', (e) => {
                e.preventDefault();
                document.getElementById('filter-modal').classList.add('active');
            });
        }
    });

    if (filterButtons[3]) {
        filterButtons[3].addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('apply-filters-btn').click();
            
            let filtered = getFilteredProductsArray();
            const sorted = [...filtered].sort((a, b) => priceSortAsc ? a.price - b.price : b.price - a.price);
            
            filterButtons[3].innerText = priceSortAsc ? 'Цена ↑' : 'Цена ↓';
            priceSortAsc = !priceSortAsc; 
            
            renderProducts(sorted);
            setActiveFilterButton(filterButtons[3]);
        });
    }
}

function setActiveFilterButton(activeBtn) {
    filterButtons.forEach(btn => {
        btn.style.backgroundColor = 'transparent';
        btn.style.color = 'black';
    });
    if(activeBtn) {
        activeBtn.style.backgroundColor = 'black';
        activeBtn.style.color = 'white';
    }
}

function getFilteredProductsArray() {
    const selectedSize = document.getElementById('filter-size').value;
    const selectedColor = document.getElementById('filter-color').value;
    const currentCategory = document.querySelector('.ht-title').innerText.trim();
    
    let filtered = products;
    
    if (currentCategory === 'Новинка' || currentCategory === 'Новинки') filtered = filtered.filter(p => p.isNew);
    else if (currentCategory === 'Лимитированная коллекция') filtered = filtered.filter(p => p.isLimited);
    else if (currentCategory === 'Распрадажа' || currentCategory === 'Распродажа') filtered = filtered.filter(p => p.isSale);
    else if (currentCategory === 'Акции') filtered = filtered.filter(p => p.isPromo || p.isSale);
    else if (currentCategory === 'Подарочные карты') filtered = filtered.filter(p => p.category === 'Подарочные карты');
    else if (currentCategory !== 'Вся одежда' && currentCategory !== 'Одежда' && currentCategory !== 'Мужская одежда' && currentCategory !== 'Результаты поиска') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }

    if (selectedSize) filtered = filtered.filter(p => p.sizes.includes(selectedSize));
    if (selectedColor) filtered = filtered.filter(p => p.colors.includes(selectedColor));

    return filtered;
}

document.getElementById('apply-filters-btn').addEventListener('click', () => {
    const filtered = getFilteredProductsArray();
    renderProducts(filtered);
    
    document.getElementById('filter-modal').classList.remove('active');
    
    const hasFilters = document.getElementById('filter-size').value || document.getElementById('filter-color').value;
    if(hasFilters && filterButtons[4]) setActiveFilterButton(filterButtons[4]);
    else setActiveFilterButton(null);
});

document.getElementById('reset-filters-btn').addEventListener('click', () => {
    document.getElementById('filter-size').value = '';
    document.getElementById('filter-color').value = '';
    document.getElementById('apply-filters-btn').click();
    setActiveFilterButton(filterButtons[0]);
});
// === ФУНКЦИОНАЛ ХЛЕБНЫХ КРОШЕК (Breadcrumbs) ===
const breadItems = document.querySelectorAll('.bread .b-item');

if (breadItems.length >= 2) {
    // 1. Делаем "Главную страницу" кликабельной
    const homeLink = breadItems[0];
    const currentCategoryLink = breadItems[1];

    homeLink.style.cursor = 'pointer';
    
    // Эффекты наведения (как у ссылок)
    homeLink.addEventListener('mouseenter', () => homeLink.style.color = 'black');
    homeLink.addEventListener('mouseleave', () => homeLink.style.color = 'gray');

    // Клик по "Главная страница"
    homeLink.addEventListener('click', () => {
        // Сбрасываем фильтры из модального окна (если есть)
        const resetBtn = document.getElementById('reset-filters-btn');
        if(resetBtn) resetBtn.click();

        // Сбрасываем верхние кнопки
        const firstFilterBtn = document.querySelectorAll('.hero-filters .hd-button')[0];
        if(firstFilterBtn) firstFilterBtn.click(); // Это сбросит всё и отрендерит все товары
        
        // Принудительно возвращаем заголовок
        const mainTitle = document.querySelector('.ht-title');
        if (mainTitle) mainTitle.innerText = 'Мужская одежда';
        
        // Пересчитываем главный счетчик
        const mainAmount = document.querySelector('.ht-amount');
        if (mainAmount) mainAmount.innerText = products.length;
    });

    // 2. Делаем так, чтобы вторая крошка менялась динамически
    // Мы будем следить за изменением главного заголовка (.ht-title)
    const mainTitle = document.querySelector('.ht-title');
    if (mainTitle) {
        // MutationObserver позволяет "слушать" изменения текста в HTML
        const observer = new MutationObserver(() => {
            const currentTitleText = mainTitle.innerText.trim();
            
            // Если мы на главной, показываем дефолтный текст
            if (currentTitleText === 'Вся одежда' || currentTitleText === 'Одежда' || currentTitleText === 'Мужская одежда') {
                currentCategoryLink.innerText = 'Мужская одежда';
            } else {
                // Иначе показываем название текущей категории (например, "Куртки")
                currentCategoryLink.innerText = currentTitleText;
            }
        });
        
        // Запускаем слежку за текстом заголовка
        observer.observe(mainTitle, { childList: true, characterData: true, subtree: true });
    }
}
// === ФУНКЦИОНАЛ СЧЕТЧИКОВ ДЛЯ ИКОНОК ===
const favIconNode = document.querySelectorAll('.hd-right i')[1]; // Иконка сердечка
const cartIconNode = document.querySelectorAll('.hd-right i')[2]; // Иконка корзины

// Создаем сами кружочки (бейджи)
const favBadge = document.createElement('span');
favBadge.className = 'icon-badge';
if (favIconNode) favIconNode.appendChild(favBadge);

const cartBadge = document.createElement('span');
cartBadge.className = 'icon-badge';
if (cartIconNode) cartIconNode.appendChild(cartBadge);

// Функция, которая пересчитывает товары и обновляет цифры
function updateBadges() {
    // Обновляем избранное
    if (favIconNode && favBadge) {
        favBadge.innerText = favorites.length;
        if (favorites.length > 0) {
            favBadge.classList.add('show');
        } else {
            favBadge.classList.remove('show');
        }
    }
    
    // Обновляем корзину
    if (cartIconNode && cartBadge) {
        cartBadge.innerText = cart.length;
        if (cart.length > 0) {
            cartBadge.classList.add('show');
        } else {
            cartBadge.classList.remove('show');
        }
    }
}

// "Прокачиваем" наши старые функции, чтобы они не только добавляли товар, 
// но и дергали функцию обновления счетчиков.

// Сохраняем старую функцию корзины и расширяем её
const originalAddToCartFn = window.addToCart;
window.addToCart = (id, event) => {
    originalAddToCartFn(id, event); // Делаем то, что делали раньше
    updateBadges();                 // + Обновляем кружочки
};

// Сохраняем старую функцию избранного и расширяем её
const originalToggleFavFn = window.toggleFavorite;
window.toggleFavorite = (id, event) => {
    originalToggleFavFn(id, event);
    updateBadges();
};

// Расширяем функцию удаления из корзины (крестик в модальном окне)
const originalRemoveFn = window.removeFromCart;
window.removeFromCart = (index) => {
    originalRemoveFn(index);
    updateBadges();
};

// Запускаем один раз при загрузке страницы (на случай если товары уже есть)
updateBadges();