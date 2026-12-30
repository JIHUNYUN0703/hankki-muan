"use strict";

const $ = selector => document.querySelector(selector);
const page = $("#restaurants");
const modal = $("#dialog");
const storageKey = "hankki-muan-v1";
const pickFilter = "강추";
const filters = [pickFilter, ...MENU];
const defaultPhotos = {"부대찌개":"b1", "돈까스":"a0", "중식":"e1", "간짜장":"a1", "라멘":"a2", "쫄면":"a3", "냉면":"b0"};
const defaults = {title:$("#book-name").textContent, intro:$("#intro").textContent, personal:false};
const state = { menu: "", area: "", saved: false, open: false, query: "", personal: false };
const initial = () => ({version:1, added:[], favorites:[], hidden:[], notes:{}, photos:{}, profile:{...defaults}});
const escapeText = value => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const money = price => price == null ? "가격 확인" : price.toLocaleString("ko-KR")+"원";
const normalize = value => value.normalize("NFC").toLowerCase().replace(/돈가스|돈카츠/g,"돈까스").replace(/[\s·.,()\-]/g,"");
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const scrollToList = () => page.scrollIntoView({behavior:reducedMotion() ? "instant" : "smooth"});
const isCustom = place => place.id.startsWith("my-");
const city = p => p.area === "목포" ? "목포시" : "무안군";
const mapArea = p => p.area === "목포" ? city(p) : city(p)+" "+p.area;
const addressOf = p => isCustom(p) || !p.address ? p.address : city(p)+" "+p.address;
const locationLabel = p => [p.area, p.neighborhood, p.pickup && "픽업", p.candidate && "후보"].filter(Boolean).join(" · ");
const allPlaces = () => [...book.added, ...PLACES];
const getPlace = id => allPlaces().find(p => p.id === id);
const makeId = () => "my-"+(crypto.randomUUID?.() || Array.from(crypto.getRandomValues(new Uint32Array(4)),n => n.toString(36)).join("-"));

let transient = false;
let noticeTimer;
let previousDraw = "";
let book = readBook();
state.personal = book.profile.personal;
const mine = p => isCustom(p) || book.favorites.includes(p.id) || book.notes[p.id] || book.photos[p.id];

function notice(message) {
  const bar = $("#notice");
  if (bar.parentNode !== (modal.open ? modal : document.body)) (modal.open ? modal : document.body).append(bar);
  bar.textContent = message;
  bar.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { bar.hidden = true; }, 2800);
}

// Rebuild imported objects field by field. Only known categories and embedded JPEG/WebP images are accepted.
function validatedBook(value) {
  const valid = condition => { if (!condition) throw new Error("수첩 파일의 형식이 맞지 않아요."); };
  const field = (v, max) => {
    valid(typeof v === "string" && v.length <= max);
    return v.trim();
  };
  valid(value?.version === 1 && Array.isArray(value.added) && value.added.length <= 1000);
  const ids = new Set(PLACES.map(p => p.id));
  const out = initial();
  if (value.profile) {
    out.profile.title = field(value.profile.title,8) || defaults.title;
    out.profile.intro = field(value.profile.intro,50) || defaults.intro;
    out.profile.personal = value.profile.personal === true;
  }
  for (const entry of value.added) {
    const {id,area,items} = entry;
    valid(typeof id === "string" && /^my-[a-z0-9-]{5,60}$/.test(id) && !ids.has(id));
    const name = field(entry.name, 42);
    valid(name && DISTRICTS.includes(area) && Array.isArray(items) && items.length === 1);
    const [[kind,dish,cost]] = items;
    valid(MENU.includes(kind) && field(dish,32) && (cost === null || (Number.isSafeInteger(cost) && cost > 0 && cost <= 9999999)));
    out.added.push({ id, name, area, address:field(entry.address,100), items:[[kind,dish.trim(),cost]], photo:defaultPhotos[kind] });
    ids.add(id);
  }
  for (const key of ["hidden","favorites"]) {
    valid(Array.isArray(value[key]) && value[key].every(id => ids.has(id)));
    out[key] = [...new Set(value[key])];
  }
  for (const key of ["notes","photos"]) {
    valid(value[key] && typeof value[key] === "object" && !Array.isArray(value[key]));
    for (const [id,v] of Object.entries(value[key])) {
      valid(ids.has(id));
      if (key === "notes") out.notes[id] = field(v,140);
      else {
        valid(typeof v === "string" && v.length < 290000 && /^data:image\/(?:jpeg|webp);base64,[a-zA-Z0-9+/]+={0,2}$/.test(v));
        out.photos[id] = v;
      }
    }
  }
  return out;
}

