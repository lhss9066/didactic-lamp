/* 짠순이 할매 핫딜 — data/products.json 하나만 고치면 사이트가 바뀝니다 */
(function () {
  'use strict';

  var DATA_URL = 'data/products.json';
  var TUK_URL = 'https://api.tuk.im/invite/ZgjsOxwt';

  /* 토스 공식 심볼 (토스 브랜드 리소스 CDN static.toss.im/logos/svg/logo-toss-symbol-black.svg 의 path 그대로,
     색만 토스 블루 #0064FF). 홈 아이콘 칸·코너 제목의 파란 동그라미(🔵)를 이 심볼로 바꾼다 (2026-12-15) */
  var TOSS_SYMBOL =
    '<svg class="ic-toss" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="토스">' +
      '<path fill="#0064FF" d="m16.423 6.31c2.072-.908 4.146-1.522 6.155-1.879.34-.065.631.226.568.549l-1.392 6.511c6.721-1.036 12.503.745 14.284 4.94 2.382 5.603-3.238 13.328-12.552 17.264-2.088.892-4.162 1.506-6.171 1.862-.34.065-.615-.226-.552-.549l1.376-6.495c-6.721 1.036-12.503-.761-14.284-4.94-2.363-5.603 3.257-13.328 12.569-17.264z"/>' +
    '</svg>';

  var CATS = {
    owner:      { label: '사장님 필수',        group: 'owner', desc: '물티슈·화장지·장갑·포장 — 매달 다시 사는 소모품' },
    cafe:       { label: '카페 사장님',        group: 'owner', desc: '테이크아웃 컵·식자재·시럽 — 매장에서 실제 쓰는 대용량' },
    restaurant: { label: '음식점 사장님',      group: 'owner', desc: '위생백·행주·앞치마 — 주방과 홀에 늘 필요한 것' },
    kitchen:    { label: '주방',              group: 'living', desc: '키친타올·찜기·보관용기 — 살림 기본템' },
    clean:      { label: '청소·세탁',          group: 'living', desc: '세제·락스·청소포 — 빨래와 청소는 매주 돌아온다' },
    household:  { label: '주부 살림',          group: 'living', desc: '주방세제·고무장갑·정리함 — 아껴도 아까운 살림살이' },
    season:     { label: '계절·방한',          group: 'living', desc: '방한용품·가습기·김치통 — 이번 겨울 쓸 것' },
    diet:       { label: '다이어트·건강식',     group: 'living', desc: '1회 섭취 가격으로 따져 봤다 — 감량 효과는 약속하지 않는다' },
    beauty:     { label: '할매 예뻐지는 습관',    group: 'living', desc: '매달 다시 사는 데일리 뷰티 — 한 매·한 개 단가로 비교' },
    menu:       { label: '오늘 뭐 먹지?',      group: 'living', desc: '배달 대신 집에서 — 재료 원가로 비교한 메뉴' },
    pet:        { label: '반려동물',           group: 'living', desc: '강아지·고양이 사료와 용품 — 확인한 상품만' },
    toss:       { label: '토스 최저가 추천템',   group: 'toss', desc: '토스쇼핑 쉐어링크로 할매가 직접 발급한 상품' }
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

  var SECTIONS = {
    all: {
      emoji: '🛍️', title: '전체 상품',
      desc: '할매가 직접 확인해서 올린 상품 전체입니다',
      note: '품절·종료된 상품은 흐리게 표시되고 맨 뒤로 갑니다',
      match: function () { return true; }
    },
    lowest: {
      emoji: '🔥', title: '역대급 최저가',
      desc: '폴센트에서 60일 최저가·역대 최저가로 확인된 상품만 모았습니다',
      note: '가격 기록은 확인한 시점 기준입니다 · 확인 안 된 상품은 넣지 않습니다',
      match: function (p) { return has(p, 'lowest'); }
    },
    today: {
      emoji: '⏰', title: '오늘의 핫딜',
      desc: '오늘 확인한 할인 상품과 골드박스 상품입니다',
      note: '할인율은 상품을 확인한 시점의 쿠팡 표기 기준입니다',
      match: function (p) { return has(p, 'today'); },
      sort: function (a, b) { return (b.discount || 0) - (a.discount || 0); }
    },
    review: {
      emoji: '🏆', title: '리뷰 베스트',
      desc: '상품평 개수를 직접 확인한 상품을 많은 순으로 보여드립니다',
      note: '상품평 개수는 확인 시점 기준입니다',
      match: function (p) { return p.reviewCount > 0; },
      sort: function (a, b) { return b.reviewCount - a.reviewCount; }
    },
    value: {
      emoji: '💰', title: '가성비 추천',
      desc: '주방 · 청소/세탁 · 주부 살림 · 계절/방한',
      subs: VALUE_SUBS
    },
    diet: {
      emoji: '🥗', title: '다이어트·건강식',
      desc: '1회 섭취 가격으로 따져 봤습니다 — 감량 효과는 약속하지 않습니다',
      match: function (p) { return p.category === 'diet'; }
    },
    beauty: {
      emoji: '💄', title: '할매 예뻐지는 습관',
      desc: '매달 다시 사는 데일리 뷰티 — 한 매·한 개 단가로 비교',
      match: function (p) { return p.category === 'beauty'; }
    },
    solo: {
      emoji: '🏠', title: '자취생 필수·절약템',
      desc: '1인가구가 먼저 사는 살림 기본템 — 세제·수납·방한·식비 절약',
      note: '자취 살림에 바로 쓰는 것만 골랐습니다 · 품절·종료는 흐리게 표시',
      match: function (p) { return has(p, 'solo'); }
    },
    owner: {
      emoji: '🛒', title: '사장님 필수템',
      desc: '사장님 필수 · 카페 사장님 · 음식점 사장님',
      subs: OWNER_SUBS
    },
    menu: {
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
      emoji: '🐾', title: '반려동물',
      desc: '강아지·고양이 사료와 용품 — 할매가 직접 확인한 상품만 모았습니다',
      note: '확인한 상품만 올립니다 · 품절·종료된 상품은 흐리게 표시되고 맨 뒤로 갑니다',
      match: function (p) { return p.category === 'pet' || has(p, 'pet'); }
    },
    toss: {
      emoji: '🔵', title: '토스 최저가 추천템',
      desc: '토스쇼핑 쉐어링크로 할매가 직접 발급한 상품만 모았습니다',
      note: '쉐어링크를 실제로 발급받은 상품만 올립니다 · 토스에서 가격이 확인되지 않는 상품은 \'가격은 토스에서 확인\'으로 적습니다',
      match: function (p) { return p.platform === 'toss'; }
    }
  };

  /* 홈 카테고리 칸 — 기존 9칸 + 10번 반려동물 + 11번 토스 최저가 추천템 (2026-12-15) */
  var GRID_MENU = [
    { id: 'lowest', label: '역대급 최저가' },
    { id: 'today', label: '오늘의 핫딜' },
    { id: 'review', label: '리뷰 베스트' },
    { id: 'value', label: '가성비 추천' },
    { id: 'owner', label: '사장님 필수템' },
    { id: 'menu', label: '오늘 뭐 먹지?' },
    { id: 'diet', label: '다이어트·건강식' },
    { id: 'beauty', label: '할매 예뻐지는 습관' },
    { id: 'solo', label: '자취생 필수·절약템' },
    { id: 'pet', label: '반려동물', cls: 'pet' },
    { id: 'toss', label: '토스 최저가 추천템', cls: 'toss' }
  ];

  /* 하단 고정 탭바 */
  var TABBAR = [
    { id: 'home',   emoji: '🏠', label: '홈' },
    { id: 'lowest', emoji: '🔥', label: '역대급' },
    { id: 'today',  emoji: '⏰', label: '핫딜' },
    { id: 'owner',  emoji: '🛒', label: '사장님' },
    { id: 'menu',   emoji: '🍽️', label: '뭐먹지' }
  ];

  /* 예전 주소(#hot·#timing·#living·#goldbox)도 새 칸으로 이어 줍니다 */
  var ALIAS = { hot: 'today', goldbox: 'today', timing: 'lowest', living: 'value' };

  var KEYWORDS = ['주방세제', '물티슈', '화장지', '테이크아웃컵', '마라탕', '김치통'];

  var state = { tab: 'home', sub: 'all', q: '', hideOff: false, products: [], prevTab: 'home', menu: null };

  /* 아이콘: 토스만 SVG 심볼, 나머지는 이모지 그대로 */
  function catIcon(id, emoji) { return id === 'toss' ? TOSS_SYMBOL : emoji; }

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
    var hay = [p.name, p.tip, (CATS[p.category] || {}).label, (p.menuGroups || []).join(' ')]
      .join(' ').toLowerCase().replace(/\s+/g, '');
    return hay.indexOf(q.replace(/\s+/g, '')) !== -1;
  }

  /* ---------- 상품 카드 (왼쪽 정사각 썸네일 + 오른쪽 정보) ---------- */
  function basisTags(p) {
    var out = '';
    if (has(p, 'lowest')) out += '<span class="pb pb-lowest">🔥 역대급 최저가</span>';
    if (has(p, 'goldbox')) out += '<span class="pb pb-gold">⏰ 골드박스</span>';
    if (p.reviewCount) out += '<span class="pb pb-review">⭐ 상품평 ' + p.reviewCount.toLocaleString('ko-KR') + '</span>';
    if (p.new) out += '<span class="pb pb-new">NEW</span>';
    var shop = p.platform === 'toss'
      ? ['토스', 'pb-toss']
      : (p.platform === 'naver' ? ['네이버', 'pb-naver'] : ['쿠팡', 'pb-coupang']);
    out += '<span class="pb pb-shop ' + shop[1] + '">' + shop[0] + '</span>';
    return out;
  }

  function cardHTML(p) {
    var off = isOff(p);
    var price;
    if (p.price) {
      price = '<b class="pp-now">' + won(p.price) + '</b>' +
        (p.originalPrice && p.originalPrice > p.price ? '<s class="pp-orig">' + won(p.originalPrice) + '</s>' : '') +
        (p.discount ? '<em class="pp-disc">-' + p.discount + '%</em>' : '');
    } else {
      price = '<b class="pp-now ask">' + (p.platform === 'toss' ? '가격은 토스에서 확인' : '가격은 쿠팡에서 확인') + '</b>';
    }
    return '' +
      '<a class="pcard' + (off ? ' is-off' : '') + '" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' +
        '<div class="pthumb">' +
          '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" width="176" height="176">' +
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

  function listHTML(list) {
    if (!list.length) return '';
    return '<div class="plist">' + list.map(cardHTML).join('') + '</div>';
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

  /* ---------- 홈 ---------- */
  function statsHTML() {
    return '<div class="stats">' +
      '<a class="stat" href="#all"><b>' + state.products.length + '</b><span>전체 상품</span></a>' +
      '<a class="stat" href="#lowest"><b>' + countSection('lowest') + '</b><span>역대급 최저가</span></a>' +
      '<a class="stat" href="#today"><b>' + countSection('today') + '</b><span>오늘의 핫딜</span></a>' +
      '</div>';
  }

  /* 3칸씩 놓고 맨 아랫줄이 2칸일 때는 가운데로 모은다 (11칸 → 3·3·3·2) */
  function appGridHTML() {
    var n = GRID_MENU.length;
    var tail = n % 3;
    return '<div class="appgrid">' + GRID_MENU.map(function (m, i) {
      var cls = 'app' + (m.cls ? ' app-' + m.cls : '');
      if (tail === 2 && i === n - 2) cls += ' tail-a';
      if (tail === 2 && i === n - 1) cls += ' tail-b';
      return '<a class="' + cls + '" href="#' + m.id + '">' +
        '<span class="app-ic">' + catIcon(m.id, SECTIONS[m.id].emoji) + '</span>' +
        '<span class="app-lb">' + esc(m.label) + '</span></a>';
    }).join('') + '</div>';
  }

  function popularHTML() {
    var score = function (p) {
      var s = 0;
      if (has(p, 'lowest')) s += 3;
      if (p.reviewCount) s += 2;
      if ((p.discount || 0) >= 40) s += 1;
      return s;
    };
    var list = state.products.slice().sort(function (a, b) {
      var d = score(b) - score(a);
      if (d) return d;
      d = (b.reviewCount || 0) - (a.reviewCount || 0);
      if (d) return d;
      return (b.discount || 0) - (a.discount || 0);
    });
    return offLast(list).slice(0, 6);
  }

  function newestHTML() {
    var list = state.products.slice().sort(function (a, b) {
      var d = (b.new ? 1 : 0) - (a.new ? 1 : 0);
      if (d) return d;
      return String(b.id).localeCompare(String(a.id));
    });
    return applyOff(list).slice(0, 8);
  }

  function tukBannerHTML() {
    return '<a class="tuk-banner" href="' + TUK_URL + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="tb-tx"><b>💸 결제 전 툭(TUK) 한 번만 거쳐가기</b>' +
      '<span class="tb-sub">쿠팡 최대 3% · 네이버 1.5% · 토스 최대 4.5% 적립</span>' +
      '<span class="tb-fine">적립률과 지급 조건은 툭 앱에서 확인하세요</span></span>' +
      '<span class="tb-btn">툭 적립 시작하기 →</span></a>';
  }

  function homeHTML() {
    /* 토스 추천템은 위 아이콘 칸(11번)으로 올라갔다 — 아래 한 줄 배너는 중복이라 두지 않는다 */
    var html = statsHTML() + appGridHTML() + tukBannerHTML();

    var pop = popularHTML();
    if (pop.length) {
      html += '<section class="sect"><div class="sect-head"><h2>🔥 인기 상품</h2>' +
        '<a class="more" href="#review">리뷰 많은 순</a></div>' +
        '<p class="sect-desc">리뷰·할인율·최저가로 골라 봤어요</p>' + listHTML(pop) + '</section>';
    }

    var newest = newestHTML();
    html += '<section class="sect"><div class="sect-head"><h2>🆕 최신 핫딜</h2>' + toggleHTML() + '</div>' +
      '<p class="sect-desc">새로 올린 상품부터 · 품절·종료는 흐리게 표시</p>' +
      (newest.length ? listHTML(newest) : emptyHTML('🧺', '새로 올린 상품이 없어요', '상품을 올리면 여기에 먼저 보입니다.', '오늘의 핫딜 보기', 'today')) +
      '</section>';

    return html;
  }

  /* ---------- 화면 상단 ---------- */
  /* 코너 화면마다 눈에 보이는 '← 홈' 버튼 (인앱 브라우저에서도 바로 홈으로) */
  var HOME_BTN = '<button class="back-home" type="button" data-back aria-label="홈으로">← 홈</button>';

  function screenHeadHTML(tab) {
    var s = SECTIONS[tab];
    return '<div class="screen-head">' +
      '<div class="sh-tx"><h2>' + catIcon(tab, s.emoji) + ' ' + esc(s.title) + '</h2>' +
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
    if (tab === 'menu' && state.menu) {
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
    var groups = selectFor(tab, state.sub);
    var html = screenHeadHTML(tab) + subsHTML(tab);

    if (tab === 'toss') {
      var tossList = applyOff(state.products.filter(s.match));
      html += toolbarHTML('토스 최저가 추천템', tossList.length);
      html += '<div class="sect-note">' + esc(s.note) + '</div>';
      html += '<div class="sect-note">※ 토스 최저가 추천템은 토스쇼핑 쉐어링크 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다</div>';
      html += tukHTML();
      html += '<div class="gap"></div>';
      html += tossList.length ? listHTML(tossList) : emptyHTML(catIcon('toss', '🔵'), '토스 최저가 추천템은 아직 비어 있어요',
        '토스쇼핑 쉐어링크를 실제로 발급받은 상품만 올립니다.<br>지금은 툭(TUK)으로 토스쇼핑 적립부터 챙기세요.',
        '오늘의 핫딜 보기', 'today');
      return html;
    }

    var total = 0;
    groups.forEach(function (g) { total += applyOff(g.list).length; });
    html += toolbarHTML(s.title, total);
    if (s.note) html += '<div class="sect-note">' + esc(s.note) + '</div>';
    if (tab === 'menu') html += menuStripHTML();

    var anyRendered = false;
    groups.forEach(function (g) {
      var list = applyOff(g.list);
      var info = g.key ? CATS[g.key] : null;
      if (!list.length && !info) {
        if (tab === 'fresh') {
          html += emptyHTML('🥬', '로켓프레시로 확인된 상품이 아직 없어요',
            '로켓프레시 상품은 하루 만에 품절되기도 해서, 쿠팡에서 직접 확인한 것만 올립니다.<br>신선식품은 다이어트·건강식과 오늘 뭐 먹지? 코너에서 바로 볼 수 있어요.',
            '가성비 추천 보기', 'value/kitchen');
          anyRendered = true;
        } else if (tab === 'lowest') {
          html += emptyHTML('🔥', '역대급 최저가로 확인된 상품이 없어요',
            '폴센트에서 60일·역대 최저가로 확인된 상품만 올립니다.<br>아직 확인된 게 없으면 비워 둡니다.', '오늘의 핫딜 보기', 'today');
          anyRendered = true;
        } else if (tab === 'today') {
          html += emptyHTML('⏰', '오늘 확인한 핫딜이 없어요',
            '오늘 쿠팡에서 확인한 할인·골드박스 상품이 아직 없습니다.<br>역대급 최저가부터 둘러보세요.', '역대급 최저가 보기', 'lowest');
          anyRendered = true;
        } else if (tab === 'review') {
          html += emptyHTML('🏆', '리뷰 개수를 확인한 상품이 없어요',
            '상품평 개수는 직접 확인한 것만 적습니다.', '오늘의 핫딜 보기', 'today');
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
        '<div class="sh-tx"><h2>🔎 상품 검색</h2><p>상품 이름·할매 한 줄로 찾아보세요</p></div>' + HOME_BTN + '</div>' +
        '<div class="kw"><span class="kw-lb">자주 찾는 말</span>' +
        KEYWORDS.map(function (k) {
          return '<button class="chip" type="button" data-kw="' + esc(k) + '">' + esc(k) + '</button>';
        }).join('') + '</div>' +
        '<section class="sect"><div class="sect-head"><h2>🔥 지금 많이 보는 상품</h2></div>' + listHTML(hot) + '</section>';
    }
    var found = applyOff(state.products.filter(function (p) { return matchesQuery(p, q); }));
    return '<div class="screen-head">' +
      '<div class="sh-tx"><h2>🔎 "' + esc(q) + '" 검색 결과</h2></div>' + HOME_BTN + '</div>' +
      toolbarHTML('검색 결과', found.length) +
      (found.length ? listHTML(found) : emptyHTML('🔍', '찾는 상품이 없어요',
        '다른 말로 한 번 더 찾아보세요 (예: 세제, 물티슈, 마라탕)', '오늘의 핫딜 보기', 'today'));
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
    return { tab: state.tab, sub: state.sub, menu: state.menu, q: state.q, prevTab: state.prevTab };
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
    if (v.tab !== 'menu') state.menu = null;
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
    state.products = (data.products || []).filter(function (p) { return p && p.name; });
    document.getElementById('tagline').textContent = data.tagline || '할매가 매일 가격 보고 싼 것만 추렸어요';
    document.getElementById('updated').textContent = data.updatedAt ? '최근 정리: ' + data.updatedAt : '';

    var v0 = normalize((location.hash || '').replace('#', ''));
    state.tab = v0.tab;
    state.sub = v0.sub;
    /* 첫 화면도 history 한 칸으로 남긴다 — 첫 화면에서 뒤로가기를 누르면 사이트를 나가는 게 맞다 */
    record('replace');
    try { state.hideOff = localStorage.getItem('hideOff') === '1'; } catch (e) {}

    /* 코너·서브·뒤로 */
    document.addEventListener('click', function (e) {
      var t = e.target;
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
