/* 짠순이 할매 · 알뜰 쇼핑 창고 — 카테고리 탭 + 상품 검색 */
(function () {
  'use strict';

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('.cat-section'));
  var input = document.getElementById('q');
  var note = document.getElementById('resultNote');
  var empty = document.getElementById('emptyNote');
  var main = document.getElementById('main');
  var activeCat = 'all';

  function cardsIn(sec) {
    return Array.prototype.slice.call(sec.querySelectorAll('[data-name]'));
  }

  function apply() {
    var q = (input.value || '').trim().toLowerCase();
    var searching = q.length > 0;
    document.body.classList.toggle('is-searching', searching);

    var total = 0;
    var currentTabCards = 0;

    sections.forEach(function (sec) {
      var cats = (sec.getAttribute('data-cats') || '').split(',');
      var catOk = activeCat === 'all' || cats.indexOf(activeCat) !== -1;
      var shown = 0;

      cardsIn(sec).forEach(function (card) {
        var hit = !searching || (card.getAttribute('data-name') || '').toLowerCase().indexOf(q) !== -1;
        if (hit) {
          card.hidden = false;
          shown++;
        } else {
          card.hidden = true;
        }
      });

      var visible = catOk && (!searching || shown > 0);
      sec.hidden = !visible;
      if (visible) {
        total += shown;
        if (catOk) currentTabCards += shown;
      }
    });

    if (searching && activeCat !== 'all') {
      // 검색은 전체 상품에서 훑는다 — 탭이 좁혀져 있으면 결과가 0으로 보인다
      selectTab('all', tabs[0], true);
      return;
    }

    if (searching) {
      note.hidden = false;
      note.textContent = '“' + input.value.trim() + '” 검색 결과 ' + total + '개';
      empty.hidden = total !== 0;
    } else {
      note.hidden = true;
      note.textContent = '';
      empty.hidden = true;
    }
  }

  function selectTab(cat, btn, quiet) {
    activeCat = cat;
    tabs.forEach(function (t) {
      var on = t === btn;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (btn && btn.scrollIntoView && !quiet) {
      try { btn.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); } catch (e) {}
    }
    apply();
  }

  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var wasSame = btn.classList.contains('is-active');
      selectTab(btn.getAttribute('data-cat'), btn);
      if (!wasSame || window.scrollY > 260) {
        var top = main.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
      }
    });
  });

  var timer = null;
  input.addEventListener('input', function () {
    if (timer) clearTimeout(timer);
    timer = setTimeout(apply, 120);
  });

  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      input.value = '';
      apply();
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      input.blur();
      if (activeCat !== 'all') selectTab('all', tabs[0]);
      apply();
    }
  });

  apply();
})();