function readBook() {
  try {
    const data = localStorage.getItem(storageKey);
    return data ? validatedBook(JSON.parse(data)) : initial();
  } catch {
    transient = true;
    return initial();
  }
}

function updateBook(change) {
  const next = structuredClone(book);
  change(next);
  if (!transient) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch (error) {
      if (error.name === "QuotaExceededError") {
        notice("저장 공간이 부족해요. 사진을 줄이거나 백업 후 정리해 주세요.");
        return false;
      }
      transient = true;
    }
  }
  book = next;
  render();
  return true;
}

function koreaTime(date = new Date()) {
  const now = new Date(date.getTime() + 9 * 60 * 60 * 1000);
  return {day:now.getUTCDay(), week:Math.ceil(now.getUTCDate()/7), hhmm:now.getUTCHours()*100 + now.getUTCMinutes()};
}

function inHours(place, now) {
  if (place.closedWeeks?.[now.day]?.includes(now.week)) return false;
  const slots = place.slotsByDay?.[now.day] ?? place.slots;
  return !!place.days?.includes(now.day) && slots.some(([start,end]) => now.hhmm >= start && now.hhmm < end);
}

function searchWords(text) {
  return text.replace(/유니\s*간?\s*짜장면?/g,"유니짜장").split(/[\s·,]+/).map(normalize).filter(Boolean).flatMap(word => {
    const term = word.replace(/중국집|중화요리|중식당/g, "중식");
    const area = ["목포시","목포","남악","무안군","무안"].find(a => term.startsWith(a) && filters.includes(term.slice(a.length)));
    return area ? [area,term.slice(area.length)] : [term];
  });
}

// A side dish in a price list doesn't make the restaurant a specialist.
function categories(place) {
  const kinds = place.specialties ?? [place.items[0][0]];
  return kinds.includes("간짜장") && !kinds.includes("중식") ? ["중식", ...kinds] : kinds;
}

function matchingItems(place, words) {
  const picksOnly = state.menu === pickFilter || words.includes(pickFilter);
  return place.items.filter(([kind,,,flags]) => {
    if (picksOnly && !flags?.pick) return false;
    return !state.menu || state.menu === pickFilter || kind === state.menu || (state.menu === "중식" && kind === "간짜장");
  });
}

function results(now = koreaTime()) {
  const words = searchWords(state.query);
  return allPlaces().filter(p => {
    if (book.hidden.includes(p.id) || (state.saved && !book.favorites.includes(p.id))) return false;
    if (state.personal && !mine(p)) return false;
    if (state.area && state.area !== p.area) return false;
    if (state.open && !inHours(p, now)) return false;
    const kinds = categories(p);
    if (state.menu && state.menu !== pickFilter && !kinds.includes(state.menu)) return false;
    const items = matchingItems(p, words);
    if (!items.length) return false;
    const searchable = [p.name, p.mapName, city(p), p.area, p.neighborhood, p.alias, p.address,
      ...kinds, ...items.flatMap(([kind,dish,price]) => [kind,dish,price]), book.notes[p.id]];
    const keywords = normalize(searchable.join(" "));
    return words.every(word => {
      if (word === "목포" || word === "목포시") return p.area === "목포";
      if (word === "무안" || word === "무안군") return p.area !== "목포";
      if (word === pickFilter) return true;
      if (MENU.includes(word)) return kinds.includes(word);
      return keywords.includes(word);
    });
  });
}

function featuredItem(place) {
  const words = searchWords(state.query);
  const items = matchingItems(place, words);
  if (!items.length) return place.items[0];
  const score = ([kind,label]) => words.filter(word => word !== "중식" && normalize(label+" "+kind).includes(word)).length;
  return items.reduce((best,item) => score(item) > score(best) ? item : best);
}

function picture(place) {
  const custom = book.photos[place.id];
  const [kind,dish] = featuredItem(place);
  const photo = place.photosByDish?.[dish] || place.photosByKind?.[kind] || place.photo;
  if (custom) return '<img class="picture own" alt="" src="'+custom+'">';
  return '<span class="picture sheet-'+photo[0]+' q'+photo[1]+'" aria-hidden="true"></span>';
}

function likeButton(place) {
  const liked = book.favorites.includes(place.id);
  return `<button class="like" type="button" data-like="${place.id}" aria-label="${escapeText(place.name)} 찜" aria-pressed="${liked}">${icon("heart")}</button>`;
}

function dishName([,dish,,flags]) {
  const badge = flags?.pick ? '<span class="pick-badge">'+icon("star")+pickFilter+'</span>' : "";
  return escapeText(dish)+badge;
}

