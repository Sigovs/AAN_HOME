/* The Blog (ferrari-blog.html): search by keyword and sort, as the stock
   list does (js/inventory.js). Every word typed must appear in the article
   (title, category, text); the cards are re-ordered in place. Without
   script every article shows, newest first. */
(function () {
  var grid = document.querySelector('[data-blog-grid]');
  if (!grid) return;
  var items = [].slice.call(grid.children);
  var form = document.querySelector('.pr-blog__search');
  var search = form.querySelector('input');
  var clr = form.querySelector('.pr-search__clear');
  var sort = document.querySelector('.pr-order__select');
  var countEl = document.querySelector('[data-count]');
  var noun = document.querySelector('[data-noun]');
  var empty = document.querySelector('.pr-empty');

  var apply = function () {
    var words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var shown = 0;
    items.forEach(function (li) {
      var text = li.getAttribute('data-text');
      var ok = words.every(function (w) { return text.indexOf(w) > -1; });
      li.hidden = !ok;
      if (ok) shown++;
    });
    countEl.textContent = shown;
    noun.textContent = shown === 1 ? 'article' : 'articles';
    empty.hidden = shown > 0;
    clr.hidden = !search.value;
  };
  var order = function () {
    var v = sort.value;
    items.slice().sort(function (a, b) {
      if (v === 'az') return a.getAttribute('data-title').localeCompare(b.getAttribute('data-title'));
      var x = a.getAttribute('data-date'), y = b.getAttribute('data-date');
      var d = x < y ? -1 : x > y ? 1 : 0;
      return v === 'old' ? d : -d;
    }).forEach(function (li) { grid.appendChild(li); });
  };
  var clear = function () { search.value = ''; apply(); search.focus(); };

  search.addEventListener('input', apply);
  clr.addEventListener('click', clear);
  document.querySelector('.pr-empty [data-clear]').addEventListener('click', clear);
  form.addEventListener('submit', function (e) { e.preventDefault(); apply(); search.blur(); });
  sort.addEventListener('change', order);
})();
