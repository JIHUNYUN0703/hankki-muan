# 메뉴 이미지 제작 기록

OpenAI 내장 이미지 생성 도구(image_gen)로 만든 메뉴 예시입니다. 가게에서 촬영한 사진이 아닙니다. 원본은 따로 보존하고 WebP로 변환해 `assets/food/`에 담았습니다. 네 장씩 묶인 사진은 CSS로 한 영역만 보여 줍니다.

| 파일 | 왼쪽 위 | 오른쪽 위 | 왼쪽 아래 | 오른쪽 아래 |
| --- | --- | --- | --- | --- |
| [food-a.webp](food-a.webp) | 등심카츠 | 간짜장 | 돈코츠라멘 | 쫄면 |
| [food-b.webp](food-b.webp) | 물냉면 | 부대찌개 | 옛날돈까스 | 달걀프라이 간짜장 |
| [food-c.webp](food-c.webp) | 매운돈코츠라멘 | 쫄면과 돈까스 | 부대찌개 | 물냉면 |
| [food-d.webp](food-d.webp) | 픽업용 부대찌개 밀키트 | 비빔냉면 | 물칡냉면 | 치즈와 피망을 넣은 돈까스 |
| [food-e.webp](food-e.webp) | 간짜장과 소스 | 탕수육 | 소스를 부은 간짜장 | 돈까스와 쫄면 |
| [food-f.webp](food-f.webp) | 눈꽃치즈돈까스 | 유니짜장 | 데미그라스돈까스 | 숯불 로스카츠 |

[첫 화면 부대찌개](budae.webp)는 한 장의 가로 사진입니다. 로고와 작은 메뉴 아이콘은 직접 작성한 SVG입니다.

## 생성 프롬프트

### budae.webp

```text
Use case: photorealistic-natural
Asset type: wide, panoramic editorial food photograph for a Korean restaurant home page background. A single photograph, landscape 2.7:1, 2304 by 864 or similar wide crop.
Primary request: an almost overhead very delicious real Korean budae-jjigae (의정부 부대찌개) simmering in a broad shallow black steel hotpot on a dark worn walnut table. Artfully messy, intensely appetizing, a photo for a great local Seoul food magazine, not an advert, no text or graphics anywhere.
Composition is essential: leave the entire left 43 percent quiet with just dark chocolate brown wood grain, a little moody natural shadow, maybe an edge of dark folded linen and metal spoon in the lower left background. The pot fills the RIGHT half. Its center is at 73% width, 49% height; its diameter is 51% of image width, larger than frame height so it's cropped slightly at top and bottom, filled with ingredients. Nothing important near the left. A hint of blurred cropped white rice bowl at the extreme top right and some stainless chopsticks nearby. Rich right-hand focal point.
Subject: bubbling scarlet-orange spicy broth with distinct glistening pools in between generous natural clusters of obliquely sliced pinkish browned Korean sausages, little rectangles of spam luncheon meat, several slices of white tofu, thinly sliced bright green Korean scallion curls in the middle, kimchi and a tangle of curly just-cooked golden instant ramen noodles along a quadrant. An inviting real-world Korean stew, translucent rising wisps of steam curling to upper left, not posed in perfect circles. No seafood, no eggs, no fishcake, no cheese. Show a sense of heat and just served.
Style: high end food photography, tack sharp on pot, tactile surface texture, appetizing warm directional soft side daylight, contrast with the dark quiet tabletop, a little analog film grain, luminous gentle specular highlights, authentic. No people, no typography, no labels, no watermark, no illustration, no collage, no CGI.
```

### food-a.webp