function orderNote([,,,flags]) {
  return flags?.storeOnly ? '<span class="order-note">매장 주문만 가능 · 배달 불가</span>' : "";
}

function card(place) {
  const item = featuredItem(place);
  const price = item[2];
  const note = book.notes[place.id];
  const extra = place.items.length - 1;
  const line = note || place.intro || place.address || "내가 추가한 맛집";
  return `<li class="card">
    <div class="photo">${picture(place)}
      <span class="place-label">${icon("pin")}${locationLabel(place)}</span>
      ${isCustom(place) || book.photos[place.id] ? '<span class="personal">'+(book.photos[place.id] ? "내 사진" : "직접 추가")+'</span>' : ""}
    </div>
    <div class="card-copy">
      <h3><button type="button" data-place="${place.id}" class="card-open">${escapeText(place.name)}</button></h3>
      <p class="item">${dishName(item)}${price ? '<b>'+money(price)+'</b>' : ""}${extra ? '<span class="count">외 '+extra+'종</span>' : ""}</p>
      ${orderNote(item)}
      <p class="line${note ? " mine":""}">${escapeText(note ? "“"+note+"”" : line)}</p>
    </div>
    ${likeButton(place)}
  </li>`;
}

function resetFilters(keepList = false) {
  Object.assign(state, {menu:"",area:"",open:false,query:"",saved:keepList && state.saved,personal:keepList && state.personal});
  $("#query").value = "";
}

// Share only public category and district choices. Free text and personal data stay local.
function readListLink() {
  const params = new URLSearchParams(location.search);
  if (filters.includes(params.get("menu"))) state.menu = params.get("menu");
  if (DISTRICTS.includes(params.get("area"))) state.area = params.get("area");
  if (state.area || state.menu) state.personal = false;
}

function syncListLink() {
  if (!["http:","https:"].includes(location.protocol)) return;
  const url = new URL(location.href);
  for (const key of ["area","menu"]) {
    if (state[key]) url.searchParams.set(key, state[key]);
    else url.searchParams.delete(key);
  }
  if (!state.area && !state.menu && url.hash === "#restaurants") url.hash = "";
  if (url.href !== location.href) history.replaceState(history.state, "", url);
}

function render() {
  const {title,intro} = book.profile;
  $("#book-name").textContent = title;
  $(".logo").classList.toggle("custom-title",title !== defaults.title);
  $("#home").setAttribute("aria-label",title+" 홈");
  document.title = title+" — 남악·무안·목포 맛집";
  $("#intro").textContent = intro;
  const regions = DISTRICTS.filter(area => allPlaces().some(place => place.area === area && !book.hidden.includes(place.id)));
  if (!regions.includes(state.area)) state.area = "";
  syncListLink();
  if ($("#area").dataset.areas !== regions.join("|")) {
    $("#area").innerHTML = '<option value="">지역 전체</option>'+options(regions);
    $("#area").dataset.areas = regions.join("|");
  }
  const list = results();
  const selected = state.menu || state.area || state.open || state.query;
  $("#saved-count").textContent = book.favorites.filter(id => !book.hidden.includes(id)).length;
  $("#saved").setAttribute("aria-pressed",state.saved);
  $("#open-now").setAttribute("aria-checked",state.open);
  $("#area").value = state.area;
  $("#area").parentNode.classList.toggle("active",Boolean(state.area));
  $("#clear").hidden = !$("#query").value;
  const heading = state.menu === pickFilter ? "강추 메뉴" : "맛집 둘러보기";
  $("#list-title").textContent = state.saved ? "찜한 곳" : (state.query ? "검색 결과" : (state.personal ? "내가 고른 곳" : heading));
  $("#result-count").textContent = list.length;
  for (const button of document.querySelectorAll(".chip")) {
    button.setAttribute("aria-pressed",button.dataset.menu === state.menu);
  }
  const applied = $("#applied");
  applied.hidden = !selected && !state.saved && !state.personal && !transient;
  const tags = [];
  if (state.saved) tags.push('<button class="tag" data-reset="all">찜한 곳만 '+icon("close")+'</button>');
  if (state.personal) tags.push('<button class="tag" data-reset="all">내가 고른 곳만 '+icon("close")+'</button>');
  if (state.query) tags.push('<button class="tag" data-reset="query"><span>'+escapeText(state.query)+'</span>'+icon("close")+'</button>');
  if (state.open) tags.push("<span>등록된 시간표 기준 · 휴식·주문 마감·시간 미확인 제외</span>");
  if (selected) tags.push('<button data-reset="filters">'+icon("reset")+' 조건 초기화</button>');
  if (transient) tags.push("<span>이 창에서만 기록돼요. 닫기 전 수첩 관리에서 백업해 주세요.</span>");
  applied.innerHTML = tags.join("");
  const cards = $("#cards");
  cards.innerHTML = list.map(card).join("");
  $("#empty").hidden = list.length > 0;
  if (!list.length) {
    const noSaved = state.saved && !Number($("#saved-count").textContent);
    const noPlaces = !selected && !state.saved && !state.personal;
    const noPicks = !selected && state.personal;
    const title = noSaved ? "아직 찜한 맛집이 없어요" : noPicks ? "내 맛집을 골라 보세요" : noPlaces ? "모든 맛집을 숨겼어요" : "조건에 맞는 맛집이 없어요";
    const desc = noSaved ? "가고 싶은 곳의 하트를 누르면 여기에 모여요." : noPicks ? "직접 추가하거나 찜, 사진, 한 줄 평을 남긴 곳이 여기에 모여요." : noPlaces ? "수첩 관리에서 다시 표시할 수 있어요." : "메뉴나 지역을 바꾸거나 검색어를 줄여 보세요.";
    $("#empty").innerHTML = `${icon(noSaved ? "heart" : "search")}<h3>${title}</h3><p>${desc}</p>
      <button type="button" class="secondary" data-reset="${noPlaces ? "manage" : "all"}">${noPlaces ? "숨긴 맛집 관리" : "전체 맛집 보기"}</button>`;
  }
}


