# 짠순이 할매 핫딜 (salim hotdeal)

쿠팡 핫딜을 매일 확인해서 골라 놓은 **알뜰 쇼핑 큐레이션 사이트**입니다.
GitHub에 파일을 올리면 Cloudflare Pages가 자동으로 새 사이트를 만들어 줍니다. 서버·빌드 과정 없이 **순수 HTML/CSS/JS + JSON** 만 씁니다.

```
index.html            화면 틀 (손으로 고칠 일 거의 없음)
assets/style.css      디자인 (색·글씨 크기)
assets/app.js         검색·탭·품절 표시 기능·12개 카테고리 설정
assets/img/           상품 사진 (p001.webp~ , menu_01~05.webp) + 대표 로고(halmae-logo.webp) + 카테고리 아이콘(cat_01~cat_12.webp)
data/products.json    ★ 상품 목록 — 여기만 고치면 사이트가 바뀝니다
```

---

## 1. 상품 하나 추가하기 (GitHub 웹에서 3분)

1. GitHub에서 `data/products.json` 을 연다.
2. 맨 위 `"nextNo"` 값을 확인한다 — 새 상품의 `no`는 그 값이다 (2026-12-16 기준 `122`).
3. 맨 아래 상품 하나를 통째로 복사해서 `]` 앞에 붙여 넣는다.
4. 값만 바꾼다. **`no`는 겹치면 안 된다** (이번 상품에 `122`를 넣고, 맨 위 `"nextNo"`는 `123`으로 올린다). **`id`도 절대 겹치면 안 된다** (예: 기존 마지막이 `p116`이면 새 상품은 `p117`).

```json
{
  "no": 122,
  "id": "p117",
  "name": "코멧 주방세제 1L 2개",
  "price": 8900,
  "originalPrice": 12000,
  "discount": 26,
  "platform": "coupang",
  "url": "https://link.coupang.com/a/새단축링크",
  "image": "assets/img/p117.webp",
  "category": "kitchen",
  "menuGroups": [],
  "tip": "설거지 많은 집은 두 통이 기본이다",
  "reviewCount": null,
  "tags": [],
  "soldOut": false,
  "ended": false,
  "new": true
}
```

5. 사진을 올린다: `assets/img` 폴더 → **Add file → Upload files** → 사진 이름을 `p117.webp` 로 맞춰 올린다.
   (이미지가 없으면 카드에 사진이 깨져 보입니다. 사진은 정사각형이 제일 예쁩니다.)
6. 아래쪽 **Commit changes** 를 누르면 30초~1분 뒤 사이트에 반영됩니다.

### 상품 번호(`no`) 규칙

- 모든 상품에는 겹치지 않는 순번 `no`가 있고, 카드 썸네일 왼쪽 위에 `113번`처럼 작게 보입니다.
- 번호는 **한 번 준 번호를 다시 쓰지 않는다**. 상품을 빼도 번호를 메우지 말고, 새 상품은 항상 `nextNo`(가장 큰 `no` + 1)를 받는다.
- `nextNo`는 `products` 목록 앞의 맨 위 칸에 있다. 새 상품을 넣을 때 `no`와 `nextNo`를 **함께** 올린다.
- 사이트 검색창에서 `113`, `113번`, `015`, `#113`, `no.113`, `번호 113` 어느 쪽을 쳐도 그 번호 상품이 최상단에 바로 나온다.
- 주소 끝에 `?no=113` 또는 `?q=113` 을 붙여 들어와도 바로 그 번호 검색 결과가 열린다 (예: `https://halmae-hotdeal.pages.dev/?no=113`).

### 값 설명

