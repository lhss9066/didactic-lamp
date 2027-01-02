/* 짠순이 할매 핫딜 — data/products.json 하나만 고치면 사이트가 바뀝니다 */
(function () {
  'use strict';

  var DATA_URL = 'data/products.json';
  var TODAY_DEALS_URL = 'data/today-deals.json';
  var TUK_URL = 'https://api.tuk.im/invite/ZgjsOxwt';

  /* 카테고리 아이콘 — 할매 캐릭터 아이콘 12종(cat_01~cat_12.webp)을 그대로 쓴다.
     cat_12는 홈카페·티타임용(커피와 케이크를 든 할매). 아래 선 아이콘 세트는 캐릭터 그림이 없는
     칸(전체 상품·새 상품 등)의 대체용으로만 남긴다. */
  var CAT_IMG = {
    lowest: 'cat_01', today: 'cat_02', review: 'cat_03', value: 'cat_04',
    owner: 'cat_05', eat: 'cat_06', diet: 'cat_07', beauty: 'cat_08',
    hair: 'cat_09', solo: 'cat_10', pet: 'cat_11', homecafe: 'cat_12',
    travel: 'cat_travel'
  };

  var ICONS = {
    lowest: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    today: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/>',
    review: '<path d="M12 3.2l2.6 5.4 5.9.8-4.3 4.2 1.1 5.9L12 16.7 6.7 19.5l1.1-5.9L3.5 9.4l5.9-.8z"/>',
    value: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6.5A2.5 2.5 0 0 1 4 17.5z"/><path d="M20 10h-3.2a2 2 0 0 0 0 4H20"/>',
    owner: '<path d="M4 9h16v11H4z"/><path d="M4 9 6 4h12l2 5"/><path d="M9.5 20v-5h5v5"/>',
    eat: '<path d="M3.2 11h17.6c0 4.4-3.6 8-8 8h-1.6c-4.4 0-8-3.6-8-8z"/><path d="M8.3 8.2c0-1.4 1.2-1.8 1.2-3.2"/><path d="M13 8.2c0-1.4 1.2-1.8 1.2-3.2"/>',
    diet: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2.5 21c0-3 1.8-5.4 5.1-6C14 14.2 16.5 12 17.5 11"/>',
    beauty: '<path d="M12 21.5a6.7 6.7 0 0 0 6.7-6.7c0-1.9-1-3.7-2.9-5.2-1.9-1.6-3.3-3.8-3.8-6.2-.5 2.4-1.9 4.6-3.8 6.2-1.9 1.5-2.9 3.3-2.9 5.2A6.7 6.7 0 0 0 12 21.5z"/><path d="M9.6 14.6a2.4 2.4 0 0 0 2.4 2.4"/>',
    hair: '<circle cx="6" cy="6.5" r="2.7"/><circle cx="6" cy="17.5" r="2.7"/><path d="M20 3.5 8.2 15.3"/><path d="M14.2 14.4 20 20.5"/><path d="M8.2 8.7 11 11.5"/>',
    solo: '<path d="M3.5 9.7 12 3.3l8.5 6.4V20a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z"/><path d="M9.4 21v-7.4h5.2V21"/>',
    pet: '<circle cx="7.3" cy="9.2" r="1.9"/><circle cx="12" cy="7.1" r="1.9"/><circle cx="16.7" cy="9.2" r="1.9"/><path d="M12 12.4c2.8 0 5 2.1 5 4.1 0 1.5-1.2 2.7-2.8 2.7-.9 0-1.3-.4-2.2-.4s-1.3.4-2.2.4c-1.6 0-2.8-1.2-2.8-2.7 0-2 2.2-4.1 5-4.1z"/>',
    homecafe: '<path d="M4.5 8.5h11v5.2a4 4 0 0 1-4 4h-3a4 4 0 0 1-4-4z"/><path d="M15.5 10h1.8a2.2 2.2 0 0 1 0 4.4h-1.8"/><path d="M4 21h13"/>',
    all: '<path d="M4.5 9.5h15l-1.2 9.4a2 2 0 0 1-2 1.8H7.7a2 2 0 0 1-2-1.8z"/><path d="M8.8 9.5V7a3.2 3.2 0 0 1 6.4 0v2.5"/>',
    fresh: '<path d="M12 21v-7"/><path d="M12 14c-3.6 0-6.5-2.9-6.5-6.5C9.1 7.5 12 10.4 12 14z"/><path d="M12 14c3.6 0 6.5-2.9 6.5-6.5C14.9 7.5 12 10.4 12 14z"/>',
    travel: '<rect x="5" y="7.5" width="14" height="13" rx="2.6"/><path d="M9 7.5V5.6A1.6 1.6 0 0 1 10.6 4h2.8A1.6 1.6 0 0 1 15 5.6v1.9"/><path d="M9.2 11.5v5.2"/><path d="M14.8 11.5v5.2"/>'
  };

  function iconSVG(id) {
    var paths = ICONS[id];
    if (!paths) return '';
    return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }

  var CATS = {
    owner:      { label: '사장님 필수',        group: 'owner', desc: '물티슈·화장지·장갑·포장 — 매달 다시 사는 소모품' },
    cafe:       { label: '카페 사장님',        group: 'owner', desc: '테이크아웃 컵·식자재·시럽 — 매장에서 실제 쓰는 대용량' },
    restaurant: { label: '음식점 사장님',      group: 'owner', desc: '위생백·행주·앞치마 — 주방과 홀에 늘 필요한 것' },
    kitchen:    { label: '주방',              group: 'living', desc: '키친타올·찜기·보관용기 — 살림 기본템' },
    clean:      { label: '청소·세탁',          group: 'living', desc: '세제·락스·청소포 — 빨래와 청소는 매주 돌아온다' },
    household:  { label: '주부 살림',          group: 'living', desc: '주방세제·고무장갑·정리함 — 아껴도 아까운 살림살이' },
    season:     { label: '계절·방한',          group: 'living', desc: '방한용품·가습기·김치통 — 이번 겨울 쓸 것' },
    diet:       { label: '건강·다이어트',       group: 'living', desc: '1회 섭취 가격으로 따져 봤다 — 감량 효과는 약속하지 않는다' },
    beauty:     { label: '할매 피부관리',        group: 'living', desc: '매달 다시 사는 데일리 뷰티 — 한 매·한 개 단가로 비교' },
    hair:       { label: '헤어관리',            group: 'living', desc: '샴푸·두피 케어 — 한 통·한 mL 단가로 비교' },
    menu:       { label: '오늘 뭐 먹지?',      group: 'living', desc: '배달 대신 집에서 — 재료 원가로 비교한 메뉴' },
    pet:        { label: '반려동물',           group: 'living', desc: '강아지·고양이 사료와 용품 — 확인한 상품만' },
    homecafe:   { label: '홈카페·티타임',      group: 'living', desc: '커피·차·디저트 — 집에서 마시는 한 잔의 값으로 비교' },
    travel:     { label: '할매가 찜한 여행',     group: 'travel', desc: '리뷰·후기 깐깐하게 보고 할매가 찜한 숙소와 여행 아이템' }
  };

  var OWNER_SUBS = ['all', 'owner', 'cafe', 'restaurant'];
  var VALUE_SUBS = ['all', 'kitchen', 'clean', 'household', 'season'];

  /* 오늘 뭐 먹지? — 배달·첫 장보기·1회 원가를 섞지 않고 따로 적는다 (2026-12-13 조사 기준) */
  var MENU_INFO = [
    { label: '① 마라탕', photo: 'menu_01', alt: '마라탕 완성 사진', delivery: '20,000~30,000원', first: '22,500원', one: '약 5,600원' },
    { label: '② 족발·보쌈', photo: 'menu_02', alt: '족발·보쌈 완성 사진', delivery: '33,000~41,000원', first: '39,200원', one: '약 10,000원' },
    { label: '③ 치킨', photo: 'menu_03', alt: '치킨 완성 사진', delivery: '23,000~30,000원', first: '33,640원', one: '약 6,300원' },
    { label: '④ 삼겹살 한상', photo: 'menu_04', alt: '삼겹살 한상 완성 사진', delivery: '28,000~35,000원', first: '25,870원', one: '약 6,650원' },
    { label: '⑤ 돈까스', photo: 'menu_05', alt: '돈까스 완성 사진', delivery: '21,000~28,000원', first: '22,500원', one: '약 6,200원' }
  ];

  function menuStripHTML() {
    return '<div class="menus">' + MENU_INFO.map(function (m) {
      var on = state.menu === m.label;
      return '<button type="button" class="menu-card' + (on ? ' on' : '') + '" data-menu="' + esc(m.label) + '">' +
        '<img class="m-photo" src="assets/img/' + m.photo + '.webp" alt="' + esc(m.alt) + '" loading="lazy" decoding="async">' +
        '<b>' + esc(m.label) + '</b>' +
        '<span class="m-line">배달 <em>' + m.delivery + '</em></span>' +
        '<span class="m-line">첫 장보기 ' + m.first + '</span>' +
        '<span class="m-line">집밥 1회 ' + m.one + '</span>' +
        '<span class="m-more">' + (on ? '전체 재료 보기' : '재료 보기') + ' ›</span></button>';
    }).join('') + '</div>' +
      '<p class="menu-caveat">첫 장보기와 1회 원가는 다른 지출입니다 · 남은 재료를 다시 쓸 때만 다음 끼니 절약으로 계산했습니다<br>카드를 누르면 그 메뉴 재료만 모아 보여 줍니다</p>';
  }

  /* 홈카페·티타임 노출 순서 — 디저트 → 마실 것 → 곁들임. 여기 없는 새 상품은 맨 앞에 온다. */
  var HOME_CAFE_ORDER = [124, 67, 68, 122, 123, 66, 24, 22, 23, 20, 79];
  function cafeRank(p) {
    var i = HOME_CAFE_ORDER.indexOf(Number(p.no));
    return i === -1 ? -1 : i;
  }

  var SECTIONS = {
    all: {
      emoji: '🛍️', title: '전체 상품',
      desc: '할매가 직접 확인해서 올린 상품 전체입니다',
      note: '품절·종료된 상품은 흐리게 표시되고 맨 뒤로 갑니다',
      match: function () { return true; }
    },
    lowest: {
      emoji: '🔥', title: '역대급 핫딜',
      desc: '폴센트에서 60일 최저가·역대 최저가로 확인된 상품만 모았습니다',
      note: '가격 기록은 확인한 시점 기준입니다 · 확인 안 된 상품은 넣지 않습니다',
      match: function (p) { return has(p, 'lowest'); }
    },
    today: {
      emoji: '⏰', title: '오늘만 특가',
      desc: '오늘 확인한 할인 상품과 골드박스 상품입니다',
      note: '할인율은 상품을 확인한 시점의 쿠팡 표기 기준입니다',
      match: function (p) { return has(p, 'today'); },
      sort: function (a, b) { return (b.discount || 0) - (a.discount || 0); }
    },
    review: {
      emoji: '🏆', title: '할매 추천템',
      desc: '상품평 개수를 직접 확인한 상품을 많은 순으로 보여드립니다',
      note: '상품평 개수는 확인 시점 기준입니다',
      match: function (p) { return p.reviewCount > 0 && p.category !== 'travel'; },
      sort: function (a, b) { return b.reviewCount - a.reviewCount; }
    },
    travel: {
      emoji: '🧳', title: '할매가 찜한 여행',
      desc: '리뷰·후기 깐깐하게 보고 할매가 찜한 숙소와 여행 아이템',
      note: '숙소 요금은 매일 변하기 때문에 표시하지 않습니다 · 여행 아이템 가격·후기 수는 확인한 시점 기준 · 예약 전 예약처에서 최종 확인하세요',
      match: function (p) { return p.category === 'travel'; }
    },
    value: {
      emoji: '💰', title: '가성비 꿀템',
      desc: '주방 · 청소/세탁 · 주부 살림 · 계절/방한',
      subs: VALUE_SUBS
    },
    diet: {
      emoji: '🥗', title: '건강·다이어트',
      desc: '1회 섭취 가격으로 따져 봤습니다 — 감량 효과는 약속하지 않습니다',
      match: function (p) { return p.category === 'diet'; }
    },
    beauty: {
      emoji: '💄', title: '할매 피부관리',
      desc: '매달 다시 사는 데일리 뷰티 — 한 매·한 개 단가로 비교',
      match: function (p) { return p.category === 'beauty'; }
    },
    hair: {
      emoji: '✂️', title: '할매 헤어관리',
      desc: '매일 쓰는 샴푸·두피 케어 — 확인한 상품만 올립니다',
      note: '가격·할인율은 확인한 시점 기준입니다 · 상품평 수는 확인된 것만 적습니다',
      match: function (p) { return p.category === 'hair' || has(p, 'hair'); }
    },
    solo: {
      emoji: '🏠', title: '자취생 절약템',
      desc: '1인가구가 먼저 사는 살림 기본템 — 세제·수납·방한·식비 절약',
      note: '자취 살림에 바로 쓰는 것만 골랐습니다 · 품절·종료는 흐리게 표시',
      match: function (p) { return has(p, 'solo'); }
    },
    owner: {
      emoji: '🛒', title: '사장님 장사템',
      desc: '사장님 필수 · 카페 사장님 · 음식점 사장님',
      subs: OWNER_SUBS
    },
    eat: {
      emoji: '🍽️', title: '오늘 뭐 먹지?',
      desc: '배달 대신 집에서 — 재료 원가로 비교한 5가지 메뉴',
      note: '배달비·첫 장보기·1회 원가를 섞지 않고 따로 적었습니다',
      match: function (p) { return p.category === 'menu'; }
    },
    fresh: {
      emoji: '🥬', title: '로켓프레시',
      desc: '신선식품 중 로켓프레시로 확인된 상품만 올립니다',
      note: '로켓프레시 여부는 상품마다 쿠팡에서 직접 확인한 것만 적습니다',
      match: function (p) { return has(p, 'fresh'); }
    },
    pet: {
      emoji: '🐾', title: '댕냥이 추천템',
      desc: '강아지·고양이 사료와 용품 — 할매가 직접 확인한 상품만 모았습니다',
      note: '확인한 상품만 올립니다 · 품절·종료된 상품은 흐리게 표시되고 맨 뒤로 갑니다',
      match: function (p) { return p.category === 'pet' || has(p, 'pet'); }
    },
    homecafe: {
      emoji: '☕', title: '홈카페·티타임',
      desc: '커피·차·디저트 — 집에서 한 잔 마실 때 아끼는 값으로 골랐습니다',
      note: '디저트·음료는 원래 코너에도 그대로 남아 있습니다 · 가격·할인율은 확인한 시점 기준',
      match: function (p) { return p.category === 'homecafe' || has(p, 'homecafe'); },
      sort: function (a, b) { return cafeRank(a) - cafeRank(b); }
    }
  };

  /* 홈 카테고리 칸 — 12개 (폰 3열×4줄 · PC 6열×2줄)
     2026-12-15 사용자 지정 순서에서 토스 칸을 빼고, 2026-12-18 홈카페·티타임을 12번째로 추가 */
  var GRID_MENU = [
    { id: 'lowest', label: '역대급 핫딜' },
    { id: 'today',  label: '오늘만 특가' },
    { id: 'review', label: '할매 추천템' },
    { id: 'value',  label: '가성비 꿀템' },
    { id: 'owner',  label: '사장님 장사템' },
    { id: 'eat',    label: '오늘 뭐 먹지?' },
    { id: 'diet',   label: '건강·다이어트' },
    { id: 'beauty', label: '할매 피부관리' },
    { id: 'hair',   label: '할매 헤어관리' },
    { id: 'solo',   label: '자취생 절약템' },
    { id: 'pet',    label: '댕냥이 추천템' },
    { id: 'homecafe', label: '홈카페·티타임' },
    { id: 'travel', label: '할매가 찜한 여행' }
  ];

  /* 하단 고정 탭바 */
  var TABBAR = [
    { id: 'home',   emoji: '🏠', label: '홈' },
    { id: 'lowest', emoji: '🔥', label: '역대급' },
    { id: 'today',  emoji: '⏰', label: '특가' },
    { id: 'owner',  emoji: '🛒', label: '사장님' },
    { id: 'eat',    emoji: '🍽️', label: '뭐먹지' }
  ];

  /* 예전 주소(#hot·#timing·#living·#goldbox·#menu)도 새 칸으로 이어 줍니다 */
  var ALIAS = { hot: 'today', goldbox: 'today', timing: 'lowest', living: 'value', menu: 'eat' };

  var KEYWORDS = ['주방세제', '물티슈', '화장지', '테이크아웃컵', '마라탕', '김치통'];

  var state = { tab: 'home', sub: 'all', q: '', hideOff: false, products: [], prevTab: 'home', menu: null, todayDeals: null, travelKind: 'stay', travelRegion: 'all' };

  function catIcon(id) {
    var f = CAT_IMG[id];
    if (!f) return iconSVG(id);
    return '<img class="ic-cat" src="assets/img/' + f + '.webp" alt="" width="116" height="116" decoding="async">';
  }
  function iconChip(id) {
    var icon = catIcon(id);
    if (!icon) return id;
    var mod = CAT_IMG[id] ? ' ic-chip-img' : '';
    return '<span class="ic-chip' + mod + ' cat-' + id + '">' + icon + '</span>';
  }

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

  /* ---------- 스크롤 ---------- */
  /* 모바일에서는 .app-shell 안에서 스크롤한다 — 화면을 바꾸면 그 통을 맨 위로 올린다 */
  function scrollToTop() {
    var shell = document.getElementById('app');
    if (shell) shell.scrollTop = 0;
    if (window.pageYOffset) window.scrollTo(0, 0);
  }

  /* 인앱 브라우저(스레드 등) 맨 위에서 아래로 당길 때 바텀시트로 제스처가 새지 않게 막는 가드.
     .app-shell이 실제 스크롤 통인 화면(모바일 폭)에서만, 그리고 손가락이 아래로 가는 경우만 막는다. */
  function guardPullGesture() {
    var shell = document.getElementById('app');
    if (!shell || typeof shell.addEventListener !== 'function') return;
    var sy = 0, sx = 0, on = false;
    shell.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) { on = false; return; }
      sy = e.touches[0].clientY;
      sx = e.touches[0].clientX;
      try { on = getComputedStyle(shell).overflowY === 'auto'; } catch (err) { on = false; }
    }, { passive: true });
    shell.addEventListener('touchmove', function (e) {
      if (!on || e.touches.length !== 1) return;
      var dy = e.touches[0].clientY - sy;
      var dx = e.touches[0].clientX - sx;
      /* 맨 위에서 아래로 끄는 제스처만 막는다 (아래로 내려가는 스크롤은 그대로) */
      if (dy > 0 && dy > Math.abs(dx) && shell.scrollTop <= 0 && e.cancelable) e.preventDefault();
    }, { passive: false });
  }

  function countSection(id) {
    var s = SECTIONS[id];
    if (!s) return 0;
    if (s.match) return state.products.filter(s.match).length;
    return state.products.filter(function (p) { return CATS[p.category] && CATS[p.category].group === id; }).length;
  }

  function matchesQuery(p, q) {
    if (!q) return true;
    var hay = [p.name, p.tip, (CATS[p.category] || {}).label, (p.menuGroups || []).join(' '),
      p.no == null ? '' : p.no + ' ' + p.no + '번']
      .join(' ').toLowerCase().replace(/\s+/g, '');
    return hay.indexOf(q.replace(/\s+/g, '').toLowerCase()) !== -1;
  }

  /* 상품 번호 검색: "113", "113번", "015", "#113", "no.113", "번호 113" → 113.
     숫자만 있는 검색어일 때만 번호로 본다 ("물티슈 113" 같은 말은 일반 검색). */
  function numberFromQuery(q) {
    var s = String(q || '').toLowerCase().replace(/\s+/g, '');
    s = s.replace(/^#+/, '').replace(/^no\.?/, '').replace(/^번호/, '').replace(/번$/, '');
    if (!/^\d{1,6}$/.test(s)) return null;
    var n = parseInt(s, 10);
    return n > 0 ? n : null;
  }
  function numberHits(q) {
    var n = numberFromQuery(q);
    if (n === null) return [];
    return state.products.filter(function (p) { return Number(p.no) === n; });
  }

  /* ---------- 상품 카드 (왼쪽 정사각 썸네일 + 오른쪽 정보) ---------- */
  function reviewLabel(p) {
    var out = [];
    if (p.reviewScore != null) out.push('⭐ ' + Number(p.reviewScore).toFixed(1));
    if (p.reviewGrade) out.push(p.reviewGrade);
    if (p.reviewCount) out.push('후기 ' + Number(p.reviewCount).toLocaleString('ko-KR'));
    return out.join(' · ');
  }

  function basisTags(p) {
    var out = '';
    if (has(p, 'lowest')) out += '<span class="pb pb-lowest">🔥 역대급 최저가</span>';
    if (has(p, 'goldbox')) out += '<span class="pb pb-gold">⏰ 골드박스</span>';
    if (p.category === 'travel') {
      var rv = reviewLabel(p);
      if (rv) out += '<span class="pb pb-review">' + esc(rv) + '</span>';
    } else if (p.reviewCount) {
      out += '<span class="pb pb-review">⭐ 상품평 ' + p.reviewCount.toLocaleString('ko-KR') + '</span>';
    }
    if (p.new) out += '<span class="pb pb-new">NEW</span>';
    if (p.category !== 'travel') {
      var shop = p.platform === 'naver' ? ['네이버', 'pb-naver'] : ['쿠팡', 'pb-coupang'];
      out += '<span class="pb pb-shop ' + shop[1] + '">' + shop[0] + '</span>';
    }
    return out;
  }

  /* 숙소(stay)는 요금이 매일 바뀌어 화면에 고정 가격·정가·할인율을 내보내지 않는다 (2027-01-02)
     data/products.json 의 price 원본은 정렬·필터용으로 그대로 두고, 렌더링 단계에서만 가린다 */
  function isStay(p) { return p.category === 'travel' && p.travelType === 'stay'; }
  var STAY_RATE_NOTE = '실시간 요금은 예약처에서 확인';
  var STAY_RATE_NOTE_SHORT = '요금은 예약처에서 확인';

  function cardHTML(p, numHit, rank) {
    var off = isOff(p);
    var price;
    if (isStay(p)) {
      price = '<b class="pp-now ask">' + STAY_RATE_NOTE + '</b>';
    } else if (p.price) {
      price = '<b class="pp-now">' + won(p.price) + '</b>' +
        (p.originalPrice && p.originalPrice > p.price ? '<s class="pp-orig">' + won(p.originalPrice) + '</s>' : '') +
        (p.discount ? '<em class="pp-disc">-' + p.discount + '%</em>' : '');
    } else {
      price = '<b class="pp-now ask">' + (p.category === 'travel' ? (p.travelType !== 'item' ? '예약처에서 확인' : '판매처에서 확인') : '가격은 쿠팡에서 확인') + '</b>';
    }
    return '' +
      '<a class="pcard' + (off ? ' is-off' : '') + (numHit ? ' num-hit' : '') + '" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' +
        '<div class="pthumb">' +
          '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" width="176" height="176">' +
          (p.no != null ? '<span class="pno">' + esc(p.no) + '번</span>' : '') +
          (rank ? '<span class="prank' + (rank <= 3 ? ' top' : '') + '">' + rank + '위</span>' : '') +
          (off ? '<span class="off-mark">' + (p.soldOut ? '품절' : '핫딜 종료') + '</span>' : '') +
        '</div>' +
        '<div class="pbody">' +
          '<p class="pname">' + esc(p.name) + '</p>' +
          '<div class="pprice">' + price + '</div>' +
          (p.tip ? '<p class="ptip">' + esc(p.tip) + '</p>' : '') +
          '<div class="pbadges">' + basisTags(p) + '</div>' +
        '</div>' +
      '</a>';
  }

  function listHTML(list, numHitNo) {
    if (!list.length) return '';
    return '<div class="plist">' + list.map(function (p) {
      return cardHTML(p, numHitNo != null && Number(p.no) === numHitNo);
    }).join('') + '</div>';
  }

  /* ---------- 여행 (2027-01-02) — 숙소/여행 아이템, 겨울 추천 한 줄, 지역별 숙소 순위 ---------- */
  var TRAVEL_REGIONS = ['강원', '제주', '서울·경기', '경상·부산', '전라·충청'];
  var GRADE_SCORE = { '최고': 5, '매우 좋음': 4.5, '훌륭함': 4, '좋음': 3.5, '보통': 3 };
  function travelStays() {
    return state.products.filter(function (p) { return p.category === 'travel' && p.travelType === 'stay'; });
  }
  function travelItems() {
    return state.products.filter(function (p) { return p.category === 'travel' && p.travelType === 'item'; });
  }
  function stayScore(p) {
    if (p.reviewScore != null) return Number(p.reviewScore);
    return GRADE_SCORE[p.reviewGrade] || 0;
  }
  function staySort(a, b) {
    return stayScore(b) - stayScore(a) || (Number(b.reviewCount) || 0) - (Number(a.reviewCount) || 0) || (Number(a.price) || 0) - (Number(b.price) || 0);
  }
  function travelRegionList() {
    var present = {};
    travelStays().forEach(function (p) { if (p.region) present[p.region] = 1; });
    var out = ['all'];
    TRAVEL_REGIONS.forEach(function (r) { if (present[r]) out.push(r); });
    Object.keys(present).forEach(function (r) { if (out.indexOf(r) === -1) out.push(r); });
    return out;
  }
  function winterStripHTML() {
    var list = travelStays().filter(function (p) { return p.season === 'winter' || p.featuredWinter; }).sort(staySort);
    if (!list.length) return '';
    return '<section class="twinter" aria-labelledby="tw-title">' +
      '<div class="tw-head"><h2 id="tw-title">❄️ 지금 가기 좋은 겨울 추천</h2><span class="tw-sub">리뷰 보고 할매가 고른 겨울 숙소</span></div>' +
      '<div class="tw-row">' + list.map(function (p) {
        return '<a class="wcard" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<div class="wthumb"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" width="220" height="220">' +
            (p.no != null ? '<span class="pno">' + esc(p.no) + '번</span>' : '') + '</div>' +
          '<div class="wbody"><b>' + esc(p.name) + '</b>' +
            '<span class="wrev">' + esc(reviewLabel(p)) + '</span>' +
            '<span class="wprice ask">' + STAY_RATE_NOTE_SHORT + '</span></div>' +
        '</a>';
      }).join('') + '</div></section>';
  }
  function travelHTML() {
    var kind = state.travelKind || 'stay';
    var head = screenHeadHTML('travel');
    var tabs = '<div class="ttabs" role="tablist">' +
      '<button type="button" class="ttab' + (kind === 'stay' ? ' on' : '') + '" data-tkind="stay" role="tab" aria-selected="' + (kind === 'stay') + '">🏨 숙소</button>' +
      '<button type="button" class="ttab' + (kind === 'item' ? ' on' : '') + '" data-tkind="item" role="tab" aria-selected="' + (kind === 'item') + '">🧳 여행 아이템</button>' +
      '</div>';
    var pick = '<div class="tpick">⭐ 할인율보다 실제 후기·평점 우선 엄선</div>';
    if (kind === 'item') {
      var items = travelItems().slice().sort(function (a, b) { return (Number(b.reviewCount) || 0) - (Number(a.reviewCount) || 0); });
      return head + tabs + pick +
        '<div class="sect-note">여행 갈 때 챙기면 좋은 것만 — 후기 많은 순으로 보여 드려요</div>' +
        '<div class="toolbar"><span class="result">여행 아이템 · <b>' + items.length + '</b>개</span>' + toggleHTML() + '</div>' +
        (items.length ? listHTML(items, null) : emptyHTML('🧳', '여행 아이템이 아직 없어요', '여행에 쓸 만한 아이템을 모으면 여기에 보여 드려요.', '여행 숙소 보기', 'travel'));
    }
    var stays = travelStays();
    var regions = travelRegionList();
    var reg = state.travelRegion || 'all';
    if (regions.indexOf(reg) === -1) reg = 'all';
    var list = stays.filter(function (p) { return reg === 'all' || p.region === reg; }).sort(staySort);
    var chips = '<div class="subbar"><div class="subs" id="subs">' + regions.map(function (r) {
      var label = r === 'all' ? '전체' : r;
      return '<button class="chip" data-tregion="' + esc(r) + '" aria-pressed="' + (reg === r) + '">' + esc(label) + '</button>';
    }).join('') + '</div></div>';
    var title = reg === 'all' ? '전체 숙소' : reg + ' 숙소';
    return head + tabs + pick + winterStripHTML() +
      '<div class="tregion-head"><h2>📍 지역별 숙소 순위</h2><span>리뷰·평점 보고 줄 세웠어요</span></div>' +
      chips +
      '<div class="toolbar"><span class="result">' + esc(title) + ' · <b>' + list.length + '</b>곳</span>' + toggleHTML() + '</div>' +
      (list.length
        ? '<div class="plist">' + list.map(function (p, i) { return cardHTML(p, false, i + 1); }).join('') + '</div>'
        : emptyHTML('🧳', '이 지역 숙소가 아직 없어요', '다른 지역을 골라 보세요.', '전체 숙소 보기', 'travel'));
  }

  function emptyHTML(icon, title, body, ctaLabel, ctaTab) {
    return '<div class="empty"><div class="em">' + (iconChip(icon) || icon) + '</div><b>' + esc(title) + '</b><p>' + body + '</p>' +
      (ctaLabel ? '<a class="cta" href="#' + ctaTab + '">' + esc(ctaLabel) + '</a>' : '') + '</div>';
  }
  function tukHTML() {
    return '<div class="tuk">' +
      '<div class="tuk-tx"><b>💸 결제 전에 툭(TUK) 한 번 거쳐가기</b>' +
      '<p>쿠팡 최대 3% · 네이버쇼핑 1.5% 적립<br>적립률과 지급 조건은 툭 앱에서 확인하세요</p></div>' +
      '<a href="' + TUK_URL + '" target="_blank" rel="noopener noreferrer">툭 시작하기</a>' +
      '</div>';
  }

  /* ---------- 홈 ---------- */
  function statsHTML() {
    return '<div class="stats">' +
      '<a class="stat" href="#all"><b>' + state.products.length + '</b><span>전체 상품</span></a>' +
      '<a class="stat" href="#lowest"><b>' + countSection('lowest') + '</b><span>역대급 핫딜</span></a>' +
      '<a class="stat" href="#today"><b>' + countSection('today') + '</b><span>오늘만 특가</span></a>' +
      '</div>';
  }

  /* 자매 마켓 바로가기 — 카테고리 격자 안에 같은 크기·톤으로 넣는다 (2027-01-01e)
     개수는 data/today-deals.json 의 shortcuts 를 읽는다 (없으면 개수 없이 카드만 보임) */
  var SHORTCUTS = [
    { key: 'recipe', label: '할매밥레시피', href: 'https://zipbab-today-market.pages.dev/', img: 'mini-bap', unit: '개' },
    { key: 'look', label: '할매가 골라준 옷', href: 'https://ibeobwa-select.pages.dev/', img: 'mini-ot', unit: '벌' }
  ];
  function shortcutCount(key) {
    var sc = state.todayDeals && state.todayDeals.shortcuts && state.todayDeals.shortcuts[key];
    var n = sc && Number(sc.count);
    return n > 0 ? n : null;
  }
  function shortcutHTML(s) {
    var n = shortcutCount(s.key);
    var sub = n
      ? '<span class="app-sub">' + n.toLocaleString('ko-KR') + s.unit + ' <i aria-hidden="true">→</i></span>'
      : '<span class="app-sub">바로가기 <i aria-hidden="true">→</i></span>';
    return '<a class="app app-shortcut sc-' + s.key + '" href="' + s.href + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="app-ic app-ic-mini"><img src="assets/img/' + s.img + '.webp" alt="" width="128" height="128" decoding="async"></span>' +
      '<span class="app-lb">' + esc(s.label) + '</span>' + sub + '</a>';
  }

  /* 3칸씩 — 12개 카테고리 + 자매 마켓 2개 = 14칸 */
  function appGridHTML() {
    return '<div class="appgrid">' + GRID_MENU.map(function (m) {
      return '<a class="app cat-' + m.id + '" href="#' + m.id + '">' +
        '<span class="app-ic">' + catIcon(m.id) + '</span>' +
        '<span class="app-lb">' + esc(m.label) + '</span></a>';
    }).join('') + SHORTCUTS.map(shortcutHTML).join('') + '</div>';
  }

  /* ---------- 오늘의 핫딜 TOP 3 ---------- */
  function discountSort(a, b) {
    return (b.discount || 0) - (a.discount || 0) || (Number(b.no) || 0) - (Number(a.no) || 0);
  }
  /* 오늘의 핫딜 3개:
     ① data/today-deals.json 의 nos 를 먼저 쓴다 (그 사이 품절·종료된 번호는 건넌다)
     ② 모자라면 품절·종료 아닌 lowest 상품을 할인율 높은 순(동률이면 번호 큰 순)으로
     ③ 그래도 모자라면 일반 활성 상품을 할인율 높은 순으로 채운다
     today-deals.json 을 못 읽으면 ②③만으로 고른다 */
  function topDealsList() {
    var out = [], seen = {};
    function add(p) {
      if (out.length >= 3 || !p || p.hidden || p.category === 'travel' || !(Number(p.price) > 0) || isOff(p) || seen[p.no]) return;
      seen[p.no] = 1;
      out.push(p);
    }
    var nos = (state.todayDeals && state.todayDeals.nos) || [];
    nos.forEach(function (n) {
      var no = Number(n);
      for (var i = 0; i < state.products.length; i++) {
        if (Number(state.products[i].no) === no) { add(state.products[i]); break; }
      }
    });
    state.products.filter(function (p) { return has(p, 'lowest'); }).sort(discountSort).forEach(add);
    state.products.slice().sort(discountSort).forEach(add);
    return out;
  }

  function dealCardHTML(p, rank) {
    var off = isOff(p);
    var disc = p.discount ? '<em class="deal-disc">' + p.discount + '%</em>' : '';
    var price = p.price
      ? '<b class="deal-now">' + won(p.price) + '</b>'
      : '<b class="deal-now ask">쿠팡에서 확인</b>';
    var orig = (p.originalPrice && p.price && p.originalPrice > p.price)
      ? '<s class="deal-orig">' + won(p.originalPrice) + '</s>' : '';
    var flag = has(p, 'lowest')
      ? '<span class="deal-flag">🔥 역대급</span>'
      : '<span class="deal-flag deal-flag-hot">오늘의 특가</span>';
    return '<a class="deal deal-' + rank + (off ? ' is-off' : '') + '" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' +
      '<div class="deal-thumb">' +
        '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" width="300" height="300">' +
        '<span class="deal-rank">' + rank + '위</span>' +
        (p.no != null ? '<span class="deal-no">' + esc(p.no) + '번</span>' : '') +
        (off ? '<span class="off-mark">' + (p.soldOut ? '품절' : '핫딜 종료') + '</span>' : '') +
      '</div>' +
      '<div class="deal-body">' +
        '<div class="deal-flags">' + flag +
          (p.reviewCount ? '<span class="pb pb-review">⭐ 상품평 ' + p.reviewCount.toLocaleString('ko-KR') + '</span>' : '') +
        '</div>' +
        '<p class="deal-name">' + esc(p.name) + '</p>' +
        '<div class="deal-price">' + disc + price + orig + '</div>' +
        '<span class="deal-go">' + (has(p, 'lowest') ? '최저가 보러가기' : '상품 보러가기') + ' <i aria-hidden="true">→</i></span>' +
      '</div>' +
    '</a>';
  }

  function topDealsHTML() {
    var list = topDealsList();
    if (!list.length) return '';
    return '<section class="topdeals" aria-labelledby="td-title">' +
      '<div class="td-head">' +
        '<h2 id="td-title">🔥 오늘의 핫딜 <span class="td-top">TOP 3</span></h2>' +
        '<p class="td-sub">오늘 확인한 상품 중 할인율 높은 순</p>' +
      '</div>' +
      '<div class="td-grid">' + list.map(function (p, i) { return dealCardHTML(p, i + 1); }).join('') + '</div>' +
    '</section>';
  }

  function tukBannerHTML() {
    return '<a class="tuk-banner" href="' + TUK_URL + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="tb-tx"><b>💸 결제 전 툭(TUK) 한 번만 거쳐가기</b>' +
      '<span class="tb-sub">쿠팡 최대 3% · 네이버 1.5% 적립</span>' +
      '<span class="tb-fine">적립률과 지급 조건은 툭 앱에서 확인하세요</span></span>' +
      '<span class="tb-btn">툭 적립 시작하기 →</span></a>';
  }

  /* 홈 맨 아래 — 오늘의 핫딜 TOP 3를 뺀 나머지 상품 (2열 그리드, 품절·종료는 맨 뒤)
     카테고리 탭·검색·역대급 탭에서는 207개 전부 그대로 보이고 검색된다 */
  function homeAllHTML() {
    var topNos = {};
    topDealsList().forEach(function (p) { topNos[p.no] = 1; });
    var rest = state.products.filter(function (p) { return !topNos[p.no]; });
    var list = applyOff(rest);
    return '<section class="sect home-all" id="home-all">' +
      '<div class="sect-head"><h2>🛍️ 나머지 상품 <span class="cnt">' + list.length + '개</span></h2>' + toggleHTML() + '</div>' +
      '<p class="sect-desc">오늘의 핫딜 3개를 뺀 나머지예요 · 카테고리·검색에서는 전체 ' + state.products.length + '개를 그대로 볼 수 있어요 · 품절·종료는 흐리게 맨 뒤로</p>' +
      (list.length
        ? '<div class="plist grid2">' + list.map(function (p) { return cardHTML(p, false); }).join('') + '</div>'
        : emptyHTML('🧺', '보여 드릴 상품이 없어요', '품절·종료 숨기기를 끄면 전체 상품을 볼 수 있어요.', '오늘만 특가 보기', 'today')) +
      '</section>';
  }

  function homeHTML() {
    /* 툭 배너는 상품 목록 맨 아래(푸터 바로 위) — 상품을 보기 전에 밖으로 나가지 않게 (2027-01-01e) */
    return topDealsHTML() + appGridHTML() + statsHTML() + homeAllHTML() + tukBannerHTML();
  }

  /* ---------- 화면 상단 ---------- */
  /* 코너 화면마다 눈에 보이는 '← 홈' 버튼 (인앱 브라우저에서도 바로 홈으로) */
  var HOME_BTN = '<button class="back-home" type="button" data-back aria-label="홈으로">← 홈</button>';

  function screenHeadHTML(tab) {
    var s = SECTIONS[tab];
    return '<div class="screen-head">' +
      '<div class="sh-tx"><h2>' + iconChip(tab) + ' ' + esc(s.title) + '</h2>' +
      (s.desc ? '<p>' + esc(s.desc) + '</p>' : '') + '</div>' + HOME_BTN + '</div>';
  }

  function subsHTML(tab) {
    var s = SECTIONS[tab];
    if (!s || !s.subs) return '';
    return '<div class="subbar"><div id="subs" class="subs">' + s.subs.map(function (key) {
      var label = key === 'all' ? '전체' : CATS[key].label;
      return '<button class="chip" data-sub="' + key + '" aria-pressed="' + (state.sub === key) + '">' + esc(label) + '</button>';
    }).join('') + '</div></div>';
  }

  function toggleHTML() {
    return '<label class="toggle"><input type="checkbox" id="hide-off"' + (state.hideOff ? ' checked' : '') + '>품절·종료 숨기기</label>';
  }

  function toolbarHTML(text, n) {
    return '<div class="toolbar"><span class="result">' + esc(text) +
      (n ? ' · <b>' + n + '</b>개' : '') + '</span>' + toggleHTML() + '</div>';
  }

  /* ---------- 코너 화면 ---------- */
  function selectFor(tab, sub) {
    var ps = state.products;
    var s = SECTIONS[tab];
    if (s.subs) {
      var keys = s.subs.slice(1);
      if (sub && sub !== 'all' && keys.indexOf(sub) !== -1) keys = [sub];
      return keys.map(function (k) {
        return { key: k, list: ps.filter(function (p) { return p.category === k; }) };
      });
    }
    var list = s.match ? ps.filter(s.match) : [];
    if (tab === 'eat' && state.menu) {
      list = list.filter(function (p) { return (p.menuGroups || []).indexOf(state.menu) !== -1; });
    }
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
    if (tab === 'travel') return travelHTML();
    var groups = selectFor(tab, state.sub);
    var html = screenHeadHTML(tab) + subsHTML(tab);

    var total = 0;
    groups.forEach(function (g) { total += applyOff(g.list).length; });
    html += toolbarHTML(s.title, total);
    if (s.note) html += '<div class="sect-note">' + esc(s.note) + '</div>';
    if (tab === 'eat') html += menuStripHTML();

    var anyRendered = false;
    groups.forEach(function (g) {
      var list = applyOff(g.list);
      var info = g.key ? CATS[g.key] : null;
      if (!list.length && !info) {
        if (tab === 'fresh') {
          html += emptyHTML('fresh', '로켓프레시로 확인된 상품이 아직 없어요',
            '로켓프레시 상품은 하루 만에 품절되기도 해서, 쿠팡에서 직접 확인한 것만 올립니다.<br>신선식품은 건강·다이어트와 오늘 뭐 먹지? 코너에서 바로 볼 수 있어요.',
            '가성비 꿀템 보기', 'value/kitchen');
          anyRendered = true;
        } else if (tab === 'lowest') {
          html += emptyHTML('lowest', '역대급 핫딜로 확인된 상품이 없어요',
            '폴센트에서 60일·역대 최저가로 확인된 상품만 올립니다.<br>아직 확인된 게 없으면 비워 둡니다.', '오늘만 특가 보기', 'today');
          anyRendered = true;
        } else if (tab === 'today') {
          html += emptyHTML('today', '오늘 올린 특가가 없어요',
            '오늘 쿠팡에서 확인한 할인·골드박스 상품이 아직 없습니다.<br>역대급 핫딜부터 둘러보세요.', '역대급 핫딜 보기', 'lowest');
          anyRendered = true;
        } else if (tab === 'review') {
          html += emptyHTML('review', '할매 추천템이 아직 없어요',
            '상품평 개수를 직접 확인한 상품만 추천템으로 올립니다.', '오늘만 특가 보기', 'today');
          anyRendered = true;
        }
        return;
      }
      if (!list.length) return;
      anyRendered = true;
      if (info) {
        html += '<section class="sect"><div class="sect-head"><h2>' + esc(info.label) +
          '<span class="cnt">' + list.length + '개</span></h2></div>' +
          '<p class="sect-desc">' + esc(info.desc) + '</p>' +
          (g.key === 'menu' ? menuStripHTML() : '') + listHTML(list) + '</section>';
      } else {
        html += listHTML(list);
      }
    });

    if (!anyRendered) {
      html += emptyHTML('🧺', '이 코너는 아직 비어 있어요', '상품이 올라오면 여기에 보입니다.', '홈으로', 'home');
    }
    return html;
  }
  /* ---------- 검색 ---------- */
  function searchHTML() {
    var q = state.q;
    if (!q) {
      var hot = offLast(state.products.filter(SECTIONS.lowest.match)).slice(0, 4);
      return '<div class="screen-head">' +
        '<div class="sh-tx"><h2>🔎 상품 검색</h2><p>상품 이름·번호로 찾아보세요 (예: 물티슈, 113번)</p></div>' + HOME_BTN + '</div>' +
        '<div class="kw"><span class="kw-lb">자주 찾는 말</span>' +
        KEYWORDS.map(function (k) {
          return '<button class="chip" type="button" data-kw="' + esc(k) + '">' + esc(k) + '</button>';
        }).join('') + '</div>' +
        '<section class="sect"><div class="sect-head"><h2>🔥 지금 많이 보는 상품</h2></div>' + listHTML(hot) + '</section>';
    }
    /* 번호 검색이면 정확히 그 번호 상품만 맨 위에 보여 준다 */
    var noHits = numberHits(q);
    var byNo = noHits.length > 0;
    var hitNo = byNo ? numberFromQuery(q) : null;
    var found = byNo ? noHits : applyOff(state.products.filter(function (p) { return matchesQuery(p, q); }));
    return '<div class="screen-head">' +
      '<div class="sh-tx"><h2>🔎 "' + esc(q) + '" 검색 결과</h2>' +
      (byNo ? '<p>' + esc(hitNo) + '번 상품을 번호로 바로 찾았어요</p>' : '') + '</div>' + HOME_BTN + '</div>' +
      toolbarHTML(byNo ? hitNo + '번 상품' : '검색 결과', found.length) +
      (found.length ? listHTML(found, hitNo) : emptyHTML('🔍', '찾는 상품이 없어요',
        '다른 말로 한 번 더 찾아보세요 (예: 세제, 물티슈, 113번)', '오늘의 핫딜 보기', 'today'));
  }

  /* ---------- 하단 탭바 ---------- */
  function renderTabbar() {
    document.getElementById('tabbar').innerHTML = '<div class="tabbar-in">' + TABBAR.map(function (t) {
      var on = state.tab === t.id;
      return '<a href="#' + t.id + '"' + (on ? ' aria-current="page"' : '') + '>' +
        '<span class="tb-ic" aria-hidden="true">' + t.emoji + '</span>' +
        '<span class="tb-lb">' + esc(t.label) + '</span></a>';
    }).join('') + '</div>';
  }

  /* ---------- 렌더 ---------- */
  function bodyFor() {
    if (state.tab === 'home' && !state.q) return homeHTML();
    if (state.tab === 'search' || state.q) return searchHTML();
    return sectionHTML(state.tab);
  }

  function render() {
    var main = document.getElementById('main');
    main.innerHTML = bodyFor();
    renderTabbar();
    centerSubs();
    scrollToTop();
  }

  /* 서브 필터만 바꿀 때: 스크롤 위치를 지키며 그 자리에서 다시 그린다 */
  function renderSectionInPlace() {
    document.getElementById('main').innerHTML = sectionHTML(state.tab);
    centerSubs();
  }

  function centerSubs() {
    var subs = document.getElementById('subs');
    var active = subs && subs.querySelector('[aria-pressed="true"]');
    if (active) subs.scrollLeft = Math.max(0, active.offsetLeft - (subs.clientWidth - active.offsetWidth) / 2);
  }

  /* ---------- 주소(해시)와 history — 뒤로가기가 사이트를 나가지 않게 ---------- */
  var HOME_HASH = '#home';

  function normalize(tab, sub) {
    var parts = String(tab || '').split('/');
    var t = parts[0] || 'home';
    t = ALIAS[t] || t;
    if (t !== 'home' && t !== 'search' && !SECTIONS[t]) t = 'home';
    var want = sub || parts[1] || '';
    var s = 'all';
    if (t !== 'home' && t !== 'search' && SECTIONS[t] && SECTIONS[t].subs &&
        want && SECTIONS[t].subs.indexOf(want) !== -1) s = want;
    return { tab: t, sub: s };
  }

  function hashOf(tab, sub) {
    if (!tab || tab === 'home') return HOME_HASH;
    if (tab === 'search') return '#search';
    if (SECTIONS[tab] && SECTIONS[tab].subs && sub && sub !== 'all') return '#' + tab + '/' + sub;
    return '#' + tab;
  }

  function snapshot() {
    return { tab: state.tab, sub: state.sub, menu: state.menu, q: state.q, prevTab: state.prevTab, travelKind: state.travelKind, travelRegion: state.travelRegion };
  }

  function record(mode) {
    var h = hashOf(state.tab, state.sub);
    var s = snapshot();
    if (mode === 'push') history.pushState(s, '', h);
    else history.replaceState(s, '', h);
  }

  function go(tab, sub) {
    var v = normalize(tab, sub);
    var h = hashOf(v.tab, v.sub);
    var same = location.hash === h && state.tab === v.tab && state.sub === v.sub && !state.menu && !state.q;
    state.tab = v.tab;
    state.sub = v.sub;
    if (v.tab !== 'eat') state.menu = null;
    if (v.tab !== 'search') { state.q = ''; syncSearchInput(); }
    record(same ? 'replace' : 'push');
    render();
  }

  function syncSearchInput() {
    var input = document.getElementById('q');
    input.value = state.q;
    document.getElementById('q-clear').hidden = !state.q;
  }

  /* ---------- 홈 화면 추가 안내 ---------- */
  function openSheet() { document.getElementById('home-sheet').hidden = false; }
  function closeSheet() { document.getElementById('home-sheet').hidden = true; }

  function boot(data) {
    /* hidden(숨김)·가격 없는 상품은 오늘의 핫딜·목록·카테고리·검색 어디에도 띄우지 않는다 */
    state.products = (data.products || []).filter(function (p) {
      return p && p.name && !p.hidden && (Number(p.price) > 0 || p.category === 'travel');
    });
    document.getElementById('tagline').textContent = data.tagline || '할매가 매일 가격 보고 싼 것만 추렸어요';
    document.getElementById('updated').textContent = data.updatedAt ? '최근 정리: ' + data.updatedAt : '';

    var v0 = normalize((location.hash || '').replace('#', ''));
    state.tab = v0.tab;
    state.sub = v0.sub;
    /* ?no=113 또는 ?q=113 으로 들어오면 바로 그 번호를 검색한 화면을 띄운다 */
    var initQ = '';
    try {
      var params = new URLSearchParams(location.search || '');
      initQ = (params.get('no') || params.get('q') || '').trim();
      if (initQ) {
        state.q = initQ;
        state.tab = 'search';
        state.prevTab = 'home';
      }
    } catch (err) {}
    /* 첫 화면도 history 한 칸으로 남긴다 — 첫 화면에서 뒤로가기를 누르면 사이트를 나가는 게 맞다 */
    record('replace');
    /* 주소에 남은 ?no=?q= 는 한 번 읽고 지운다 (다른 화면으로 간 뒤 새로고침해도 검색이 다시 뜨지 않게) */
    if (initQ) {
      try { history.replaceState(snapshot(), '', location.pathname + hashOf(state.tab, state.sub)); } catch (err) {}
    }
    try { state.hideOff = localStorage.getItem('hideOff') === '1'; } catch (e) {}

    /* 코너·서브·뒤로 */
    document.addEventListener('click', function (e) {
      var t = e.target;
      var tkind = t.closest('[data-tkind]');
      if (tkind) {
        state.travelKind = tkind.dataset.tkind;
        render();
        return;
      }
      var tregion = t.closest('[data-tregion]');
      if (tregion) {
        state.travelRegion = tregion.dataset.tregion;
        renderSectionInPlace();
        return;
      }
      var sub = t.closest('[data-sub]');
      if (sub) {
        var wantSub = sub.dataset.sub;
        if (wantSub !== state.sub) { state.sub = wantSub; record('push'); }
        renderSectionInPlace();
        return;
      }
      if (t.closest('[data-back]')) { go('home'); return; }
      var menuBtn = t.closest('[data-menu]');
      if (menuBtn) {
        var mk = menuBtn.dataset.menu;
        state.menu = (state.menu === mk) ? null : mk;
        record('replace');
        renderSectionInPlace();
        return;
      }
      if (t.closest('[data-search-open]')) {
        go('search');
        setTimeout(function () { document.getElementById('q').focus(); }, 60);
        return;
      }
      if (t.closest('[data-sheet-close]')) { closeSheet(); return; }
      if (t.closest('#add-home')) { openSheet(); return; }
      var kw = t.closest('[data-kw]');
      if (kw) {
        var input = document.getElementById('q');
        input.value = kw.dataset.kw;
        state.prevTab = 'search';
        state.tab = 'search';
        state.q = kw.dataset.kw;
        document.getElementById('q-clear').hidden = false;
        record('replace');
        render();
        return;
      }
      var a = t.closest('a[href^="#"], .cta');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (href.charAt(0) !== '#') return;
      e.preventDefault();
      go(href.slice(1));
    });

    /* 품절·종료 숨기기 */
    document.addEventListener('change', function (e) {
      if (e.target.id !== 'hide-off') return;
      state.hideOff = e.target.checked;
      try { localStorage.setItem('hideOff', state.hideOff ? '1' : '0'); } catch (err) {}
      document.getElementById('main').innerHTML = state.q ? searchHTML() : (state.tab === 'home' ? homeHTML() : sectionHTML(state.tab));
      renderTabbar();
      var box = document.getElementById('hide-off');
      if (box) box.checked = state.hideOff;
    });

    /* 검색 */
    var input = document.getElementById('q');
    var clear = document.getElementById('q-clear');
    var timer = null;
    input.addEventListener('input', function () {
      clear.hidden = !input.value;
      clearTimeout(timer);
      timer = setTimeout(function () {
        var q = input.value.trim();
        if (q === state.q) return;
        var fresh = q && state.tab !== 'search';
        if (fresh) state.prevTab = state.tab;
        state.q = q;
        state.tab = q ? 'search' : (state.prevTab || 'home');
        if (!q) input.value = '';
        /* 검색을 처음 시작할 때만 history를 새로 쌓고, 글자를 고치는 동안은 같은 칸을 갱신 */
        record(fresh ? 'push' : 'replace');
        render();
      }, 180);
    });
    clear.addEventListener('click', function () {
      input.value = ''; clear.hidden = true;
      state.q = '';
      state.tab = state.prevTab || 'home';
      record('replace');
      render();
      input.focus();
    });

    function applySnapshot(s) {
      state.tab = s.tab;
      state.sub = s.sub || 'all';
      state.menu = s.menu || null;
      state.q = s.q || '';
      state.prevTab = s.prevTab || 'home';
      state.travelKind = s.travelKind || 'stay';
      state.travelRegion = s.travelRegion || 'all';
      syncSearchInput();
      render();
    }

    /* 폰 뒤로가기: 사이트 밖으로 나가지 않고 그 화면(모르면 홈)으로 돌아온다 */
    function restore(st) {
      closeSheet();
      if (st && typeof st === 'object' && st.tab) { applySnapshot(st); return; }
      var v = normalize((location.hash || '').replace('#', ''));
      if (v.tab === state.tab && v.sub === state.sub && !state.menu && !state.q) return;
      state.tab = v.tab;
      state.sub = v.sub;
      state.menu = null;
      state.q = '';
      syncSearchInput();
      render();
      record('replace');
    }

    window.addEventListener('popstate', function (e) { restore(e.state); });
    window.addEventListener('hashchange', function () {
      if ((location.hash || '') === hashOf(state.tab, state.sub)) return;
      restore(null);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeSheet();
    });

    syncSearchInput();
    render();
  }

  guardPullGesture();

  function loadTodayDeals() {
    return fetch(TODAY_DEALS_URL, { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (d) { return (d && typeof d === 'object' && Array.isArray(d.nos)) ? d : null; })
      .catch(function () { return null; });
  }

  Promise.all([
    fetch(DATA_URL, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }),
    loadTodayDeals()
  ])
    .then(function (res) { state.todayDeals = res[1]; boot(res[0]); })
    .catch(function (err) {
      document.getElementById('main').innerHTML =
        '<div class="errbox"><b>상품 목록을 불러오지 못했습니다.</b><br>' +
        '이 페이지는 <code>data/products.json</code> 파일을 읽어서 상품을 보여줍니다. ' +
        '인터넷 주소로 열었을 때만 정상 동작하고, 내 컴퓨터에서 파일을 직접 열면 막힐 수 있습니다.<br>' +
        '<span style="color:#a9a2b3;font-size:12px">(' + esc(err.message) + ')</span></div>';
    });
})();
