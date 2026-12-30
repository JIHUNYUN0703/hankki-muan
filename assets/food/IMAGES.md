# 한끼수첩 사진과 메뉴 이미지

## 직접 찍은 방문 사진

- [대성한식맛집](daeseong/) 사진 13장에는 부대찌개와 뚝배기, 방문할 때마다 달라진 밑반찬을 담았습니다. 사진 수는 방문 횟수를 뜻하지 않습니다.
- [길라멘](gil/01.jpg) 사진 1장은 남악 길라멘에서 찍었습니다.

직접 촬영한 사진은 전달받은 Ultra HDR JPEG 원본입니다. 해상도, 색상 프로필과 HDR 정보를 그대로 유지했습니다. 파일에 촬영 위치와 기기명, 촬영일이 포함되지 않은 것을 확인한 뒤 원본 파일 이름만 바꿨습니다. 가게 상세 화면에서 사진 전체를 볼 수 있습니다. 브라우저에서 개인적으로 추가하는 사진은 공개 페이지에 올라가지 않습니다.

## AI 메뉴 예시

OpenAI 내장 이미지 생성 도구(image_gen)로 만든 메뉴 예시입니다. 가게에서 촬영한 사진이 아닙니다. 원본은 따로 보존하고 WebP로 변환해 `assets/food/`에 담았습니다. 네 장씩 묶인 사진은 CSS로 한 영역만 보여 줍니다.

| 파일 | 왼쪽 위 | 오른쪽 위 | 왼쪽 아래 | 오른쪽 아래 |
| --- | --- | --- | --- | --- |
| [food-a.webp](food-a.webp) | 등심카츠 | 간짜장 | 돈코츠라멘 | 쫄면 |
| [food-b.webp](food-b.webp) | 물냉면 | 부대찌개 | 옛날돈까스 | 달걀프라이 간짜장 |
| [food-c.webp](food-c.webp) | 매운돈코츠라멘 | 쫄면과 돈까스 | 부대찌개 | 물냉면 |
| [food-d.webp](food-d.webp) | 픽업용 부대찌개 밀키트 | 비빔냉면 | 물칡냉면 | 치즈와 피망을 넣은 돈까스 |
| [food-e.webp](food-e.webp) | 간짜장과 소스 | 탕수육 | 소스를 부은 간짜장 | 돈까스와 쫄면 |
| [food-f.webp](food-f.webp) | 눈꽃치즈돈까스 | 유니짜장 | 데미그라스돈까스 | 숯불 로스카츠 |
| [food-g.webp](food-g.webp) | 제육볶음 | 삼겹김치찌개 | 우삼겹순두부찌개 | 부대찌개 |
| [food-k.webp](food-k.webp) | 얼큰이 칼국수 | 콩국수 | 육개장 | 옛날돈까스 |

[첫 화면 부대찌개](budae.webp), [갈비탕](galbitang.webp), [김밥](gimbap.webp), [닭꼬치](dakkochi.webp), [육회비빔밥](yukhoe-bibimbap.webp), [생고기](saenggogi.webp)는 각각 한 장의 가로 사진입니다. 로고와 작은 메뉴 아이콘은 직접 작성한 SVG입니다.

## AI 이미지 생성 프롬프트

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

### food-g.webp

```text
Use case: photorealistic-natural
Asset type: a contact sheet of FOUR separate real-looking Korean lunch food photographs in an EXACT TWO BY TWO grid, overall landscape aspect 3:2. Each quadrant is its own landscape image, no seams, no gutters, no borders, no letters, no words anywhere. The two vertical and horizontal joins at exactly 50 percent. All four separate photos have one hero dish and a few side dishes on a warm light brown wood table at a small, beloved, casual Korean neighborhood diner in Mokpo. The pride of this place is its beautiful array of fresh banchan. Generous vivid food, natural soft window light, crisp foreground detail and gentle focus falloff, seen from above at a 45-degree angle. Each image is close enough that the main dish covers at least 65 percent of its quadrant; leave the central food detail at the center of each quadrant to allow wide cropping. Each table setting is completely separate.
TOP LEFT photograph: authentic jeyuk bokkeum 제육볶음, beautifully caramelized thinly sliced pork stir-fried with onion and gochujang, red and glossy with toasted sesame and scallion, served heaped on a plain ivory oval plate, in focus. Surround it with visible several neat small white side dishes of fresh Korean namul spinach, lightly seasoned bean sprouts, rolled egg gyeranmari, and a stainless bowl of white rice. Colorful and real.
TOP RIGHT photograph: authentic samgyeop kimchi jjigae 삼겹김치찌개. Generously cut strips of pork belly with distinct layers of fat, soft translucent red napa cabbage kimchi, a few thin white tofu squares, scallions in a vivid brick red simmering broth in a dark black Korean earthenware pot. A glimpse of rice and fresh green banchan on the side.
BOTTOM LEFT photograph: Korean beef soft tofu stew 우삼겹순두부찌개. Emphasize generous soft billowy white curds of silky sundubu in an orange broth with thin curled brown slices of cooked beef belly and a shiny golden egg yolk, chopped green onion, in a black ttukbaegi. A glimpse of small white dishes of fresh banchan behind.
BOTTOM RIGHT photograph: Budae jjigae 부대찌개 in a shallow small stainless steel pan. Red soup with distinct sliced sausage rounds, rectangles of pink luncheon meat and green onions, a small nest of curly yellow ramen at one side. Fresh banchan and steamed white rice visible behind.
No collage overlaps. No ingredients cross between quadrants. No seafood, no fish, no shellfish, no people, no hands, no watermarks. No text.
```