| 칸 | 뜻 | 쓰는 법 |
|---|---|---|
| `no` | 상품 번호 | `1`부터 차례대로, 겹치지 않게. 새 상품은 맨 위 `nextNo` 값(2026-12-16 기준 `122`) |
| `id` | 상품 고유 아이디 | `p117`, `p122` 처럼 겹치지 않게 (`no`와 다른 칸) |
| `name` | 상품명 | 쿠팡 상품명 그대로 |
| `price` | 지금 판매가(원) | 숫자만. 모르면 `null` → 카드에 "가격은 쿠팡에서 확인" 표시 |
| `originalPrice` | 정가(원) | 모르면 `null` |
| `discount` | 할인율(%) | **확인된 경우만** 숫자, 모르면 `null` |
| `platform` | 판매처 | `coupang` / `naver` |
| `url` | 제휴 링크 | 쿠팡 파트너스 단축 링크 `https://link.coupang.com/a/...` |
| `image` | 사진 경로 | `assets/img/p097.webp` |
| `category` | 코너 | 아래 표 참고 |
| `menuGroups` | 오늘 뭐 먹지? 메뉴 | 예: `["① 마라탕"]`, 아니면 `[]` |
| `tip` | 할매 한 줄 | 짧게 한 문장 |
| `reviewCount` | 상품평 개수 | 확인했을 때만 숫자, 아니면 `null` |
| `tags` | 코너 태그 | 아래 표 참고 |
| `soldOut` | 품절 | `true` 면 흐리게 + "품절" 표시 |
| `ended` | 핫딜 종료 | `true` 면 흐리게 + "핫딜 종료" 표시 |
| `new` | 새 상품 | `true` 면 `NEW` 배지 |

### category (코너)

홈은 **12칸(폰 3열×4줄 · PC 6열×2줄)** 입니다. `assets/app.js` 의 `SECTIONS`·`GRID_MENU` 에서 순서·이름을 바꿉니다.

| 홈 칸 이름 | 코너 ID | 무엇이 보이나 |
|---|---|---|
| 🔥 역대급 핫딜 | `lowest` | `tags: lowest` — 폴센트에서 60일·역대 최저가로 확인된 상품만 |
| ⏰ 오늘만 특가 | `today` | `tags: today` — 확인한 할인 상품 · 골드박스 |
| ⭐ 할매 추천템 | `review` | `reviewCount` 가 있는 상품 (상품평 많은 순) |
| 💰 가성비 꿀템 | `value` | `category` = kitchen · clean · household · season |
| 🏪 사장님 장사템 | `owner` | `category` = owner · cafe · restaurant |
| 🍽️ 오늘 뭐 먹지? | `eat` | `category: menu` + 메뉴 원가 비교 카드 |
| 🥗 건강·다이어트 | `diet` | `category: diet` |
| 💧 할매 피부관리 | `beauty` | `category: beauty` (뷰티·스킨케어) |
| ✂️ 할매 헤어관리 | `hair` | `category: hair` 또는 `tags: hair` (샴푸·두피 케어) |
| 🏠 자취생 절약템 | `solo` | `tags: solo` (1인가구 살림템) |
| 🐾 댕냥이 추천템 | `pet` | `category: pet` 또는 `tags: pet` (강아지·고양이) |
| ☕ 홈카페·티타임 | `homecafe` | `category: homecafe` 또는 `tags: homecafe` (커피·차·디저트) |

`category` 값(상품이 속한 곳):

| 값 | 사이트에서 보이는 곳 |
|---|---|
| `owner` | 🏪 사장님 장사템 → 사장님 필수 |
| `cafe` | 🏪 사장님 장사템 → 카페 사장님 |
| `restaurant` | 🏪 사장님 장사템 → 음식점 사장님 |
| `kitchen` | 💰 가성비 꿀템 → 주방 |
| `clean` | 💰 가성비 꿀템 → 청소·세탁 |
| `household` | 💰 가성비 꿀템 → 주부 살림 |
| `season` | 💰 가성비 꿀템 → 계절·방한 |
| `diet` | 🥗 건강·다이어트 |
| `beauty` | 💧 할매 피부관리 |
| `hair` | ✂️ 할매 헤어관리 (샴푸·트리트먼트·두피 케어) |
| `menu` | 🍽️ 오늘 뭐 먹지? |
| `pet` | 🐾 댕냥이 추천템 |
| `homecafe` | ☕ 홈카페·티타임 (커피·차·디저트) |