let focusOrigin;
let pendingRestore;
let draftPhoto;
function showDialog(html, mode) {
  const bar = $("#notice");
  document.body.append(bar);
  bar.hidden = true;
  modal.className = mode;
  modal.innerHTML = '<button type="button" aria-label="닫기" class="dialog-close" data-action="close">'+icon("close")+'</button>'+html;
  if (!modal.open) {
    focusOrigin = document.activeElement;
    modal.showModal();
  }
  modal.scrollTop = 0;
  (modal.querySelector("[data-autofocus]") || modal.querySelector(".dialog-close")).focus({preventScroll:true});
}
modal.addEventListener("close", () => {
  document.body.append($("#notice"));
  modal.replaceChildren();
  pendingRestore = null;
  draftPhoto = undefined;
  if (focusOrigin?.isConnected) focusOrigin.focus({preventScroll:true});
  else if (focusOrigin?.dataset.place) {
    const opener = document.querySelector('[data-place="'+focusOrigin.dataset.place+'"]');
    (opener || page).focus({preventScroll:true});
  }
});
modal.addEventListener("click", event => {
  if (event.target !== modal) return;
  const box = modal.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) modal.close();
});

function toggleLike(id) {
  if (!updateBook(next => {
    const index = next.favorites.indexOf(id);
    if (index < 0) next.favorites.unshift(id);
    else next.favorites.splice(index,1);
  })) return;
  const active = book.favorites.includes(id);
  if (modal.open) {
    modal.querySelector(".like").setAttribute("aria-pressed", active);
  } else {
    (document.querySelector('[data-like="'+id+'"]') || $("#saved")).focus({preventScroll:true});
  }
  notice(active ? "찜한 곳에 담았어요." : "찜을 해제했어요.");
}

