// Badazzlerz order form: builds an email with the chosen items.
(function () {
  var EMAIL = 'ameena@badazzlerz.venture31.com';
  var form = document.getElementById('order-form');
  if (!form) return;

  var items = Array.prototype.slice.call(form.querySelectorAll('.order-item'));
  var totalEl = document.getElementById('o-total');
  var errorEl = document.getElementById('o-error');

  function qtyOf(item) {
    var n = parseInt(item.querySelector('input[type=number]').value, 10);
    return isNaN(n) || n < 0 ? 0 : Math.min(n, 20);
  }

  function update() {
    var total = 0;
    items.forEach(function (item) {
      var q = qtyOf(item);
      total += q * Number(item.dataset.price);
      item.classList.toggle('is-picked', q > 0);
    });
    totalEl.textContent = 'AED ' + total;
    if (total > 0) errorEl.hidden = true;
    return total;
  }

  form.addEventListener('input', update);
  form.addEventListener('change', update);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var total = update();
    if (total === 0) { errorEl.hidden = false; return; }

    var lines = [];
    items.forEach(function (item) {
      var q = qtyOf(item);
      if (!q) return;
      var colour = item.querySelector('select');
      var price = Number(item.dataset.price);
      lines.push('- ' + q + ' x ' + item.dataset.name +
        (colour ? ' (' + colour.value + ')' : '') +
        ' - AED ' + (q * price));
    });

    var name = document.getElementById('o-name').value.trim();
    var notes = document.getElementById('o-notes').value.trim();

    var body = 'Hi Ameena & Haniya,\n\nI would like to order:\n\n' +
      lines.join('\n') +
      '\n\nTotal: AED ' + total +
      (notes ? '\n\nNotes: ' + notes : '') +
      '\n\nThanks,\n' + (name || '');

    var subject = 'Badazzlerz order' + (name ? ' - ' + name : '');
    window.location.href = 'mailto:' + EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  });

  // "Order Classic Cup" / "Order Deluxe Cup" buttons add one cup to the form.
  document.querySelectorAll('[data-add]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var input = document.getElementById(btn.dataset.add);
      if (input && qtyOf(input.closest('.order-item')) === 0) input.value = 1;
      update();
    });
  });

  update();
})();