### tags (특별 코너에 같이 보이게)

| 값 | 코너 |
|---|---|
| `lowest` | 🔥 역대급 핫딜 (폴센트에서 60일·역대 최저가로 **확인된 상품만**) |
| `today` | ⏰ 오늘만 특가 (확인한 할인 상품 · 골드박스 포함) |
| `goldbox` | ⏰ 골드박스 배지 (오늘만 특가 안에 같이 보임) |
| `fresh` | 🥬 로켓프레시 |
| `review` | ⭐ 할매 추천템 (상품평 많은 순) |
| `solo` | 🏠 자취생 절약템 (1인가구 살림템 — 원래 코너에도 같이 보임) |
| `pet` | 🐾 댕냥이 추천템 (강아지·고양이 사료·용품) |
| `hair` | ✂️ 할매 헤어관리 (샴푸·두피 케어 — 원래 코너에도 같이 보임) |
| `homecafe` | ☕ 홈카페·티타임 (디저트·음료·차 — 원래 코너에도 같이 보임) |

> 태그는 **직접 확인한 것만** 붙입니다. 역대 최저가(`lowest`)는 폴센트에서 실제로 본 상품만, 골드박스·로켓프레시는 쿠팡에서 실제로 본 것만 해당됩니다.
> 최저가가 확인되지 않은 단순 할인 상품은 `lowest`가 아니라 `today`에 넣습니다.

---

## 2. 자주 하는 수정

- **가격 바꾸기**: `"price": 8900` 숫자만 고친다.
- **품절**: `"soldOut": true` 로 바꾼다. (사이트에서 흐려지고 맨 뒤로 감)
- **핫딜 끝**: `"ended": true`.
- **상품 빼기**: 그 상품의 `{ ... }` 한 덩어리를 지운다. **앞 상품 끝의 쉼표는 남기고, 마지막 상품 뒤에는 쉼표를 넣지 않는다.**
- **순서 바꾸기**: 파일 안에서 덩어리 순서를 바꾸면 그 순서대로 보인다.
- **최근 정리 날짜**: 맨 위 `"updatedAt": "2026-12-15"` 를 오늘 날짜로.

> JSON은 **쉼표와 따옴표**가 하나만 틀려도 사이트가 안 열립니다. 저장 전에 다른 상품과 모양이 같은지 눈으로 한 번 비교하세요.
> 실수했을 때는 GitHub의 **History → 이전 버전 → Revert** 로 되돌리면 됩니다.

---

## 3. Cloudflare Pages 연결 (처음 한 번만)

1. `dash.cloudflare.com` 가입 (무료)
2. **Workers & Pages → Create → Pages → Connect to Git** → GitHub 계정 연결
3. 저장소 **`lhss9066/didactic-lamp`** 선택
4. 설정
   - **Production branch**: `main`
   - **Framework preset**: `None`
   - **Build command**: (비워 둠)
   - **Build output directory**: `/`
5. **Save and Deploy** → `https://<프로젝트이름>.pages.dev` 주소가 바로 열립니다.
6. 이후로는 GitHub에 커밋할 때마다 자동으로 새 버전이 배포됩니다.

---

## 4. 지켜야 하는 표기 규칙

- 최상단에 대가성 고지 문구를 **항상** 둡니다 — `※ 이 페이지는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.`
- 확인하지 않은 최저가·할인율·상품평 수는 쓰지 않습니다.
- 배달비 / 첫 장보기 비용 / 1회 원가 세 금액을 섞지 않습니다.
- 상품 링크는 항상 새 창으로 엽니다 (`target="_blank" rel="noopener noreferrer"`) — 스레드 인앱 브라우저 대응.

## 5. 상품 대량 갱신 (선택)

인포크링크에서 상품을 크게 바꿨을 때는 스크립트로 한 번에 다시 만들 수 있습니다.
`work/inpock-scrape/` 폴더의 `extract2.py`(인포크링크 → 상품 추출) → `prep3.py`(할매 한 줄·태그 정리 → `data/products.json`) 순서로 실행합니다.
