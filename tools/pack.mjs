// Run with "node tools/pack.mjs". Builds a single offline file with no server or runtime dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const base = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path,base),"utf8");
const encode = path => {
  path = path.split("?")[0];
  const type = {woff2:"font/woff2", webp:"image/webp", svg:"image/svg+xml"}[path.split(".").pop()];
  if (!type) throw Error("Unexpected asset "+path);
  return "data:"+type+";base64,"+readFileSync(new URL(path,base)).toString("base64");
};
const css = read("style.css").replace(/url\('([^']+)'\)/g, (_,file) => "url('"+encode(file)+"')");
const js = [];
const licenses = ["Pretendard","Gaegu","BlackHanSans"].map(name=>read("assets/fonts/OFL-"+name+".txt")).join("\n");
const icon = encode("assets/icon.svg");
const page = read("index.html")
  .replaceAll("assets/icon.svg",icon)
  .replace("./index.html","#")
  .replace(/<link rel="stylesheet" href="style\.css(?:\?[^"]*)?">/, () => "<style>\n"+css+"\n</style>")
  .replace(/^  <script src="([^"]+)" defer><\/script>/gm,(_,script)=>{ js.push(read(script.split("?")[0])); return ""; })
  .replace("</body>", () => js.map(src=>"<script>\n"+src+"\n</script>").join("\n")+
    "\n<!-- Font licenses\n"+licenses+"\n-->\n</body>");
if (!js.length || page.includes('<link rel="stylesheet"') || page.includes('src="assets/') || page.includes("url('assets/")) throw Error("Check external assets");
const target = new URL("dist/한끼수첩.html",base);
mkdirSync(new URL("dist/",base),{recursive:true});
writeFileSync(target,page);
console.log(fileURLToPath(target),Buffer.byteLength(page),"bytes");
