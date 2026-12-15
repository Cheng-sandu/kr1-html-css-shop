/* =========================================================
   cart.js — корзина с сохранением в localStorage.
   Сумма считается через reduce.
   ========================================================= */
(function () {
  const STORAGE_KEY = 'kr4_anishop_cart';

  const cart = {
    items: Storage.get(STORAGE_KEY, []),

    save() {
      Storage.set(STORAGE_KEY, this.items);
    },

    add(id) {
      const existing = this.items.find(i => i.id === id);
      if (existing) existing.qty += 1;
      else this.items.push({ id, qty: 1 });
      this.save();
      this.updateBadge();
      this.renderCartPage();
    },

    remove(id) {
      this.items = this.items.filter(i => i.id !== id);
      this.save();
      this.updateBadge();
      this.renderCartPage();
    },

    changeQty(id, delta) {
      const item = this.items.find(i => i.id === id);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) this.remove(id);
      else {
        this.save();
        this.updateBadge();
        this.renderCartPage();
      }
    },

    clear() {
      this.items = [];
      this.save();
      this.updateBadge();
      this.renderCartPage();
    },

    getDetailed() {
      return this.items
        .map(item => {
          const product = products.find(p => p.id === item.id);
          return product ? { ...product, qty: item.qty, total: product.price * item.qty } : null;
        })
        .filter(Boolean);
    },

    getTotal() {
      return this.getDetailed().reduce((sum, i) => sum + i.total, 0);
    },

    getCount() {
      return this.items.reduce((sum, i) => sum + i.qty, 0);
    },

    updateBadge() {
      const badge = document.querySelector('#cart-count');
      if (badge) {
        badge.textContent = this.getCount();
        badge.hidden = this.getCount() === 0;
      }
    },

    renderCartPage() {
      const list = document.querySelector('#cart-items');
      if (!list) return;

      const detailed = this.getDetailed();
      list.innerHTML = ''; // Очистка контейнера

      const emptyCart = document.querySelector('#cart-empty');
      const cartContent = document.querySelector('#cart-content');

      if (detailed.length === 0) {
        if (emptyCart) emptyCart.hidden = false;
        if (cartContent) cartContent.hidden = true;
        return;
      }
      if (emptyCart) emptyCart.hidden = true;
      if (cartContent) cartContent.hidden = false;

      detailed.forEach(item => {
        const row = document.createElement('div');
        row.classList.add('cart-row');

        const title = document.createElement('span');
        title.classList.add('cart-row__title');
        title.textContent = item.title;
        row.append(title);

        const price = document.createElement('span');
        price.textContent = item.price.toLocaleString('ru-RU') + ' ₽';
        row.append(price);

        const controls = document.createElement('div');
        controls.classList.add('cart-row__controls');

        const minus = document.createElement('button');
        minus.type = 'button';
        minus.textContent = '−';
        minus.addEventListener('click', () => this.changeQty(item.id, -1));
        controls.append(minus);

        const qty = document.createElement('span');
        qty.textContent = item.qty;
        controls.append(qty);

        const plus = document.createElement('button');
        plus.type = 'button';
        plus.textContent = '+';
        plus.addEventListener('click', () => this.changeQty(item.id, 1));
        controls.append(plus);

        row.append(controls);

        const total = document.createElement('span');
        total.classList.add('cart-row__total');
        total.textContent = item.total.toLocaleString('ru-RU') + ' ₽';
        row.append(total);

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.classList.add('btn-small');
        removeBtn.style.width = 'auto';
        removeBtn.style.padding = '4px 10px';
        removeBtn.style.backgroundColor = 'var(--color-error)';
        removeBtn.textContent = 'Удалить';
        removeBtn.addEventListener('click', () => this.remove(item.id));
        row.append(removeBtn);

        list.append(row);
      });

      this.renderTotal();
    },

    renderTotal() {
      const totalEl = document.querySelector('#cart-total');
      if (!totalEl) return;

      const subtotal = this.getTotal();
      const discountRate = this.getDiscountRate();
      const discount = Math.round(subtotal * discountRate);
      const final = subtotal - discount;

      const subtotalEl = document.querySelector('#cart-subtotal');
      const discountEl = document.querySelector('#cart-discount');
      if (subtotalEl) subtotalEl.textContent = subtotal.toLocaleString('ru-RU') + ' ₽';
      if (discountEl) {
        discountEl.textContent = discount ? '− ' + discount.toLocaleString('ru-RU') + ' ₽' : '0 ₽';
      }
      totalEl.textContent = final.toLocaleString('ru-RU') + ' ₽';
    },

    getDiscountRate() {
      const code = Storage.get('kr4_promo', '');
      return code === 'SALE10' ? 0.10 : 0;
    }
  };

  // Промокод
  const promoForm = document.querySelector('#promo-form');
  if (promoForm) {
    promoForm.addEventListener('submit', e => {
      e.preventDefault();
      const input = document.querySelector('#promo-input');
      const msg = document.querySelector('#promo-message');
      const code = (input.value || '').trim().toUpperCase();
      if (code === 'SALE10') {
        Storage.set('kr4_promo', code);
        if (msg) { msg.textContent = 'Промокод применён: скидка 10%'; msg.style.color = '#1f8a3b'; }
      } else {
        Storage.remove('kr4_promo');
        if (msg) { msg.textContent = 'Неверный промокод'; msg.style.color = 'var(--color-error)'; }
      }
      cart.renderTotal();
    });
  }

  const clearBtn = document.querySelector('#cart-clear');
  if (clearBtn) clearBtn.addEventListener('click', () => cart.clear());

  cart.updateBadge();
  cart.renderCartPage();

  window.Cart = cart;
})();