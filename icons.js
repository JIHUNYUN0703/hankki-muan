// The category drawings share the same porcelain bowl, with a different rim, food and toppings.
const lines = {
  star: '<path d="M12 2l3.1 6.35 7 .98-5.08 4.95 1.22 7L12 18l-6.24 3.28 1.22-7L1.9 9.33l7-.98Z" fill="#ffce46" stroke="#7f420c" stroke-width="1.6"/>',
  camera: '<path d="M4 6h3l2-3h6l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  pin: '<path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  search: '<circle cx="10.4" cy="10.4" r="7.5"/><path d="m16 16 5.5 5.5"/>',
  heart: '<path d="M20.7 5.7c-2.4-2.6-6.5-2.3-8.7.5-2.2-2.8-6.3-3.1-8.7-.5C.5 8.7 2 12.6 4 14.7L12 22l8-7.3c2-2.1 3.5-6 .7-9Z" transform="translate(0 -1)"/>',
  dice: '<g transform="rotate(-14 12 12)"><rect x="3.3" y="3.3" width="17.4" height="17.4" rx="4.2"/><path stroke-width="3.2" d="M8 8h.05M16 16h.05M12 12h.05M8 16h.05M16 8h.05"/></g>',
  grid: '<g fill="currentColor" stroke="none"><rect x="2" y="2" width="8.7" height="8.7" rx="2.1"/><rect x="13.3" y="2" width="8.7" height="8.7" rx="2.1"/><rect x="2" y="13.3" width="8.7" height="8.7" rx="2.1"/><rect x="13.3" y="13.3" width="8.7" height="8.7" rx="2.1"/></g>',
  down: '<path d="m5 9 7 7 7-7"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  reset: '<path d="M4 10a8 8 0 1 1 .4 5M4 4v6h6"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  clock: '<circle cx="12" cy="12" r="9.3"/><path d="M12 6v6l4 2"/>',
  external: '<path d="M9 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4M14 3h7v7m0-7L10 14"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>',
  phone: '<path d="M6 3H4a2 2 0 0 0-2 2c0 8 9 17 17 17a2 2 0 0 0 2-2v-3a2 2 0 0 0-1.4-2l-3.5-1.1a2 2 0 0 0-2 .5L13 15.5a13.5 13.5 0 0 1-5-5l1.4-1.4A2 2 0 0 0 10 7L8.7 4.4A2 2 0 0 0 6.8 3Z"/>',
  settings: '<path d="M3 5h6m4 0h8M3 12h11m4 0h3M3 19h3m4 0h11"/><circle cx="11" cy="5" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="19" r="2"/>',
  edit: '<path d="m16 4 4 4M4 21l5-1L21 8a2 2 0 0 0 0-3l-2-2a2 2 0 0 0-3 0L4 15Z"/>',
  note: '<path d="M7 4h11a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 8h4m-4 5h4m-4 4h4m4-9h5m-5 4h5"/>',
  download: '<path d="M12 2v13m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  upload: '<path d="M12 15V2m-5 5 5-5 5 5M4 16v4h16v-4"/>',
  hide: '<path d="M3 3l18 18m-11-16 2-.2c6 0 10 7 10 7l-3 4M6 7c-3 2-4 5-4 5s4 7 10 7l4-1m-6-8a3 3 0 0 0 4 4"/>'
};
function icon(key) {
  return '<svg class="icon i-'+key+'" aria-hidden="true" viewBox="0 0 24 24">'+lines[key]+'</svg>';
}