function showPlace(id, random = false) {
  const place = getPlace(id);
  const e = escapeText;
  const own = isCustom(place);
  const note = book.notes[id];
  const address = addressOf(place);
  const search = encodeURIComponent(mapArea(place)+" "+(place.mapName || place.name));
  const naver = "https://map.naver.com/p/search/"+search;
  const source = place.source?.startsWith("https://") ? place.source : "https://www.diningcode.com/profile.php?rid="+place.source;
  const selected = featuredItem(place);
  const items = [selected,...place.items.filter(item => item !== selected)].map(item =>
    `<li><span>${dishName(item)}${orderNote(item)}</span><b>${money(item[2])}</b></li>`).join("");
  const location = `<div class="info-line">${icon("pin")}<span>${e(address || mapArea(place))}</span>${address ? '<button type="button" data-action="copy" class="copy" aria-label="주소 복사">'+icon("copy")+'</button>':""}</div>`;
  const canDrawAgain = random && results().length > 1;
  showDialog(`
    <div class="detail-wrap" data-id="${id}">
      <div class="photo">${picture(place)}
        <span class="photo-credit">${book.photos[id] ? "내 사진" : "AI 메뉴 예시"}</span>
        ${random ? '<span class="draw-label">'+icon("dice")+' 오늘의 한 끼</span>' : ""}
      </div>
      <div class="panel">
        <div class="detail-title">
          <div><span class="category">${locationLabel(place)} · ${categories(place).join(" · ")}</span>
            <h2 id="dialog-heading">${e(place.name)}</h2>
          </div>${likeButton(place)}
        </div>
        ${note ? '<p class="my-comment">'+icon("note")+'<span>'+e(note)+'</span></p>' : ""}
        ${place.tip ? '<p class="tip">'+e(place.tip)+'</p>' : ""}
        <ul class="prices">${items}</ul>
        ${location}
        ${place.hours ? '<div class="info-line">'+icon("clock")+'<span>'+e(place.hours)+'</span></div>' : ""}
        ${place.phone ? '<div class="info-line">'+icon("phone")+'<a href="tel:'+place.phone+'">'+place.phone+'</a></div>' : ""}
        ${!own ? `<p class="source">가격·시간은 방문 전에 다시 확인해 주세요. <a href="${e(source)}" target="_blank" rel="noopener noreferrer">출처 보기 ${icon("external")}</a></p>` : ""}
        <div class="actions">
          <button type="button" class="secondary" data-action="edit">${icon("edit")}${own ? "기록 수정" : "사진·한 줄 평"}</button>
          <a class="primary" href="${naver}" target="_blank" rel="noopener noreferrer">네이버 지도 ${icon("external")}</a>
        </div>
        <div class="minor-actions">
          ${canDrawAgain ? '<button type="button" class="text-btn" data-action="again">'+icon("dice")+' 다시 뽑기</button>' : ""}
          <button type="button" class="text-btn" data-action="hide">${icon("hide")}목록에서 숨기기</button>
        </div>
      </div>
    </div>`,"detail");
}

function draw() {
  const choices = results();
  if (!choices.length) {
    if (modal.open) modal.close();
    scrollToList();
    notice("지금 조건에 맞는 맛집이 없어요.");
    return;
  }
  const pool = choices.length === 1 ? choices : choices.filter(p => p.id !== previousDraw);
  previousDraw = pool[Math.floor(Math.random()*pool.length)].id;
  showPlace(previousDraw,true);
}

function options(values, value) {
  return values.map(s => `<option${s === value ? " selected":""}>${s}</option>`).join("");
}

function editor(id) {
  const place = id ? getPlace(id) : null;
  const custom = !place || isCustom(place);
  const title = !place ? "맛집 추가" : custom ? "내 맛집 수정" : "사진과 한 줄 평";
  const [kind,label,cost] = place?.items[0] ?? [MENU.includes(state.menu) ? state.menu : MENU[0], "", null];
  const e = escapeText;
  draftPhoto = book.photos[id] || "";
  showDialog(`<form class="panel editor" id="place-form" data-id="${id || ""}">
    <h2 id="dialog-heading">${title}</h2>
    <p class="help">${custom ? "가게 이름과 동네, 메뉴만 골라도 저장할 수 있어요." : e(place.name)}</p>
    ${custom ? `
      <label class="field">가게 이름
        <input data-autofocus type="text" required maxlength="42" name="name" placeholder="어떤 가게인가요?" value="${e(place?.name || "")}">
      </label>
      <div class="row">
        <label class="field">동네<select name="area">${options(DISTRICTS, place?.area || state.area)}</select></label>
        <label class="field">메뉴 분류<select name="kind">${options(MENU,kind)}</select></label>
      </div>
      <div class="row">
        <label class="field">메뉴 이름<input type="text" name="dish" maxlength="32" placeholder="선택 입력" value="${e(label)}"></label>
        <label class="field">가격(원)<input type="number" min="1" max="9999999" step="1" inputmode="numeric" name="price" placeholder="선택 입력" value="${cost ?? ""}"></label>
      </div>
      <label class="field">주소<input type="text" name="address" maxlength="100" placeholder="도로명이나 찾아가는 길" value="${e(place?.address || "")}"></label>
    ` : ""}
    <label class="field">내 한 줄 평<textarea ${custom ? "" : "data-autofocus"} name="note" rows="2" maxlength="140" placeholder="다음에 또 먹고 싶은 메뉴, 기억할 점">${e(book.notes[id] || "")}</textarea></label>
    <div class="photo-edit">
      <img id="sample" alt="선택한 사진 미리보기" ${draftPhoto ? 'src="'+draftPhoto+'"' : "hidden"}>
      <button type="button" class="secondary" data-action="choose">${icon("plus")} 사진 선택</button>
      <input id="upload" type="file" accept="image/jpeg,image/png,image/webp" hidden>
      <button class="text-btn" data-action="remove-photo" type="button" ${draftPhoto ? "":"hidden"}>사진 빼기</button>
    </div>
    <p class="help hint">사진과 기록은 이 브라우저에만 저장돼요. 수첩 관리에서 백업할 수 있어요.</p>
    <div class="actions">
      <button type="button" class="secondary" data-action="back">취소</button>
      <button type="submit" class="primary">저장하기</button>
    </div>
    ${place && custom ? '<button class="text-btn danger" type="button" data-action="delete">추가한 맛집 삭제</button>' : ""}
  </form>`, "edit-modal");
}

