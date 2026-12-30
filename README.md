<img src="assets/icon.svg" width="50" height="50" alt="">

# 한끼수첩 · 남악과 무안에서 오늘 뭐 먹지?

[홈페이지 바로가기](https://jihunyun0703.github.io/hankki-muan/) · [한 파일 버전](https://jihunyun0703.github.io/hankki-muan/dist/한끼수첩.html) · [홈페이지 원본](index.html)

남악과 무안의 맛집을 찾아보고 내 취향을 기록하는 GitHub Pages 연습 프로젝트입니다. 한 파일 버전은 사진, 글꼴, 코드가 모두 들어 있어 브라우저에서 페이지를 저장하면 오프라인으로도 열 수 있습니다. 지도와 정보 출처는 인터넷에 연결해야 열립니다.

## 내 페이지 만들기

1. 첫 화면의 **남악 · 무안 맛집 노트** 옆 연필을 눌러 수첩 이름과 소개 문구를 바꿉니다.
2. 마음에 드는 식당은 하트를 누릅니다. 상세 화면에서 사진과 한 줄 평을 남기거나 목록에서 숨길 수 있습니다. **맛집 추가**로 단골집도 기록하세요.
3. 연필을 눌러 처음 보여 줄 맛집을 **내가 고른 곳만**으로 바꾸면 찜하거나 직접 등록한 곳, 사진이나 평을 남긴 곳이 첫 화면에 뜹니다. 목록 위의 선택 표시를 지우면 전체를 다시 볼 수 있습니다.
4. 페이지 맨 아래 **수첩 관리**에서 숨긴 곳을 되돌리거나 사진을 포함한 개인 기록을 JSON 파일로 백업할 수 있습니다.

기록은 현재 브라우저의 로컬 저장소에 남습니다. HTML 파일을 복사해도 기록은 자동으로 따라가지 않습니다. 브라우저를 바꾸거나 HTML 파일을 이동하기 전에 백업해 두세요. 다른 기기에서 페이지를 열고 **수첩 관리 → 불러오기**로 복원할 수 있습니다. 복원하면 현재 기록을 교체합니다. 개인 사진과 메모가 포함된 백업 파일은 공개하지 마세요.

## 식당을 고른 기준

2026년 12월 30일 공개된 메뉴와 방문 후기를 참고했습니다. 아래는 가볼 만한 후보입니다. 개인의 방문 후기나 별점은 채워 넣지 않았습니다.

| 메뉴 | 참고한 식당별 자료 |
|---|---|
| 부대찌개 | [놀부부대찌개 무안남악점](https://www.diningcode.com/profile.php?rid=6AXPM362yhlk), [킹콩부대찌개 전남무안오룡점](https://www.diningcode.com/profile.php?rid=FBC1VHI8k7at) |
| 돈까스 | [카츠림](https://www.diningcode.com/profile.php?rid=uyF9qh8q4eLB), [정성옛날돈까스](https://www.diningcode.com/profile.php?rid=mdmp2qjUtA7h) |
| 간짜장 | [중식당 모란](https://www.diningcode.com/profile.php?rid=ytJd8rUpXji6), [글로리반점](https://www.diningcode.com/profile.php?rid=9TLQnuedAh9r) |
| 라멘 | [길라멘](https://www.diningcode.com/profile.php?rid=6OoTKiiIDXTK), [라멘집아저씨 본점](https://www.diningcode.com/profile.php?rid=A7ZRB7uMGbyY) |
| 쫄면 | [또또와김밥](https://www.diningcode.com/profile.php?rid=ge3SGeSTOh6T), [무공돈까스 목포남악점](https://www.diningcode.com/profile.php?rid=wYwgFn60zR3x) |
| 냉면 | [오대옥천냉면](https://www.diningcode.com/profile.php?rid=7gNBAA8VGxyt), [그랜드가든](https://www.diningcode.com/profile.php?rid=cB4YKbiGQWVY) |

- 해산물이 주재료인 메뉴와 해물 육수로 표시된 메뉴를 제외했습니다. 같은 식당에서 해산물을 다룰 수 있습니다. 양념, 육수, 고명, 반찬까지 매장에 확인하지는 않았습니다.
- 메뉴를 여러 가지 파는 집은 여러 필터에서 찾을 수 있습니다. 일부 가격은 포장이나 세트 기준입니다. 정성옛날돈까스의 물냉면은 방문 후기에만 있어 가격을 표시하지 않았습니다.
- **영업 중만**은 한국 시각과 수록된 영업시간표를 대조합니다. 확인한 휴식 시간과 주문 마감을 반영하고 시간 정보가 없는 식당과 미확인 요일을 제외합니다. 공휴일과 임시 휴무, 조기 품절은 반영하지 않습니다.
- [메뉴 예시 이미지와 제작 프롬프트](assets/food/IMAGES.md)를 확인할 수 있습니다. 가게별 실제 음식은 다를 수 있습니다.

## 수정과 배포 준비

[places.js](places.js)의 식당별 메뉴, 시간표, 주소, 출처를 수정하세요. `id`는 개인 기록과 연결되므로 바꾸지 마세요. [index.html](index.html), [style.css](style.css), [icons.js](icons.js), [app.js](app.js)와 [assets](assets/)를 함께 두면 정적 사이트로 작동합니다.

수정 후 한 파일 버전이 필요하면 프로젝트 폴더에서 아래 명령을 실행합니다. Node.js 이외의 의존성은 없습니다.

```sh
node tools/pack.mjs
```

사용한 글꼴은 [Pretendard](assets/fonts/OFL-Pretendard.txt), [Black Han Sans](assets/fonts/OFL-BlackHanSans.txt), [Gaegu](assets/fonts/OFL-Gaegu.txt)입니다. 각 글꼴의 SIL Open Font License는 한 파일 버전에도 포함돼 있습니다.