function foodIcon(menu) {
  const egg = '<g transform="translate(24 13) rotate(25)"><ellipse rx="5" ry="6" fill="#fffbee"/><circle cy="1" r="2.8" fill="#ffac20" stroke="none"/></g>';
  const bowl = (body, rim) => '<path fill="'+body+'" d="M3 17h30c-1 8-4.5 10.4-9.7 12v1.6H12.7V29C7.5 27.4 4 25 3 17Z"/><path fill="'+rim+'" d="M3 17h30l-.7 3H3.7Z"/>';
  const noodles = '<path d="M4 17c1-8 8-6 11-8s11 .4 13 4l4 4Z" fill="#ffcc59"/><path d="M7 16c6-9 6 2 13-6m-9 7q7-1 11-6m-4 6 7-5" fill="none" stroke-width="1.3"/>';
  const greens = '<path d="M16 13c-2-4-8-1-8-6 5-2 7 0 8 3 0-5 4-6 8-5 0 5-4 6-8 8Z" fill="#7bb63d"/>';
  const pictures = {
    "부대찌개": '<path d="M5 15h26v10q0 5-5 5H10q-5 0-5-5ZM5 18H2v4h3m26-4h3v4h-3" fill="#e34c2c"/><ellipse cx="18" cy="15" rx="13" ry="6" fill="#ff8848"/><path d="M7 14l6-6 5 4-6 6Z" fill="#ffb297"/><rect x="20" y="10" width="7" height="6" rx="1.5" fill="#fff3c8" transform="rotate(18 24 12)"/><path d="m17 16 3-2m-1 4 3-1" stroke="#498134" stroke-width="2.6"/><path d="M9 23v2q0 1 2 1" fill="none" stroke="#ffccac"/>',
    "한식": '<path fill="#fffdf1" d="M4 18q-1-6 4-7 0-5 6-5 3-5 8-1 6-1 6 5 5 1 4 8Z"/><path d="m10 13 2-1m3-3 2 1m1 4 2-1m3-4 1 1" stroke="#cbaa75"/>'+bowl('#a9d4c3','#ecfff2')+'<path d="M10 23q3 3 6 3" stroke="#e6fff7"/>',
    "육회비빔밥": '<path d="M4 17q0-6 7-7 4-7 11-3 8 0 10 10Z" fill="#fff3d1"/>'+greens+'<path d="m24 14 4-5m0 6 3-4" stroke="#f28c2c" stroke-width="2.7"/><path d="M9 17q-1-5 5-6 3-5 7-1 6 1 6 7Z" fill="#cf3c37"/><path d="m13 16 5-4m0 4 4-3" stroke="#ff9d88" stroke-width="1.8"/>'+bowl('#bdced2','#f5f8ed')+'<path d="m9 23 4 3" stroke="#fff"/>',
    "생고기": '<ellipse cx="18" cy="21" rx="16" ry="8" fill="#fbf5e8"/><path d="M6 18q3-7 9-8l7 4-7 8Z" fill="#ee7263"/><path d="M11 19q4-7 9-9l8 4-8 10Z" fill="#cf3e39"/><path d="M17 21q3-6 9-8l5 5-7 7Z" fill="#ec534a"/><path d="m9 17 5-4m1 5 5-4m2 6 4-3" stroke="#ffb6a3"/><path d="m8 24 5 2" stroke="#cfb396"/>',
    "육개장": '<path d="M10 8Q6 6 10 2m7 5q-3-3 0-5m7 6Q21 5 24 3" stroke="#bd4d27" fill="none"/><ellipse cx="18" cy="16" rx="15" ry="6" fill="#e65024"/><path d="m9 14 5-3m-1 5 7-5m-1 5 5-4" stroke="#ffb66b" stroke-width="2.6"/><path d="m8 16 3-1m12-1 5 2" stroke="#50882c" stroke-width="2.7"/>'+bowl('#57433a','#a03719'),
    "갈비탕": '<path d="M9 8q-3-2 0-5m7 4q-3-2 0-5" stroke="#b84e25"/><path d="M4 16q0 14 9 14h10q9 0 9-14Z" fill="#51433e"/><ellipse cx="18" cy="16" rx="15" ry="6" fill="#fbd486"/><path d="M25 13l3-5q5 1 4-3-1-2-3-1-2-4-4-1-1 2 0 3l-4 5Z" fill="#fff9e6"/><path d="M14 16q2-8 7-8l6 5q-1 7-12 6Z" fill="#b76e48"/><path d="m21 11-3 5" stroke="#e7a97e"/><path d="m8 16 3-2m0 5 2-2m11 1 3-1" stroke="#57852d" stroke-width="2.5"/><path d="M9 23l2 3" stroke="#afa099"/>',
    "김밥": '<path d="M6 12 16 5c9-5 22 10 15 18l-9 7Z" fill="#385248"/><path d="m13 8 3-2m6 2 3 2m4 5 1 3" stroke="#fff2c7"/><circle cx="14" cy="21" r="11.5" fill="#30483f"/><circle cx="14" cy="21" r="9.1" fill="#fffdf1" stroke="none"/><g stroke-width="1.1"><path d="m8 20 4-5 4 3-4 5Z" fill="#ffca2c"/><path d="m12 23 4-5 4 3-4 5Z" fill="#ed7640"/><path d="m8 20 8 6q-7 3-8-6Z" fill="#67a94c"/></g>',
    "닭꼬치": '<path d="M5 32 31 4" stroke-width="3.6"/><path d="M5 32 31 4" stroke="#f7c364" stroke-width="1.5"/><g transform="rotate(43 18 18)"><rect x="10" y="3" width="16" height="9" rx="4" fill="#eb7633"/><rect x="11" y="12" width="15" height="8" rx="3" fill="#d45523"/><rect x="10" y="20" width="16" height="9" rx="4" fill="#f28631"/><path d="M14 6h4m2 9h2m-8 8h3" stroke="#ffe7a8" stroke-width="2"/><path d="M21 9h2m-9 8h2m4 9h2" stroke="#ab3415"/></g>',
    "돈까스": '<ellipse cx="18" cy="20" rx="16" ry="10.5" fill="#e4f1f0"/><path d="M19 16q-6-6 0-7 0-6 6-3 6-1 5 6l1 5Z" fill="#9ece5c"/><circle cx="27" cy="13" r="3" fill="#eb5630"/><path fill="#ed9938" d="M6 20c-1-4 2-10 9-9l11 6q5 4 0 8-4 4-18-1Z"/><path d="m15 12-5 12m10-10-5 12m10-9-5 10"/><path d="m10 17 11 5" stroke="#9a4424" stroke-width="2.8"/>',
    "중식": '<path d="M6 22h24v6q-3 4-12 4T6 28Z" fill="#f2a841"/><ellipse cx="18" cy="22" rx="12" ry="4.6" fill="#fdd787"/><path d="M6 25q12 6 24 0M12 29v-2m6 3v-2m6 1v-2" stroke="#b96b21"/><path d="M8 20q0-5 7-9l-1-3 4 1 4-1-1 3q7 4 7 9c0 6-20 6-20 0Z" fill="#fff0c6"/><path d="M15 11h6m-5 2q-5 4-3 7m7-7q5 4 3 7M18 14v7" stroke="#b66c32" stroke-width="1.35"/><path d="M4 13q-2-3 1-6m23 3q-3-3 0-6" stroke="#cc481b"/>',
    "간짜장": noodles+'<path fill="#593221" d="M5 16c0-5 4-9 8-8 5-4 11-1 12 2 4 0 6 3 5 7H5Z"/><path d="M9 13h2m9-1 2-1m0 4h3m-11-2 2 1" stroke="#ae7046" stroke-width="2"/><path d="m13 8 4-5m0 5 5-4" stroke="#649c38" stroke-width="2.7"/>'+bowl('#fcf6ed','#6394a2'),
    "라멘": '<path d="M9 4l22-2M10 7l21-1" stroke-width="1.9"/><path fill="#ffce65" d="M10 4h6l-1 6 3 6H7l4-5Z"/>'+noodles+egg+bowl('#f0502b','#ffebcd')+'<path d="M9 23q9 7 18 0" stroke="#fff1ce" fill="none" stroke-width="1.8"/>',
    "쫄면": noodles+'<path d="M6 17q1-6 6-5 3-7 9-3 5 1 8 8Z" fill="#ed5527"/>'+greens+egg+bowl('#f9f7e8','#eb8c38')+'<path d="M12 24h12" stroke="#e45825" stroke-width="2.2"/>',
    "칼국수": '<path d="M10 4l21-2M10 7l21-2" stroke-width="1.8"/><ellipse cx="18" cy="16" rx="15" ry="6" fill="#ed6f35"/><path fill="#fff3ce" d="M10 4h7q-2 4 0 8l5 5H8l3-7Z"/><path d="m14 6-1 4 2 6" stroke="#ecad53"/>'+greens+bowl('#fbf8f3','#df7639'),
    "콩국수": '<ellipse cx="18" cy="16" rx="15" ry="6" fill="#fff6cf"/><path d="M7 16C10 9 20 8 26 16m-15 0q5-6 12 0" fill="none" stroke="#d5a758"/><path d="m12 10 9-6m-5 8 9-6m-4 7 6-4" stroke="#68a033" stroke-width="2.6"/>'+bowl('#dfe9ed','#f5d696')+'<path d="m8 23 4 3" stroke="#fff"/>',
    "냉면": '<ellipse cx="18" cy="16" rx="14" ry="5" fill="#e9f5fc"/><path d="M7 17c6-11 17-10 22 0Z" fill="#bc9d77"/><path d="m9 12 10-4m-8 7 12-5" stroke="#639c38" stroke-width="2.4"/>'+egg+bowl('#a8c7d4','#eefaff')+'<path d="M8 23q2 3 6 3" stroke="white" fill="none"/>'
  };
  return '<svg class="food-icon" aria-hidden="true" viewBox="0 0 36 36" fill="none" stroke="#472c1b" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">'+pictures[menu]+'</svg>';
}
