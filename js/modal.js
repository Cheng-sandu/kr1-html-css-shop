/* =========================================================
   modal.js — модальное окно заявки + модальное окно товара
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  
  // --- Модалка заявки ---
  const orderModal = document.getElementById('orderModal');
  if (orderModal) {
    const form = document.getElementById('orderForm');
    const productField = document.getElementById('productField');
    const topicSelect = document.getElementById('topic');
    const closeElements = orderModal.querySelectorAll('[data-close-modal]');
    let lastFocused = null;

    function openOrderModal(product = '') {
      lastFocused = document.activeElement;
      productField.value = product;
      if (product) {
        topicSelect.value = product;
        if (topicSelect.value !== product) topicSelect.value = 'Другое';
      }
      orderModal.classList.add('is-open');
      orderModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      const firstInput = form.querySelector('input, select, textarea');
      if (firstInput) firstInput.focus();
      document.addEventListener('keydown', onKeydown);
    }

    function closeOrderModal() {
      orderModal.classList.remove('is-open');
      orderModal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', onKeydown);
      if (lastFocused) lastFocused.focus();
    }

    function onKeydown(e) {
      if (e.key === 'Escape') closeOrderModal();
    }

    document.addEventListener('click', e => {
      if (e.target.closest('.btn-order')) {
        const btn = e.target.closest('.btn-order');
        openOrderModal(btn.dataset.product || '');
      }
    });

    closeElements.forEach(el => el.addEventListener('click', closeOrderModal));

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const successMsg = document.createElement('div');
      successMsg.className = 'form-success';
      successMsg.setAttribute('role', 'status');
      successMsg.textContent = 'Заявка успешно отправлена!';
      form.style.display = 'none';
      form.parentNode.insertBefore(successMsg, form.nextSibling);

      setTimeout(() => {
        closeOrderModal();
        form.reset();
        form.style.display = '';
        productField.value = '';
        successMsg.remove();
      }, 2000);
    });
  }

  // --- Модалка товара ---
  const productModal = document.getElementById('productModal');
  if (productModal) {
    const overlay = productModal.querySelector('.modal-overlay');
    const closeBtn = productModal.querySelector('[data-close-product]');
    const titleEl = productModal.querySelector('#pm-title');
    const priceEl = productModal.querySelector('#pm-price');
    const categoryEl = productModal.querySelector('#pm-category');
    const descEl = productModal.querySelector('#pm-desc');
    const addBtn = productModal.querySelector('#pm-add');
    let currentProduct = null;

    window.ProductModal = {
      open(product) {
        currentProduct = product;
        titleEl.textContent = product.title;
        priceEl.textContent = product.price.toLocaleString('ru-RU') + ' ₽';
        categoryEl.textContent = product.category; // выводим код категории
        descEl.textContent = product.description;
        addBtn.disabled = !product.isAvailable;
        addBtn.textContent = product.isAvailable ? 'В корзину' : 'Нет в наличии';
        productModal.classList.add('is-open');
        productModal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
      },
      close() {
        productModal.classList.remove('is-open');
        productModal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
      }
    };

    if (overlay) overlay.addEventListener('click', () => window.ProductModal.close());
    if (closeBtn) closeBtn.addEventListener('click', () => window.ProductModal.close());

    addBtn.addEventListener('click', () => {
      if (currentProduct && window.Cart) {
        window.Cart.add(currentProduct.id);
        window.ProductModal.close();
      }
    });
  }
});