### galbitang.webp

```text
Use case: photorealistic-natural
Asset type: one standalone, full-bleed landscape editorial food photograph with 3:2 aspect ratio for a Korean local food journal. One image, no frames or text.
An exceptionally hearty bowl of authentic Korean galbitang (갈비탕), clear beef short-rib soup at a small restaurant in Mokpo. Close, slightly elevated 45-degree view. A thick simple traditional black Korean stoneware ttukbaegi on a worn honey oak table fills most of the frame, the central subject is many very meaty naturally irregular chunks of boiled short ribs with soft brown beef clinging to several short pale bone ends rising from a clear, pale, golden beef broth. Deep soup with a few tiny glossy dots of rendered beef fat, freshly sliced green and pale scallion rings and thinly sliced ivory radish, a delicate wisp of steam. Make the portion generously full. Soft side light through a window, crisp sharply focused texture of tender simmered beef and glistening broth in the center; subtle background blur with a small bowl of white rice on the left and a small plate of diced radish kimchi behind. Beautifully appetizing and believable at a neighborhood lunch spot. Crop all sides a little, keep the best detail centrally within the middle 65 percent of the frame vertically to allow a wide crop. No red broth, no seafood, no shellfish, no meatballs, no grilled meat, no eggs, no humans, no text, no logos, no watermarks.
```

### gimbap.webp

```text
Use case: photorealistic-natural
Asset type: one full-bleed landscape editorial food photograph in 3:2 aspect ratio for a Korean local food journal. No borders, letters, logos or people.
Close-up at a small, casual Korean gimbap shop in Mokpo. A single long roll of Korean gimbap has been sliced into generous bite-sized rounds and laid out in a relaxed, gently overlapping diagonal row across a simple shallow ivory ceramic plate on a honey oak table. The nearest two pieces tip slightly toward the camera, showing a tight, delicious cross-section of a few distinct fillings: golden yellow pickled radish, a fluffy pale egg omelet strip, bright carrots, blanched dark green spinach, brown burdock and a little pink ham, all enclosed in a thin ring of pearly white short-grain rice wrapped in thin glossy black seaweed. A light scattering of sesame seeds, a couple scattered tiny rice grains. Natural side lighting from a window catches the sesame oil sheen and texture. Warm tones, realistic, unfussy, slightly overhead at a 40 degree angle with crisp focus in the middle, larger than life delicious detail, just a glimpse of a side plate of yellow danmuji in soft focus in the upper left background. Keep the best food detail centered within the middle two thirds vertically to allow a wide crop. No seafood fillings, no crab sticks, no fish cake, no sushi, no raw fish, no sauce, no lettering, no watermarks.
```

### dakkochi.webp

```text
Use case: photorealistic-natural
Asset type: one single full bleed appetizing 3:2 landscape editorial food photograph for a personal Korean neighborhood food journal. No text, no collage.
Close-up of two Korean street snack chicken skewers (분식집 닭꼬치) with a lightly glistening deep reddish amber Korean sweet and spicy glaze on the craggy golden, slightly crisp edges of bite sized chicken thigh pieces. A few tiny sesame seeds on the top, big satisfying generous pieces closely threaded in two continuous rows on two plain slender straight bamboo skewers, simply set side by side diagonally on a small cream-colored oval plate lined with thin folded white paper. Wooden handles protrude visibly from the two skewers toward the lower left and the chicken is central. Familiar and a little nostalgic, like an after-school snack from an old neighborhood bunsik stand in Mokpo, Korea. Worn warm medium brown wood table, soft natural window light. Shot from a close 45-degree angle looking down. Detailed, real, delicious texture, soft focus on the edges. A tiny out-of-focus dish of yellow pickled radish in the upper right corner. Keep the central food very large within the middle 60 percent vertically of the photograph so that it can be cropped wide. No seafood, no fruit, no vegetables threaded on the skewers, no rice cakes, no green onions, no extra sticks, no dipping sauces, no utensils, no people, no borders, no words, no logos, no watermarks.
```

### food-k.webp

