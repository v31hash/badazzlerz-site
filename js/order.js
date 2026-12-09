// Badazzlerz order form: builds an email with the chosen items.
(function () {
  var EMAIL = 'ameena@badazzlerz.venture31.com';
  var form = document.getElementById('order-form');
  if (!form) return;

  var items = Array.prototype.slice.call(form.querySelectorAll('.order-item'));
  var totalEl = document.getElementById('o-total');
  var errorEl = document.getElementById('o-error');

  // One of each item per order: each row is a checkbox.
  function qtyOf(item) {
    return item.querySelector('input[type=checkbox]').checked ? 1 : 0;
  }

  function update() {
    var total = 0;
    items.forEach(function (item) {
      var q = qtyOf(item);
      total += q * Number(item.dataset.price);
      item.classList.toggle('is-picked', q > 0);
    });
    totalEl.textContent = 'AED ' + total;
    errorEl.hidden = true;
    return total;
  }

  function showError(msg) { errorEl.textContent = msg; errorEl.hidden = false; }

  form.addEventListener('input', update);
  form.addEventListener('change', update);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var total = update();
    var nameInput = document.getElementById('o-name');
    if (total === 0) { showError('Add at least one item to your order.'); return; }
    if (!nameInput.value.trim()) { showError('Please add your name so we know who the order is from.'); nameInput.focus(); return; }

    var lines = [];
    items.forEach(function (item) {
      var q = qtyOf(item);
      if (!q) return;
      var colour = item.querySelector('select');
      var price = Number(item.dataset.price);
      lines.push('- ' + item.dataset.name +
        (colour ? ' (' + colour.value + ')' : '') +
        ' - AED ' + (q * price));
    });

    var name = document.getElementById('o-name').value.trim();
    var notes = document.getElementById('o-notes').value.trim();

    var body = 'Hi Ameena & Haniya,\n\nMy name is ' + name + ' and I would like to order:\n\n' +
      lines.join('\n') +
      '\n\nTotal: AED ' + total +
      (notes ? '\n\nNotes: ' + notes : '') +
      '\n\nI understand this order depends on availability.\n\nThanks,\n' + name;

    var subject = 'Badazzlerz order' + (name ? ' - ' + name : '');
    window.location.href = 'mailto:' + EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  });

  // "Order Classic Cup" / "Order Deluxe Cup" buttons add one cup to the form.
  document.querySelectorAll('[data-add]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var input = document.getElementById(btn.dataset.add);
      if (input) input.checked = true;
      update();
    });
  });

  update();
})();
