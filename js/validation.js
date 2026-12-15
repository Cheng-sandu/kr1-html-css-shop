/* =========================================================
   validation.js — валидация форм
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  const orderForm = document.getElementById('orderPageForm');
  if (orderForm) {
    const success = document.getElementById('orderPageSuccess');

    const fields = {
      name: {
        el: orderForm.querySelector('#name'),
        validate: v => {
          if (!v.trim()) return 'Введите имя';
          if (v.trim().length < 2) return 'Имя должно содержать минимум 2 символа';
          return '';
        }
      },
      email: {
        el: orderForm.querySelector('#email'),
        validate: v => {
          if (!v.trim()) return 'Введите e-mail';
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Некорректный e-mail';
          return '';
        }
      },
      phone: {
        el: orderForm.querySelector('#phone'),
        validate: v => {
          if (!v.trim()) return 'Введите телефон';
          if (!/^\+?[0-9\s\-()]{10,18}$/.test(v)) return 'Некорректный телефон';
          return '';
        }
      }
    };

    Object.keys(fields).forEach(key => {
      const f = fields[key];
      if (!f.el) return;
      const err = document.createElement('small');
      err.classList.add('field-error');
      err.style.color = 'var(--color-error)';
      err.style.display = 'none';
      err.style.marginTop = '4px';
      f.el.parentNode.insertBefore(err, f.el.nextSibling);
      f.errorEl = err;
    });

    function validateField(key) {
      const f = fields[key];
      if (!f || !f.el) return true;
      const msg = f.validate(f.el.value);
      if (f.errorEl) {
        f.errorEl.textContent = msg;
        f.errorEl.style.display = msg ? 'block' : 'none';
      }
      return !msg;
    }

    Object.keys(fields).forEach(key => {
      const f = fields[key];
      if (f.el) {
        f.el.addEventListener('blur', () => validateField(key));
        f.el.addEventListener('input', () => {
          if (f.errorEl && f.errorEl.style.display !== 'none') validateField(key);
        });
      }
    });

    orderForm.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      Object.keys(fields).forEach(k => { if (!validateField(k)) ok = false; });
      if (!ok) return;

      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      orderForm.reset();
      
      setTimeout(() => { if (success) success.hidden = true; }, 4000);
    });
  }

  const feedbackForm = document.getElementById('feedbackForm');
  if (feedbackForm) {
    const success = document.getElementById('feedbackSuccess');
    feedbackForm.addEventListener('submit', e => {
      e.preventDefault();
      if (!feedbackForm.checkValidity()) {
        feedbackForm.reportValidity();
        return;
      }
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      feedbackForm.reset();
      setTimeout(() => { if (success) success.hidden = true; }, 4000);
    });
  }
});