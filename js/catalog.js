/* =========================================================
   catalog.js — генерация карточек (С КАРТИНКАМИ), поиск, фильтры
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('#products-grid');
  if (!grid) return; // Если мы не на странице каталога, скрипт просто завершится (без ошибок)

  const searchInput = document.querySelector('#search-input');
  const categorySelect = document.querySelector('#category-select');
  const sortSelect = document.querySelector('#sort-select');
  const countEl = document.querySelector('#products-count');
  const emptyEl = document.querySelector('#empty-state');
  const resetBtn = document.querySelector('#reset-filters');

  // Если массив products не найден (например, не подключен data.js), выводим ошибку в консоль
  if (typeof products === 'undefined') {
    console.error('Ошибка: массив products не найден. Проверьте подключение js/data.js');
    return;
  }

  const state = { search: '', category: 'all', sort: 'default' };

  function renderCards(list) {
    grid.innerHTML = ''; // Очищаем контейнер перед новой отрисовкой

    if (list.length === 0) {
      if (emptyEl) emptyEl.hidden = false;
      if (countEl) countEl.textContent = 'Найдено товаров: 0';
      return;
    }
    if (emptyEl) emptyEl.hidden = true;

    list.forEach(product => {
      const card = document.createElement('article');
      card.classList.add('product-card');

      // 1. Картинка (возвращена)
      const img = document.createElement('img');
      img.src = product.image;
      img.alt = product.title;
      img.classList.add('product-image');
      img.width = 400;
      img.height = 400;
      img.loading = 'lazy';
      card.append(img);

      // 2. Название
      const title = document.createElement('h3');
      title.textContent = product.title;
      card.append(title);

      // 3. Рейтинг и наличие
      const meta = document.createElement('div');
      meta.style.fontSize = '0.85rem';
      meta.style.marginBottom = '8px';
      meta.style.color = product.isAvailable ? '#1f8a3b' : 'var(--color-error)';
      meta.textContent = product.isAvailable ? `★ ${product.rating} | В наличии` : `★ ${product.rating} | Нет в наличии`;
      card.append(meta);

      // 4. Цена
      const price = document.createElement('p');
      price.classList.add('price');
      price.textContent = product.price.toLocaleString('ru-RU') + ' ₽';
      card.append(price);

      // 5. Кнопка "Подробнее"
      const detailsBtn = document.createElement('button');
      detailsBtn.type = 'button';
      detailsBtn.classList.add('btn-small');
      detailsBtn.style.backgroundColor = 'var(--color-surface-alt)';
      detailsBtn.style.color = 'var(--color-text)';
      detailsBtn.textContent = 'Подробнее';
      detailsBtn.addEventListener('click', () => {
        if (window.ProductModal) window.ProductModal.open(product);
      });
      card.append(detailsBtn);

      // 6. Кнопка "В корзину"
      const cartBtn = document.createElement('button');
      cartBtn.type = 'button';
      cartBtn.classList.add('btn-small');
      cartBtn.textContent = 'В корзину';
      cartBtn.disabled = !product.isAvailable;
      cartBtn.addEventListener('click', () => {
        if (window.Cart) {
          window.Cart.add(product.id);
          cartBtn.textContent = 'Добавлено ✓';
          setTimeout(() => { cartBtn.textContent = 'В корзину'; }, 1200);
        }
      });
      card.append(cartBtn);

      // 7. Кнопка "Заказать"
      const orderBtn = document.createElement('button');
      orderBtn.type = 'button';
      orderBtn.classList.add('btn-order');
      orderBtn.dataset.product = product.title;
      orderBtn.textContent = 'Заказать';
      card.append(orderBtn);

      // Добавляем готовую карточку в сетку
      grid.append(card);
    });

    if (countEl) countEl.textContent = `Найдено товаров: ${list.length}`;
  }

  function applyFilters() {
    let result = products.slice();

    if (state.search) {
      result = result.filter(p => p.title.toLowerCase().includes(state.search.toLowerCase()));
    }
    if (state.category !== 'all') {
      result = result.filter(p => p.category === state.category);
    }

    if (state.sort === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (state.sort === 'price-desc') result.sort((a, b) => b.price - a.price);
    if (state.sort === 'title-asc') result.sort((a, b) => a.title.localeCompare(b.title));
    if (state.sort === 'title-desc') result.sort((a, b) => b.title.localeCompare(a.title));

    renderCards(result);
  }

  // Вешаем обработчики событий
  if (searchInput) searchInput.addEventListener('input', e => { state.search = e.target.value.trim(); applyFilters(); });
  if (categorySelect) categorySelect.addEventListener('change', e => { state.category = e.target.value; applyFilters(); });
  if (sortSelect) sortSelect.addEventListener('change', e => { state.sort = e.target.value; applyFilters(); });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.search = ''; state.category = 'all'; state.sort = 'default';
      if (searchInput) searchInput.value = '';
      if (categorySelect) categorySelect.value = 'all';
      if (sortSelect) sortSelect.value = 'default';
      applyFilters();
    });
  }

  // Первый запуск отрисовки при загрузке страницы
  applyFilters();
});