```text
Use case: photorealistic-natural
Asset type: one 2-by-2 editorial food photography contact sheet for a Korean food journal website, full bleed landscape 3:2 canvas, highest resolution (2400x1600 if possible).
Composition: exactly 4 different horizontal rectangular photographs as four identical sized quadrants, hard seams at exact center vertically and horizontally. No padding, no borders, no white gaps, no lettering, no type anywhere. EACH is a separate rich and enticing, authentic Korean restaurant food photograph with unique camera angle & light, food large in frame, focused on the central ingredients, dish stretching to frame edges, slightly cropped. Natural messiness, light catching the handsome texture of the ingredients. Varied real lived-in Korean tabletops and ceramic tableware as described. The four adjacent evenly sized PHOTOGRAPHS must meet edge to edge without any gutter. Absolutely no seafood or fish cakes anywhere. No humans or hands; no text, no logos, no cutouts, no watermarks, not 3D.
Top left: Juicy, thick, Japanese style Korean pork loin tonkatsu cut into 6 thick strips. Three pieces turned up to reveal off-white juicy pork center, lacy fluffy crunchy golden panko crust, on small wire rack on charcoal black ceramic plate with an airy pile of fine white cabbage at back, lemon wedge and tiny dab of wasabi. Close three-quarter view, natural golden side light, warm light wood backdrop. Intense crisp textural detail.
Top right: Korean-Chinese gan-jjajangmyeon 간짜장, true deep glossy dark brown-black chunky chunjang sauce with irregular diced onion chunks and small pork cubes poured generously over golden Chinese noodles in a white porcelain bowl on a simple restaurant table. A few thin cucumber matchsticks as garnish on top; a little blurred yellow radish in back. Appetizing savory shine. High oblique overhead view. No egg.
Bottom left: Gorgeous bowl of milky creamy ivory tonkotsu ramen. Three large round slices of rich caramelized pork belly chashu, sliced soft-boiled egg with bright jammy orange yolk, mound of sliced bright green scallions, fine wavy ramen noodles peeking through bone broth, in speckled rustic light ceramic ramen bowl on a darker wooden ramen bar. 45 degree angle close, luminous warm natural light.
Bottom right: Korean jjolmyeon 쫄면, a vivid fresh heap of thinly shredded green cabbage, cucumber and carrot, pale bean sprouts on chewy noodles piled into a wide deep white Korean bowl. Glistening vermilion red thick gochujang spicy sauce in middle, toasted sesame seeds, half a hardboiled egg with yellow center. View from almost overhead on a pale bright table, juicy and inviting. No sushi, no additional dishes in foreground.
```

### food-b.webp

```text
Top left: Korean mul-naengmyeon 물냉면 in a large stainless steel bowl on a dark wood table, cold clear light golden beef broth with very small slushy ice crystals, delicate thin grey-brown buckwheat noodles swirled in a nest, cucumber batons and a few slices of pickled white radish, two slices of lean brown brisket, a halved hard boiled egg. A refreshing clean editorial photo looking down, very fine detail.
Top right: Close view of real Korean budae jjigae spicy red army stew in a wide shallow dark metal pot on a restaurant table. Steam wafting up. Clusters of irregular diagonal slices of browned pink Korean frankfurter sausages, rectangles of luncheon meat, golden curly instant noodles, rice cakes, thinly sliced fresh green onions and tofu simmering in a gleaming orange red chili broth. Daylight glancing from the side, just bubbling. Rich and zesty.
Bottom left: Korean old-school whole pork cutlet 왕돈까스 on a retro big ivory oval plate on a wood table. A broad thin flat irregular oval crumbed golden brown pork schnitzel, lavish warm glossy brown demi-glace sauce covering much of the top, golden crispy edges, with a side of finely shredded cabbage salad and pink dressing, spoonful of corn kernels and small scoop of plain white rice. Close up from a 55 degree high angle. No egg, no garnish on top.
Bottom right: High angle close view of delicious Korean ganjjajang noodles. A lacy-edged fried egg with a single beautiful golden yellow yolk resting on top of a generous glossy pile of jet black sauteed black bean sauce with distinctly diced dark onion and pork, covering golden noodles peeking through, served in a simple white bowl on a deep red-brown tabletop. Blurred side of yellow pickled radish, cozy casual local Korean chinese restaurant. No peas, no seafood at all.
```

### food-c.webp

