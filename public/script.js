// Охра — каталог фильтри жана себет
(function () {
  'use strict';

  // Фильтр каталога
  var filterButtons = document.querySelectorAll('.filters button[data-filter]');
  var cards = document.querySelectorAll('.card[data-cat]');

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = button.getAttribute('data-filter');
      filterButtons.forEach(function (b) {
        b.classList.toggle('active', b === button);
        b.setAttribute('aria-pressed', b === button ? 'true' : 'false');
      });
      cards.forEach(function (card) {
        card.hidden = filter !== 'all' && card.getAttribute('data-cat') !== filter;
      });
    });
  });

  // Себет: число сохраняется в браузере
  var countEl = document.getElementById('cart-count');
  var count = 0;
  try {
    count = parseInt(localStorage.getItem('okhra-cart'), 10) || 0;
  } catch (e) { count = 0; }
  if (count < 0 || count > 999) count = 0;
  countEl.textContent = String(count);

  // Сообщение «себетке кошулду» (только textContent — без вставки HTML)
  var toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
  var toastTimer;
  function showToast(text) {
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2500);
  }

  document.querySelectorAll('.buy').forEach(function (button) {
    button.addEventListener('click', function () {
      var card = button.closest('.card');
      var title = card ? card.querySelector('h3').textContent : '';
      count = Math.min(count + 1, 999);
      countEl.textContent = String(count);
      try { localStorage.setItem('okhra-cart', String(count)); } catch (e) {}
      showToast('Себетке кошулду: ' + title);
    });
  });

  document.querySelector('.cart').addEventListener('click', function () {
    showToast(count ? 'Себетте ' + count + ' сүрөт бар' : 'Себет бош');
  });
})();