async function loadUserPhoto(input) {
  const file = input.files[0];
  if (!file) return;
  input.value = "";
  const form = input.form;
  const submit = form.querySelector("[type=submit]");
  submit.disabled = true;
  let bitmap;
  try {
    if (file.size > 20000000 || !["image/png", "image/jpeg", "image/webp"].includes(file.type)) throw new Error();
    bitmap = await createImageBitmap(file);
    if (!form.isConnected) return;
    const canvas = document.createElement("canvas");
    const factor = Math.min(1,960/Math.max(bitmap.width,bitmap.height));
    canvas.width = Math.max(1,Math.round(bitmap.width*factor));
    canvas.height = Math.max(1,Math.round(bitmap.height*factor));
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
    let encoded;
    for (const quality of [.86,.7,.56,.4]) {
      encoded = canvas.toDataURL("image/jpeg",quality);
      if (encoded.length < 290000) break;
    }
    if (!encoded.startsWith("data:image/jpeg;") || encoded.length >= 290000) throw new Error();
    draftPhoto = encoded;
    $("#sample").src = encoded;
    $("#sample").hidden = false;
    form.querySelector('[data-action="remove-photo"]').hidden = false;
  } catch {
    if (form.isConnected) notice("20MB 이하의 JPG, PNG, WebP 사진을 선택해 주세요.");
  } finally {
    bitmap?.close();
    submit.disabled = false;
  }
}

function saveEntry(form) {
  const data = new FormData(form);
  const value = key => (data.get(key) || "").trim();
  const added = !form.dataset.id;
  const id = form.dataset.id || makeId();
  const custom = form.elements.namedItem("name");
  if (custom && !value("name")) {
    custom.focus();
    notice("가게 이름을 입력해 주세요.");
    return;
  }
  if (added && book.added.length >= 1000) return notice("수첩에는 최대 1,000곳까지 추가할 수 있어요.");
  const duplicate = custom && allPlaces().find(p => p.id !== id && p.area === value("area") && normalize(p.name) === normalize(value("name")));
  if (duplicate) return notice("이 동네에 같은 이름이 있어요. 지점명을 붙이거나 기존 기록을 수정해 주세요.");
  if (!updateBook(next => {
    if (custom) {
      const kind = value("kind");
      const entry = {id,area:value("area"),name:value("name"),address:value("address"),photo:defaultPhotos[kind],
        items:[[kind,value("dish") || kind,Number(value("price")) || null]]};
      if (added) next.added.unshift(entry);
      else next.added[next.added.findIndex(p => p.id === id)] = entry;
    }
    if (value("note")) next.notes[id] = value("note");
    else delete next.notes[id];
    if (draftPhoto) next.photos[id] = draftPhoto;
    else delete next.photos[id];
  })) return;
  if (added || !results().some(p => p.id === id)) {
    const keepPersonal = state.personal && mine(getPlace(id));
    resetFilters();
    state.personal = !!keepPersonal;
    render();
  }
  if (added) {
    modal.close();
    scrollToList();
  } else showPlace(id);
  notice(transient ? "이 창에만 저장했어요. 수첩을 백업해 주세요." : "수첩에 저장했어요.");
}


function customize() {
  const { title, intro, personal } = book.profile;
  showDialog(`<form class="panel editor" id="profile-form">
    <h2 id="dialog-heading">내 수첩 꾸미기</h2>
    <label class="field">수첩 이름<input name="title" type="text" maxlength="8" value="${escapeText(title)}" placeholder="${defaults.title}"></label>
    <label class="field">첫 화면 소개<textarea name="intro" maxlength="50" rows="2" placeholder="${defaults.intro}">${escapeText(intro)}</textarea></label>
    <label class="field">처음 보여 줄 맛집<select name="first">
      <option value="all">전체 맛집</option>
      <option value="personal"${personal ? " selected" : ""}>내가 고른 곳만</option>
    </select></label>
    <p class="hint">‘내가 고른 곳’에는 직접 추가한 가게와 찜, 사진, 한 줄 평을 남긴 가게가 모여요. 언제든 전체 목록도 볼 수 있어요.</p>
    <div class="actions"><button type="button" class="secondary" data-action="close">취소</button><button type="submit" class="primary">저장하기</button></div>
    <button type="button" class="text-btn" data-action="defaults">${icon("reset")} 기본 문구로 되돌리기</button>
  </form>`, "profile-modal");
}