```text
Use case: photorealistic-natural
Asset type: one 2-by-2 editorial food photography contact sheet for a Korean food journal website, full bleed landscape 3:2 canvas, highest resolution (2400x1600 if possible).
Composition: exactly 4 different horizontal rectangular photographs as four identical sized quadrants, hard seams at exact center vertically and horizontally. No padding, no borders, no white gaps, no lettering, no type anywhere. EACH is a separate rich and enticing, authentic Korean restaurant food photograph with unique camera angle & light, food large in frame, focused on the central ingredients, dish stretching to frame edges, slightly cropped. Natural messiness, light catching the handsome texture of the ingredients. Varied real lived-in Korean tabletops and ceramic tableware as described. The four adjacent evenly sized PHOTOGRAPHS must meet edge to edge without any gutter. Absolutely no seafood or fish cakes anywhere. No humans or hands; no text, no logos, no cutouts, no watermarks, not 3D.
Top left: Korean restaurant Japanese spicy tonkotsu ramen in a wide dark navy bowl on a light oak counter. Warm creamy orange pork bone broth with bright red chili oil shimmering on top, slightly wavy thin noodles showing, two mouthwatering slices of grilled pork chashu, bean sprouts, scallion rings, a halved soy-marinated egg with jammy yolk. Atmospheric low oblique angle, specular highlights.
Top right: Traditional Korean bunsik 쫄면, close-up of spicy chewy round jjolmyeon noodles already tossed in delicious deep red glossy spicy sweet sauce, topped with sesame seeds, lightly blanched soybean sprouts and fresh thinly julienned vegetables (carrots, cucumbers, lettuce), a small serving of crispy breaded pork cutlet on a separate plate blurred in background. Focus on red glistening noodles. In a Korean casual eatery, sunlit formica table.
Bottom left: Homemade Korean budae-jjigae in a broad silver pan, top-down composition on a pale wood table with blurred rice bowl at edge. Generously filled, simmering fiery red-orange broth, thick slices of various sausages and luncheon meats, kimchi, spring onion cut on a slant and a bit of tofu, nest of curly ramyun noodles in the center, streaks of melted golden cheese. Realistic inviting lunch.
Bottom right: Close view of ice cold Korean 물냉면 naengmyeon. Stainless steel bowl on a sunny table, clear icy pale broth, dark fine buckwheat noodles wound together, matchstick-sized cucumber strips, thin sliced white radish, half a boiled egg and a small dab of red pepper seasoning, ice crystals in broth. Very refreshing in vivid summer side-light, slight depth of field. No seafood, no fish, no sashimi.
```

### food-d.webp

```text
Use case: photorealistic-natural
Asset type: one 2-by-2 editorial food photography contact sheet for a Korean food journal website, full bleed landscape 3:2 canvas, highest resolution (2400x1600 if possible).
Composition: exactly 4 different horizontal rectangular photographs as four identical sized quadrants, hard seams at exact center vertically and horizontally. No padding, no borders, no white gaps, no lettering, no type anywhere. EACH is a separate rich and enticing, authentic Korean restaurant food photograph with unique camera angle & light, food large in frame, focused on the central ingredients, dish stretching to frame edges, slightly cropped. Natural messiness, light catching the handsome texture of the ingredients. Varied real lived-in Korean tabletops and ceramic tableware as described. The four adjacent evenly sized PHOTOGRAPHS must meet edge to edge without any gutter. Absolutely no seafood or fish cakes anywhere. No humans or hands; no text, no logos, no cutouts, no watermarks, not 3D.
Top left: A Korean takeout meal kit for budae jjigae on a honey oak kitchen counter. Three individual crystal clear sealed transparent pouches, artfully spread out overlapping, one contains sliced pink sausages and rectangles of luncheon ham, one holds spring onions, beans and tofu, another holds spicy red broth; a single square block of uncooked instant noodles is visible. Clean, tempting, close overhead crop. No branding or labels.
Top right: Closeup angled from above a shiny brushed steel bowl of spicy Korean bibim naengmyeon. Fine dark thin cold noodles covered in thick luscious scarlet red sauce, finished off with three slices of pale brown boiled beef, julienned cucumber, radish, half a hard-boiled egg and scattered sesame seeds, elegant warm sunlight.
Bottom left: Looking down at glistening Korean mul chik naengmyeon, a small swirl of very thin chestnut dark brown arrowroot cold noodles partly submerged in translucent icy light honey-coloured beef broth with ice crystals, topped with pickled radish, crisp julienned cucumber, and one half hard-boiled egg. A few vivid red chili seasoning flakes on top. Stainless steel bowl reflecting a blue-grey table. Cool, refreshing, generous proportions.
Bottom right: On an ivory oval plate, large golden crispy panko pork cheese cutlet already sliced into thick strips at a humble Korean retro restaurant, smothered with glossy dark chestnut demi-glace gravy and showing a very appetizing cross-section of soft melted mozzarella cheese and small bits of diced green peppers. Shredded cabbage with creamy pink dressing at the back, steaming white rice. Low angle macro of crispy crumb and cheese.
```

### food-e.webp