```text
Use case: photorealistic-natural
Asset type: high-definition editorial food contact sheet for a Korean menu guide. Four independent photographs in an exact TWO BY TWO grid, 3:2 landscape canvas at the highest available resolution. Straight joins at exactly 50 percent horizontally and vertically. No borders or white lines, no text anywhere. A completely distinct dish in each quadrant, no overlapping or split objects across seams. Make them sharp, moist, richly textured, appetizing, natural light, not stylized.
Each photo is a tight close-up of one Korean dish, generous portion on warm brown oak in the natural daylight of a neighborhood restaurant in southern Korea, shot at a 40 degree angle from above. Center each hero dish within its own quadrant, with enough of its edges showing. Food fills 80 percent or more of its own quadrant. Center most delicious ingredients and texture in the middle half vertically to allow wide cropping. Minimal background, unpretentious, real.
TOP LEFT: Authentic 얼큰이 버섯 칼국수, spicy Korean knife cut noodle hot pot in a shallow wide stainless steel pan. Thick irregular flat white wheat noodle ribbons clearly visible rising from simmering spicy red broth with fresh stems of green minari and a few oyster mushrooms, several thin slices of cooked beef shabu-shabu folded on one side. Slight steam.
TOP RIGHT: Authentic Korean summer kongguksu 콩국수, a round stainless steel bowl filled with silky cold, opaque, creamy pale ivory-beige soybean milk with tiny visible bean flecks, thin white wheat noodles coiled in the center underneath the thick creamy surface, thin sticks of cucumber and a little ground sesame topping. Cooling, clean, simple. No red sauce.
BOTTOM LEFT: Traditional Korean yukgaejang 육개장. Round glossy dark earthenware Korean bowl full of bright red beef soup, heaping shreds of long, tender simmered beef brisket, long split green and white scallions, brown gosari bracken shoots, a few bean sprouts. Fine droplets of delicious chili oil, very appetizing. A small steel bowl of white rice on the side faintly in background. NO noodles.
BOTTOM RIGHT: Old-fashioned Korean 경양식 옛날돈까스. A very broad thin breaded fried pork cutlet on an oval cream porcelain plate, crispy golden crumb edges and glossy, rich brown demi-glace sauce poured over much of it. One end has been cut into two neat small strips revealing the white pork inside. Scoop of white rice and shredded cabbage with a few lines of pink dressing at back. Familiar Korean diner comfort food.
No seafood or fish of any kind, no words, no signage, no logos, no hands, no people, no watermarks or frames.
```

### yukhoe-bibimbap.webp

```text
Use case: photorealistic-natural
Asset type: A landscape menu example for a personal Korean restaurant notebook, 3:2, high resolution, one real-life style food photograph.
Subject: An appetizing bowl of Korean 육회비빔밥 (yukhoe bibimbap), southern Korean neighborhood restaurant style. A generous small mound of thin, irregular short matchsticks of fresh crimson raw beef, lightly dressed in sesame oil and scattered toasted sesame seeds, in the very center of a broad low brushed stainless steel Korean bibimbap bowl. Surround the beef loosely with vivid shredded green lettuce, bean sprouts with yellow tips, slivers of carrot, pale radish and a few cucumber matchsticks. White rice grains peek out underneath. A little thick red gochujang tucked against one edge. Keep distinctive pink-red beef as the focus.
Composition: Natural close-up looking down from about 50 degrees, framed horizontally on a simple warm brown wooden tabletop. The large round bowl fills most of the frame with some rim visible. Keep the most interesting textures in the central half so they survive a wide crop. Very subtle depth of field and soft side light from a window, sharp center, realistic texture and color.
Constraints: No text, no watermark, no brands, no people, no hands, no seafood, no fish, no seaweed, no egg covering the beef, no cooked or minced meat, no steam, no collage.
```

### saenggogi.webp

```text
Use case: photorealistic-natural
Asset type: Single landscape 3:2 food photograph for a Korean restaurant guide. This is an illustrative menu example.
Subject: Jeollanam-do Korean Hanwoo saenggogi (한우 생고기, 육사시미) served at a modest butcher's restaurant in Mokpo. On a wide oval plain white porcelain platter, a generous array of individually hand-cut, slightly overlapping slices of deep ruby lean raw beef, cut across the grain into short broad irregular rectangles around 4 mm thick and 4 cm long. The beef is moist, fresh and unseasoned. A few delicate white streaks and subtle visible muscle grain distinguish the slices. Arrange the pieces in natural loose overlapping rows on the plate. One small round white saucer of thick, dark scarlet Korean crushed garlic and chili dipping sauce with sesame oil at the back right. The plate sits on a warm medium brown wooden table in a neighborhood Korean restaurant.
Framing and mood: horizontal, close up from 40 degrees above, soft daylight, realistic natural colors. Food fills almost the entire frame, sharply focused meat texture through the center, enough edge of the white dish to read clearly, unobtrusive background. Make the center attractive even in an extra-wide crop.
Constraints: No text or signs, no branding or logo, no watermark, no people, no collage. No seafood, fish, egg, rice or steak. No minced meat or julienne cuts. No blood or liquid pooled on the plate.
```