function home() {
  resetFilters();
  state.personal = book.profile.personal;
  render();
  window.scrollTo(0,0);
}

function saveProfile(form) {
  const data = new FormData(form);
  if (!updateBook(next => {
    next.profile = {
      title: data.get("title").trim() || defaults.title,
      intro: data.get("intro").trim() || defaults.intro,
      personal: data.get("first") === "personal"
    };
  })) return;
  modal.close();
  home();
  notice(transient ? "이 창에서만 변경돼요. 수첩을 백업해 주세요." : "수첩을 꾸몄어요.");
}

function manageBook() {
  const hidden = book.hidden.map(getPlace);
  showDialog(`<div class="panel settings-panel">
    <h2 id="dialog-heading">수첩 관리</h2>
    <p class="help">직접 추가한 곳 ${book.added.length} · 작성한 한 줄 평 ${Object.keys(book.notes).length} · 내 사진 ${Object.keys(book.photos).length}</p>
    <button type="button" class="text-btn" data-action="customize">${icon("edit")} 수첩 이름과 첫 화면 바꾸기</button>
    <h3>기록 옮기기</h3>
    <p class="hint">${transient ? "현재 창을 닫으면 기록이 사라져요. 지금 백업해 주세요." : "기록은 지금 쓰는 브라우저에 저장돼요. 기기나 브라우저를 바꾸기 전에 사진과 기록을 한 파일로 보관하세요."}</p>
    <div class="actions">
      <button class="secondary" type="button" data-action="import">${icon("upload")} 불러오기</button>
      <button class="primary" type="button" data-action="export">${icon("download")} 백업하기</button>
    </div>
    <input type="file" id="import" accept=".json,application/json" hidden>
    <h3>숨긴 맛집 ${hidden.length}</h3>
    ${hidden.length ? '<ul class="hidden-list">'+hidden.map(p => `<li><span>${escapeText(p.name)}</span><button type="button" class="text-btn" data-unhide="${p.id}">다시 보기</button></li>`).join("")+'</ul>' : '<p class="hint">상세 화면에서 가게를 숨기면 여기에 모여요.</p>'}
  </div>`, "settings-modal");
}

function exportBook() {
  const a = document.createElement("a");
  const blob = new Blob([JSON.stringify(book)],{type:"application/json"});
  a.download = "한끼수첩-"+new Date(Date.now()+9*3600000).toISOString().slice(0,10)+".json";
  a.href = URL.createObjectURL(blob);
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href),5000);
}

async function importBook(input) {
  const file = input.files[0];
  input.value = "";
  if (!file) return;
  try {
    if (file.size > 10000000) throw new Error();
    const candidate = validatedBook(JSON.parse(await file.text()));
    if (!input.isConnected) return;
    pendingRestore = candidate;
    showDialog(`<div class="panel">
      <h2 id="dialog-heading">백업으로 복원할까요?</h2>
      <p class="tip">추가한 맛집 ${candidate.added.length}곳 · 찜 ${candidate.favorites.length}곳 · 한 줄 평 ${Object.keys(candidate.notes).length}개 · 사진 ${Object.keys(candidate.photos).length}장</p>
      <p class="hint">현재 수첩을 이 파일의 기록으로 교체해요. 남겨 둘 기록은 먼저 백업하세요.</p>
      <div class="actions"><button type="button" class="secondary" data-action="manage">취소</button><button class="primary" type="button" data-action="restore">복원하기</button></div>
    </div>`,"settings-modal");
  } catch {
    if (input.isConnected) notice("한끼수첩에서 백업한 JSON 파일을 선택해 주세요.");
  }
}