```text
Use case: photorealistic-natural
Asset type: one 2-by-2 editorial food photography contact sheet for a Korean food journal website, full bleed landscape 3:2 canvas, highest resolution (2400x1600 if possible).
Composition: exactly 4 different horizontal rectangular photographs as four identical sized quadrants, hard seams at exact center vertically and horizontally. No padding, no borders, no white gaps, no lettering, no type anywhere. EACH is a separate rich and enticing, authentic Korean restaurant food photograph with unique camera angle & light, food large in frame, focused on the central ingredients, dish stretching to frame edges, slightly cropped. Natural messiness, light catching the handsome texture of the ingredients. Varied real lived-in Korean tabletops and ceramic tableware as described. The four adjacent evenly sized PHOTOGRAPHS must meet edge to edge without any gutter. Absolutely no seafood or fish cakes anywhere. No humans or hands; no text, no logos, no cutouts, no watermarks, not 3D.
Top left: High angle editorial photo in a modest old Korean Chinese restaurant. Gan-jjajang noodles as two bowls side by side on a warm yellow wood tabletop. A large off-white bowl of slightly wavy freshly cooked yellow wheat noodles with a few thin matchsticks of cucumber on the left, and almost as large a round bowl filled with an appetizing chunky glossy near-black fried black bean paste sauce, diced onion and pork on the right. Put both at the same height in the center, with just a glimpse of yellow pickled radish at the back.
Top right: Tangsu-yuk, old-school Korean Chinese sweet and sour pork. Enticing heap of irregular crispy golden elongated battered boneless pork strips drizzled with glossy translucent amber-red sweet and sour sauce, black wood ear mushrooms, slices of carrot, cucumber, onions, on a classic red patterned white oval plate. Oblique close shot from a low angle. Retro Korean diner table.
Bottom left: Extreme close overhead view of a white bowl with a red geometric rim, filled with freshly cooked springy yellow wheat noodles mostly covered in a shiny dark black-brown ganjjajang sauce freshly stir-fried with many chunky diced onions and little morsels of pork. Some noodles at one side. Small garnish of fresh matchstick cucumber. A plate of yellow pickled radishes blurred in the far upper corner on a pale speckled table.
Bottom right: Three quarter angle on a generous Korean pork cutlet dinner. White plate with large thin breaded crispy fried pork loin cutlet, glossy brown demi-glace sauce across the center, small rounded mound of white rice, shredded cabbage, and small side portion of spicy red Korean chewy jjolmyeon noodles with julienned cucumber next to the cutlet. Bright natural window light. Show delicious golden panko texture and a crispy edge.
```

### food-f.webp

```text
Use case: photorealistic-natural
Asset type: one 2-by-2 editorial food photography contact sheet for a Korean food journal website, full bleed landscape 3:2 canvas, highest resolution (2400x1600 if possible).
Composition: exactly 4 different horizontal rectangular photographs as four identical sized quadrants, hard seams at exact center vertically and horizontally. No padding, no borders, no white gaps, no lettering, no type anywhere. EACH is a separate rich and enticing, authentic Korean restaurant food photograph with unique camera angle & light, food large in frame, focused on the central ingredients, dish stretching to frame edges, slightly cropped. Natural messiness, light catching the handsome texture of the ingredients. Varied real lived-in Korean tabletops and ceramic tableware as described. The four adjacent evenly sized PHOTOGRAPHS must meet edge to edge without any gutter. Absolutely no seafood or fish cakes anywhere. No humans or hands; no text, no logos, no cutouts, no watermarks, not 3D.
Top left: An inviting close high-angle photo at a small Korean noodle shop in Namak of a single snow cheese donkkaseu. One golden panko breaded pork cutlet on an oval speckled cream plate, cut into seven substantial slices, topped with dark sauce and a fluffy snowy cap of finely shaved white cheese over its center. Crunchy edges visible. Small mound of shredded cabbage and a cherry tomato at the back. Soft pale timber table, diffused window light.
Top right: Authentic Korean Chinese yuni jjajangmyeon in a white fluted ceramic noodle bowl. A very generous blanket of dark glossy brown-black bean sauce, made with finely ground pork crumbles and very finely minced onions, over bouncy yellow wheat noodles partly peeking out. The sauce is fine grained, distinctly minced, no large cubes. Skinny julienne of vivid green cucumber on top. Yellow pickled radish dish peeks from the back, deep burgundy table. Dramatic side-light on the luscious sauce, intimate close-up from only slightly above.
Bottom left: Korean Japanese diner, delicious thin and extra wide golden pork loin cutlet sliced into parallel strips, plentiful rich warm creamy caramel-brown demi-glace sauce poured across the center, some corners still crispy. White rice, ribbons of shredded cabbage with dressing and one broccoli floret at the edge of a large white plate. Indirect afternoon light, cozy wooden counter. Shot from directly overhead with cutlet diagonal across the frame.
Bottom right: Low macro shot of a robust, thick juicy charcoal-smoked Japanese pork loin rosu katsu served already sliced in a neat row. Cross sections of cooked pale white pork with a small glistening fat cap showing inside deeply golden, distinct coarse crisp panko. Served dry on a metal wire rack set into a dark charcoal ceramic plate. A dab of green wasabi and a little pile of flake salt, blurred shredded cabbage behind. Warm directional light on a rustic dark wooden tabletop.
```
