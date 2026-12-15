/* 짠순이 할매 핫딜 — data/products.json 하나만 고치면 사이트가 바뀝니다 */
(function () {
  'use strict';

  var DATA_URL = 'data/products.json';
  var TUK_URL = 'https://api.tuk.im/invite/ZgjsOxwt';

  var CATS = {
    owner:      { label: '사장님 필수',        group: 'owner', desc: '물티슈·화장지·장갑·포장 — 매달 다시 사는 소모품' },
    cafe:       { label: '카페 사장님',        group: 'owner', desc: '테이크아웃 컵·식자재·시럽 — 매장에서 실제 쓰는 대용량' },
    restaurant: { label: '음식점 사장님',      group: 'owner', desc: '위생백·행주·앞치마 — 주방과 홀에 늘 필요한 것' },
    kitchen:    { label: '주방',              group: 'living', desc: '키친타올·찜기·보관용기 — 살림 기본템' },
    clean:      { label: '청소·세탁',          group: 'living', desc: '세제·락스·청소포 — 빨래와 청소는 매주 돌아온다' },
    household:  { label: '주부 살림',          group: 'living', desc: '주방세제·고무장갑·정리함 — 아껴도 아까운 살림살이' },
    season:     { label: '계절·방한',          group: 'living', desc: '방한용품·가습기·김치통 — 이번 겨울 쓸 것' },
    diet:       { label: '다이어트·건강식',     group: 'living', desc: '1회 섭취 가격으로 따져 봤다 — 감량 효과는 약속하지 않는다' },
    beauty:     { label: '뷰티·스킨케어',       group: 'living', desc: '매달 다시 사는 데일리 뷰티 — 한 매·한 개 단가로 비교' },
    menu:       { label: '오늘 뭐 먹지?',      group: 'living', desc: '배달 대신 집에서 — 재료 원가로 비교한 메뉴' }
  };

  var OWNER_SUBS = ['all', 'owner', 'cafe', 'restaurant'];
  var LIVING_SUBS = ['all', 'kitchen', 'clean', 'household', 'season', 'diet', 'beauty', 'menu'];

  /* 오늘 뭐 먹지? — 배달·첫 장보기·1회 원가를 섞지 않고 따로 적는다 (2026-12-13 조사 기준) */
  var MENU_INFO = [
    { label: '① 마라탕', delivery: '20,000~30,000원', first: '22,500원', one: '약 5,600원' },
    { label: '② 족발·보쌈', delivery: '33,000~41,000원', first: '39,200원', one: '약 10,000원' },
    { label: '③ 치킨', delivery: '23,000~30,000원', first: '33,640원', one: '약 6,300원' },
    { label: '④ 삼겹살 한상', delivery: '28,000~35,000원', first: '25,870원', one: '약 6,650원' },
    { label: '⑤ 돈까스', delivery: '21,000~28,000원', first: '22,500원', one: '약 6,200원' }
  ];

  function menuStripHTML() {
    return '<div class="menus">' + MENU_INFO.map(function (m) {
      return '<div class="menu-card"><b>' + esc(m.label) + '</b>' +
        '<span class="m-line">배달 <em>' + m.delivery + '</em></span>' +
        '<span class="m-line">첫 장보기 ' + m.first + '</span>' +
        '<span class="m-line">집밥 1회 ' + m.one + '</span></div>';
    }).join('') + '</div>' +
      '<p class="menu-caveat">첫 장보기와 1회 원가는 다른 지출입니다 · 남은 재료를 다시 쓸 때만 다음 끼니 절약으로 계산했습니다</p>';
  }

  var SECTIONS = {
    hot: {
      emoji: '🔥', title: '초특급 핫딜',
      desc: '쿠팡에서 45% 넘게 깎였거나 60일 최저가로 확인된 상품만 모았습니다',
      note: '할인율은 상품을 확인한 시점의 쿠팡 표기 기준입니다',
      match: function (p) { return has(p, 'hotdeal'); },
      sort: function (a, b) { return (b.discount || 0) - (a.discount || 0); }
    },
    goldbox: {
      emoji: '⏰', title: '쿠팡 골드박스',
      desc: '골드박스에 실제로 올라온 것을 확인한 상품입니다',
      note: '골드박스는 매일 7시·19시에 바뀝니다 · 확인된 상품만 올립니다',
      match: function (p) { return has(p, 'goldbox'); }
    },
    fresh: {
      emoji: '🥬', title: '로켓프레시',
      desc: '신선식품 중 로켓프레시로 확인된 상품만 올립니다',
      note: '로켓프레시 여부는 상품마다 쿠팡에서 직접 확인한 것만 적습니다',
      match: function (p) { return has(p, 'fresh'); }
    },
    timing: {
      emoji: '📉', title: '지금이 타이밍',
      desc: '폴센트에서 60일 최저가로 확인된 상품입니다',
      note: '60일 최저가 확인 · 가격은 수시로 바뀝니다',
      match: function (p) { return has(p, 'timing'); }
    },
    review: {
      emoji: '🏆', title: '리뷰 베스트',
      desc: '상품평 개수를 직접 확인한 상품을 많은 순으로 보여드립니다',
      note: '상품평 개수는 확인 시점 기준입니다',
      match: function (p) { return p.reviewCount > 0; },
      sort: function (a, b) { return b.reviewCount - a.reviewCount; }
    },
    toss: {
      emoji: '🔵', title: '토스 핫딜',
      desc: '토스쇼핑 특가와 툭(TUK) 적립 안내',
      note: '토스쇼핑 특가는 확인된 상품만 올립니다',
      match: function (p) { return p.platform === 'toss'; }
    },
    owner: {
      emoji: '🏪', title: '사장님 추천템',
      desc: '사장님 필수 · 카페 사장님 · 음식점 사장님',
      subs: OWNER_SUBS
    },
    living: {
      emoji: '🍳', title: '주방·생활·청소·계절 추천템',
      desc: '주방 · 청소/세탁 · 주부 살림 · 계절/방한 · 다이어트 · 뷰티 · 오늘 뭐 먹지?',
      subs: LIVING_SUBS
    }
  };

  var TAB_ORDER = ['home', 'hot', 'goldbox', 'fresh', 'timing', 'review', 'toss', 'owner', 'living'];

  var state = { tab: 'home', sub: 'all', q: '', hideOff: false, products: [] };

  function has(p, tag) { return (p.tags || []).indexOf(tag) !== -1; }
  function won(n) { return n.toLocaleString('ko-KR') + '원'; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function isOff(p) { return p.soldOut || p.ended; }
  function byOffLast(a, b) { return (isOff(a) ? 1 : 0) - (isOff(b) ? 1 : 0); }
  function offLast(list) { return list.slice().sort(byOffLast); }

  function matchesQuery(p, q) {
    if (!q) return true;
    var hay = [p.name, p.tip, (CATS[p.category] || {}).label, (p.menuGroups || []).join(' ')]
      .join(' ').toLowerCase().replace(/\s+/g, '');
    return hay.indexOf(q.replace(/\s+/g, '')) !== -1;
  }

  /* ---------- 카드 ---------- */
  function basisOf(p) {
    if (has(p, 'timing')) return '60일 최저가';
    if (has(p, 'goldbox')) return '골드박스 확인';
    if (p.reviewCount) return '상품평 ' + p.reviewCount.toLocaleString('ko-KR');
    if (p.discount) return p.discount + '% 할인 확인';
    return '';
  }

  function cardHTML(p) {
    var off = isOff(p);
    var badges = '';
    if (p.discount) badges += '<span class="b b-disc">' + p.discount + '%</span>';
    if (p.new) badges += '<span class="b b-new">NEW</span>';
    var shop = p.platform === 'toss' ? '토스' : (p.platform === 'naver' ? '네이버' : '쿠팡');
    var price = p.price
      ? '<span class="price-now">' + won(p.price) + '</span>' +
        (p.originalPrice && p.originalPrice > p.price ? '<s class="price-orig">' + won(p.originalPrice) + '</s>' : '')
      : '<span class="price-now ask">가격은 쿠팡에서 확인</span>';
    var basis = basisOf(p);
    return '' +
      '<a class="card' + (off ? ' is-off' : '') + '" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' +
        '<div class="thumb">' +
          '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" width="300" height="300">' +
          '<span class="b b-shop">' + shop + '</span>' +
          (badges ? '<div class="badges">' + badges + '</div>' : '') +
          (off ? '<span class="off-mark">' + (p.soldOut ? '품절' : '핫딜 종료') + '</span>' : '') +
        '</div>' +
        '<div class="card-body">' +
          '<p class="card-name">' + esc(p.name) + '</p>' +
          '<p class="card-tip">' + esc(p.tip) + '</p>' +
          '<div class="card-price">' + price + '</div>' +
          (basis ? '<span class="card-basis">' + esc(basis) + '</span>' : '') +
        '</div>' +
      '</a>';
  }

  function gridHTML(list, rank) {
    if (!list.length) return '';
    return '<div class="grid' + (rank ? ' rank' : '') + '">' + list.map(cardHTML).join('') + '</div>';
  }

  function emptyHTML(emoji, title, body, ctaLabel, ctaTab) {
    return '<div class="empty"><div class="em">' + emoji + '</div><b>' + esc(title) + '</b><p>' + body + '</p>' +
      (ctaLabel ? '<a class="cta" href="#' + ctaTab + '">' + esc(ctaLabel) + '</a>' : '') + '</div>';
  }
  function tukHTML() {
    return '<div class="tuk">' +
      '<div class="tuk-tx"><b>💸 결제 전에 툭(TUK) 한 번 거쳐가기</b>' +
      '<p>쿠팡 최대 3% · 네이버쇼핑 1.5% · 토스쇼핑 최대 4.5% 적립<br>적립률과 지급 조건은 툭 앱에서 확인하세요</p></div>' +
      '<a href="' + TUK_URL + '" target="_blank" rel="noopener noreferrer">툭 시작하기</a>' +
      '</div>';
  }

  /* ---------- 탭 / 서브 ---------- */
  function tabList() {
    return TAB_ORDER.map(function (id) {
      var label, n = 0;
      if (id === 'home') { label = '🏠 홈'; n = state.products.length; }
      else {
        var s = SECTIONS[id];
        label = s.emoji + ' ' + s.title;
        if (s.match) n = state.products.filter(s.match).length;
        else n = state.products.filter(function (p) { return CATS[p.category] && CATS[p.category].group === id; }).length;
      }
      return { id: id, label: label, n: n };
    });
  }

  function renderTabs() {
    document.getElementById('tabs').innerHTML = tabList().map(function (t) {
      return '<button class="tab" role="tab" data-tab="' + t.id + '" aria-selected="' + (state.tab === t.id) + '">' +
        esc(t.label) + '<span class="n">' + t.n + '</span></button>';
    }).join('');
  }

  function renderSubs() {
    var box = document.getElementById('subs');
    var s = SECTIONS[state.tab];
    if (!s || !s.subs) { box.hidden = true; box.innerHTML = ''; return; }
    box.hidden = false;
    box.innerHTML = s.subs.map(function (key) {
      var label = key === 'all' ? '전체' : CATS[key].label;
      return '<button class="chip" data-sub="' + key + '" aria-pressed="' + (state.sub === key) + '">' + esc(label) + '</button>';
    }).join('');
    var active = box.querySelector('[aria-pressed="true"]');
    if (active) box.scrollLeft = Math.max(0, active.offsetLeft - (box.clientWidth - active.offsetWidth) / 2);
  }

  /* ---------- 홈 ---------- */
  function homeHTML() {
    var ps = state.products;
    var hot = offLast(ps.filter(SECTIONS.hot.match).slice().sort(SECTIONS.hot.sort)).slice(0, 6);
    var timing = offLast(ps.filter(SECTIONS.timing.match)).slice(0, 4);
    var reviewTop = offLast(ps.filter(SECTIONS.review.match).slice().sort(SECTIONS.review.sort)).slice(0, 4);
    var ownerN = ps.filter(function (p) { return CATS[p.category] && CATS[p.category].group === 'owner'; }).length;
    var livingN = ps.filter(function (p) { return CATS[p.category] && CATS[p.category].group === 'living'; }).length;

    var html = '' +
      '<section class="hero">' +
        '<h2>짠순이 할매가 오늘 <em>' + ps.length + '개</em> 골라 놨어요</h2>' +
        '<p>쿠팡·토스에서 직접 보고, 60일 최저가인지 따져서 올립니다</p>' +
        '<div class="stat-row">' +
          '<a class="stat" href="#hot">🔥 핫딜 <b>' + ps.filter(SECTIONS.hot.match).length + '</b></a>' +
          '<a class="stat" href="#timing">📉 60일 최저가 <b>' + ps.filter(SECTIONS.timing.match).length + '</b></a>' +
          '<a class="stat" href="#review">🏆 리뷰 베스트 <b>' + ps.filter(SECTIONS.review.match).length + '</b></a>' +
          '<a class="stat" href="#goldbox">⏰ 골드박스 <b>' + ps.filter(SECTIONS.goldbox.match).length + '</b></a>' +
          '<a class="stat" href="#owner">🏪 사장님 <b>' + ownerN + '</b></a>' +
          '<a class="stat" href="#living">🍳 살림 <b>' + livingN + '</b></a>' +
        '</div>' +
      '</section>';

    if (timing.length) {
      html += '<section class="sect"><div class="sect-head"><h2>📉 지금이 제일 싸요</h2>' +
        '<a class="more" href="#timing">전체 보기</a></div>' +
        '<p class="sect-desc">폴센트에서 60일 최저가로 확인된 상품</p>' + gridHTML(timing, true) + '</section>';
    }
    if (hot.length) {
      html += '<section class="sect"><div class="sect-head"><h2>🔥 오늘의 초특급 핫딜</h2>' +
        '<a class="more" href="#hot">전체 보기</a></div>' +
        '<p class="sect-desc">할인율 높은 순서로 골랐어요</p>' + gridHTML(hot, true) + '</section>';
    }
    if (reviewTop.length) {
      html += '<section class="sect"><div class="sect-head"><h2>🏆 많이 사 본 상품</h2>' +
        '<a class="more" href="#review">전체 보기</a></div>' +
        '<p class="sect-desc">상품평 개수를 확인한 상품</p>' + gridHTML(reviewTop) + '</section>';
    }

    html += '<section class="sect"><div class="sect-head"><h2>코너 바로가기</h2></div><div class="tiles">' +
      TAB_ORDER.slice(1).map(function (id) {
        var s = SECTIONS[id];
        var n = s.match ? state.products.filter(s.match).length
          : state.products.filter(function (p) { return CATS[p.category] && CATS[p.category].group === id; }).length;
        return '<a class="tile" href="#' + id + '"><span class="em">' + s.emoji + '</span>' +
          '<span class="tx"><b>' + esc(s.title) + '</b><span>' + n + '개 상품</span></span></a>';
      }).join('') + '</div></section>';

    html += '<section class="sect">' + tukHTML() + '</section>';
    return html;
  }

  /* ---------- 섹션 ---------- */
  function selectFor(tab, sub) {
    var ps = state.products;
    if (tab === 'owner' || tab === 'living') {
      var group = tab;
      var keys = tab === 'owner' ? OWNER_SUBS.slice(1) : LIVING_SUBS.slice(1);
      if (sub && sub !== 'all' && keys.indexOf(sub) !== -1) keys = [sub];
      return keys.map(function (k) {
        return { key: k, list: ps.filter(function (p) { return p.category === k; }) };
      });
    }
    var s = SECTIONS[tab];
    var list = s.match ? ps.filter(s.match) : [];
    if (s.sort) list = list.slice().sort(s.sort);
    return [{ key: null, list: list }];
  }

  function applyOff(list) {
    var out = list.slice().sort(byOffLast);
    if (state.hideOff) out = out.filter(function (p) { return !isOff(p); });
    return out;
  }

  function sectionHTML(tab) {
    var s = SECTIONS[tab];
    var q = state.q;
    var html = '';
    var groups = selectFor(tab, state.sub);

    if (q) {
      var found = state.products.filter(function (p) { return matchesQuery(p, q); });
      found = applyOff(found);
      html += '<div class="toolbar"><span class="result">"' + esc(q) + '" 검색 결과 <b>' + found.length + '</b>개</span>' + toggleHTML() + '</div>';
      html += found.length ? gridHTML(found) : emptyHTML('🔍', '찾는 상품이 없어요',
        '다른 말로 한 번 더 찾아보세요 (예: 세제, 물티슈, 마라탕)', '전체 상품 보기', 'hot');
      return html;
    }

    if (tab === 'toss') {
      var tossList = applyOff(state.products.filter(s.match));
      html += '<div class="toolbar"><span class="result">토스 핫딜' + (tossList.length ? ' · <b>' + tossList.length + '</b>개' : '') + '</span>' + toggleHTML() + '</div>';
      html += '<div class="sect-note">' + esc(s.note) + '</div>';
      html += tukHTML();
      if (tossList.length) {
        html += '<div style="height:16px"></div>' + gridHTML(tossList);
      } else {
        html += '<div style="height:16px"></div>' + emptyHTML('🔵', '토스쇼핑 특가는 아직 비어 있어요',
          '토스쇼핑 특가는 하루에도 여러 번 바뀌어서, 확인한 상품만 올립니다.<br>지금은 툭(TUK)으로 토스쇼핑 적립부터 챙기세요.',
          '오늘 핫딜 보기', 'hot');
      }
      return html;
    }

    var total = 0;
    groups.forEach(function (g) { total += applyOff(g.list).length; });

    html += '<div class="toolbar"><span class="result">' + esc(s.title) +
      (total ? ' · <b>' + total + '</b>개' : '') + '</span>' + toggleHTML() + '</div>';
    if (s.note) html += '<div class="sect-note">' + esc(s.note) + '</div>';

    var anyRendered = false;
    groups.forEach(function (g) {
      var list = applyOff(g.list);
      var info = g.key ? CATS[g.key] : null;
      if (!list.length && !info) {
        if (tab === 'fresh') {
          html += emptyHTML('🥬', '로켓프레시로 확인된 상품이 아직 없어요',
            '로켓프레시 상품은 하루 만에 품절되기도 해서, 쿠팡에서 직접 확인한 것만 올립니다.<br>신선식품은 다이어트·건강식과 오늘 뭐 먹지? 코너에서 바로 볼 수 있어요.',
            '다이어트·건강식 보기', 'living/diet');
          anyRendered = true;
        } else if (tab === 'goldbox') {
          html += emptyHTML('⏰', '골드박스에 확인된 상품이 없어요',
            '골드박스는 매일 7시·19시에 새로 열립니다.<br>다른 핫딜부터 둘러보세요.', '초특급 핫딜 보기', 'hot');
          anyRendered = true;
        } else if (tab === 'timing') {
          html += emptyHTML('📉', '60일 최저가 상품이 없어요',
            '폴센트에서 최저가로 확인된 상품이 아직 없습니다.', '오늘 핫딜 보기', 'hot');
          anyRendered = true;
        } else if (tab === 'review') {
          html += emptyHTML('🏆', '리뷰 개수를 확인한 상품이 없어요',
            '상품평 개수는 직접 확인한 것만 적습니다.', '오늘 핫딜 보기', 'hot');
          anyRendered = true;
        }
        return;
      }
      if (!list.length) return;
      anyRendered = true;
      if (info) {
        html += '<section class="sect"><div class="sect-head"><h2>' + esc(info.label) +
          '<span class="n" style="font-weight:600;font-size:12px;color:#8a8395;margin-left:6px">' + list.length + '개</span></h2></div>' +
          '<p class="sect-desc">' + esc(info.desc) + '</p>' +
          (g.key === 'menu' ? menuStripHTML() : '') + gridHTML(list) + '</section>';
      } else {
        html += gridHTML(list, tab === 'hot' || tab === 'timing');
      }
    });

    if (!anyRendered) {
      html += emptyHTML('🧺', '이 코너는 아직 비어 있어요', '상품이 올라오면 여기에 보입니다.', '홈으로', 'home');
    }
    return html;
  }

  function toggleHTML() {
    return '<label class="toggle"><input type="checkbox" id="hide-off"' + (state.hideOff ? ' checked' : '') + '>품절·종료 숨기기</label>';
  }

  /* ---------- 렌더 ---------- */
  function render() {
    var main = document.getElementById('main');
    main.innerHTML = state.tab === 'home' && !state.q ? homeHTML() : sectionHTML(state.tab);
    renderTabs();
    renderSubs();
    window.scrollTo(0, 0);
  }

  function go(tab, sub) {
    var parts = String(tab || '').split('/');
    tab = parts[0];
    if (!SECTIONS[tab] && tab !== 'home') tab = 'home';
    state.tab = tab;
    state.sub = (tab === 'owner' || tab === 'living') && sub ? sub : (parts[1] || 'all');
    state.q = '';
    var input = document.getElementById('q');
    input.value = '';
    document.getElementById('q-clear').hidden = true;
    if (location.hash !== '#' + tab) history.replaceState(null, '', '#' + tab);
    render();
  }

  function boot(data) {
    state.products = (data.products || []).filter(function (p) { return p && p.name; });
    document.getElementById('tagline').textContent = data.tagline || '매일 확인한 알뜰 상품만 골라 놓았습니다';
    document.getElementById('updated').textContent = data.updatedAt ? '최근 정리: ' + data.updatedAt : '';

    var hash = (location.hash || '').replace('#', '');
    var hparts = hash.split('/');
    state.tab = (hparts[0] && (hparts[0] === 'home' || SECTIONS[hparts[0]])) ? hparts[0] : 'home';
    state.sub = hparts[1] || 'all';
    try { state.hideOff = localStorage.getItem('hideOff') === '1'; } catch (e) {}

    document.getElementById('tabs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-tab]');
      if (b) go(b.dataset.tab);
    });
    document.getElementById('subs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-sub]');
      if (!b) return;
      state.sub = b.dataset.sub;
      document.getElementById('main').innerHTML = sectionHTML(state.tab);
      renderSubs();
      window.scrollTo({ top: 0 });
    });
    document.getElementById('main').addEventListener('change', function (e) {
      if (e.target.id !== 'hide-off') return;
      state.hideOff = e.target.checked;
      try { localStorage.setItem('hideOff', state.hideOff ? '1' : '0'); } catch (err) {}
      document.getElementById('main').innerHTML = sectionHTML(state.tab);
    });

    var input = document.getElementById('q');
    var clear = document.getElementById('q-clear');
    var timer = null;
    input.addEventListener('input', function () {
      clear.hidden = !input.value;
      clearTimeout(timer);
      timer = setTimeout(function () {
        var q = input.value.trim();
        if (q === state.q) return;
        state.q = q;
        if (q && state.tab === 'home') { state.tab = 'hot'; history.replaceState(null, '', '#hot'); }
        document.getElementById('main').innerHTML = sectionHTML(state.tab);
        renderTabs();
      }, 180);
    });
    clear.addEventListener('click', function () {
      input.value = ''; clear.hidden = true; state.q = '';
      document.getElementById('main').innerHTML = sectionHTML(state.tab);
      renderTabs();
      input.focus();
    });

    window.addEventListener('hashchange', function () {
      var h = (location.hash || '').replace('#', '');
      if (h && h.split('/')[0] !== state.tab) go(h);
    });

    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a.cta, .tile, .stat, a.more');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (href.charAt(0) !== '#') return;
      e.preventDefault();
      go(href.slice(1));
    });

    render();
  }

  fetch(DATA_URL, { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(boot)
    .catch(function (err) {
      document.getElementById('main').innerHTML =
        '<div class="errbox"><b>상품 목록을 불러오지 못했습니다.</b><br>' +
        '이 페이지는 <code>data/products.json</code> 파일을 읽어서 상품을 보여줍니다. ' +
        '인터넷 주소로 열었을 때만 정상 동작하고, 내 컴퓨터에서 파일을 직접 열면 막힐 수 있습니다.<br>' +
        '<span style="color:#a9a2b3;font-size:12px">(' + esc(err.message) + ')</span></div>';
    });
})();