async function copyAddress(id) {
  const p = getPlace(id);
  const address = addressOf(p);
  try {
    await navigator.clipboard.writeText(address);
    notice("주소를 복사했어요.");
  } catch {
    const range = document.createRange();
    range.selectNodeContents(modal.querySelector(".info-line span"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    notice("선택한 주소를 복사해 주세요.");
  }
}

modal.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const id = button.closest("[data-id]")?.dataset.id;
  if (button.dataset.like) return toggleLike(button.dataset.like);
  if (button.dataset.unhide) {
    if (updateBook(next => { next.hidden = next.hidden.filter(item => item !== button.dataset.unhide); })) manageBook();
    return;
  }
  switch (button.dataset.action) {
    case "close": modal.close(); break;
    case "again": draw(); break;
    case "edit": editor(id); break;
    case "back": id ? showPlace(id) : modal.close(); break;
    case "copy": copyAddress(id); break;
    case "choose": $("#upload").click(); break;
    case "remove-photo":
      draftPhoto = "";
      $("#sample").hidden = true;
      $("#sample").removeAttribute("src");
      button.hidden = true;
      break;
    case "hide":
      if (updateBook(next => next.hidden.push(id))) {
        modal.close();
        notice("숨겼어요. 수첩 관리에서 다시 볼 수 있어요.");
      }
      break;
    case "delete":
      showDialog(`<div class="panel" data-id="${id}">
        <h2 id="dialog-heading">이 맛집을 삭제할까요?</h2>
        <p class="tip">${escapeText(getPlace(id).name)}의 사진과 한 줄 평도 함께 삭제돼요.</p>
        <div class="actions"><button type="button" class="secondary" data-action="edit">취소</button><button type="button" class="primary" data-action="confirm-delete">삭제하기</button></div>
      </div>`, "settings-modal");
      break;
    case "confirm-delete":
      if (updateBook(next => {
        next.added = next.added.filter(p => p.id !== id);
        next.favorites = next.favorites.filter(item => item !== id);
        delete next.notes[id];
        delete next.photos[id];
      })) { modal.close(); notice("맛집을 삭제했어요."); }
      break;
    case "manage": manageBook(); break;
    case "customize": customize(); break;
    case "defaults":
      $("#profile-form [name=title]").value = defaults.title;
      $("#profile-form [name=intro]").value = defaults.intro;
      break;
    case "import": $("#import").click(); break;
    case "export": exportBook(); break;
    case "restore":
      if (pendingRestore && updateBook(next => Object.assign(next, pendingRestore))) {
        modal.close();
        home();
        notice("수첩을 복원했어요.");
      }
      break;
  }
});

modal.addEventListener("submit", event => {
  event.preventDefault();
  if (event.target.id === "place-form") saveEntry(event.target);
  if (event.target.id === "profile-form") saveProfile(event.target);
});
modal.addEventListener("change", event => {
  if (event.target.id === "upload") loadUserPhoto(event.target);
  if (event.target.id === "import") importBook(event.target);
});

function setup() {
  readListLink();
  document.querySelectorAll("[data-icon]").forEach(node => { node.outerHTML = icon(node.dataset.icon); });
  $("#categories").innerHTML = ["", ...filters].map(menu =>
    `<button type="button" class="chip" data-menu="${menu}">${menu === pickFilter ? icon("star") : menu ? foodIcon(menu) : icon("grid")}${menu || "전체"}</button>`).join("");
  $("#home").addEventListener("click", event => {
    event.preventDefault(); home();
  });
  $("#search").addEventListener("submit", event => {
    event.preventDefault();
    state.query = $("#query").value.trim();
    render();
    $("#query").blur();
    scrollToList();
  });
  $("#query").addEventListener("input", event => {
    state.query = event.target.value.trim();
    render();
  });
  $("#clear").addEventListener("click", () => {
    $("#query").value = state.query = "";
    render();
    $("#query").focus();
  });
  $("#saved").addEventListener("click", () => {
    const showSaved = !state.saved;
    resetFilters();
    state.saved = showSaved;
    render();
    scrollToList();
  });
  $("#cover-pick").addEventListener("click", () => {
    resetFilters();
    state.menu = "부대찌개";
    render();
    scrollToList();
  });
  $("#random").addEventListener("click", draw);
  $("#customize").addEventListener("click", customize);
  $("#manage").addEventListener("click", manageBook);
  $("#add").addEventListener("click", () => editor());
  $("#area").addEventListener("change", event => {
    state.area = event.target.value;
    render();
  });
  $("#open-now").addEventListener("click", () => { state.open = !state.open; render(); });
  page.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    const {menu,like,place,reset} = button.dataset;
    if (like) toggleLike(like);
    if (place) showPlace(place);
    if (menu !== undefined) {
      state.menu = menu;
      render();
    }
    if (reset) {
      if (reset === "manage") return manageBook();
      if (reset === "query") $("#query").value = state.query = "";
      else resetFilters(reset === "filters");
      render();
    }
  });
  render();
  // Do not replace focused cards on each tick if the hours filter has not changed.
  setInterval(() => {
    if (!state.open || modal.open || document.hidden) return;
    const displayed = [...$("#cards").querySelectorAll("[data-place]")].map(b => b.dataset.place);
    if (results().map(p => p.id).join() !== displayed.join()) render();
  }, 15000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !modal.open) {
      if (!transient) book = readBook();
      render();
    }
  });
}
setup();
