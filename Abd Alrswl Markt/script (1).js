import { db } from "./firebase.js";

import {
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";
// اكتب هنا رقم واتساب الماركت بالصيغة الدولية، مثال: 2010XXXXXXXX
const STORE_WHATSAPP = "";
const DATA = {
 drinks:["فيوري|مشروب غازي","ستينج|مشروب غازي","كوكاكولا كانز|","كوكاكولا زجاج|","عصير جهينة جوافة|","عصير جهينة مانجا|","عصير فرجلو كوكتيل|"],
 dairy:["بيض|بالواحدة","جبنة رودس رومي|","جبنة رودس فيتا|","جبنة عبور لاند فيتا|","جبنة عبور لاند رومي|","لبن بخيره|","لبن صباحو|"],
 grocery:["أرز الوطنية|","مكرونة فرن الملكة|","مكرونة اسباجيتي الملكة|","مكرونة مرمرية الملكة|","لسان عصفور الملكة|","مكرونة هلالية الملكة|","شعرية الملكة|","مكرونة خواتم الملكة|","كيس بسبوسة|","كيس سكر|","باكو شاي صغير|٤٠ جم","باكو شاي|١٠٠ جم","باكو شاي|٢٥٠ جم","كيس ملح بونو|","كيس بيكنج بودر|","كيس فانيليا|","كيس خميرة|"],
 legumes:["فول|بالربع كيلو","عدس أصفر|بالربع كيلو","عدس أسود|بالربع كيلو","حمص|بالربع كيلو"]
};
const $ = id => document.getElementById(id);
const items = {}, qty = {};
for (const [g, list] of Object.entries(DATA)) for (const s of list) {
  const [n, d] = s.split("|"), id = n + (d ? " " + d : "");
  items[id] = {n, d, g};
  const el = document.createElement("div");
  el.className = "item";
  el.innerHTML = `<div><strong>${n}</strong><small>${d}</small></div><div class="ctl"></div>`;
  items[id].ctl = el.lastChild;
  document.querySelector(`[data-g=${g}]`).append(el);
}
try { Object.entries(JSON.parse(localStorage.getItem("cart")) || {}).forEach(([k, v]) => { if (items[k] && v > 0) qty[k] = v; }); } catch {}
const label = id => items[id].g === "legumes" ? `${(qty[id] / 4).toLocaleString("ar-EG")} كيلو` : qty[id].toLocaleString("ar-EG");
const title = id => items[id].g === "legumes" ? items[id].n : id;
function change(id, d) {
  qty[id] = (qty[id] || 0) + d;
  if (qty[id] <= 0) delete qty[id];
  try { localStorage.setItem("cart", JSON.stringify(qty)); } catch {}
  $("result").hidden = true;
  draw(id);
}
function button(text, id, d, aria) {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = text; b.onclick = () => change(id, d);
  if (aria) b.setAttribute("aria-label", aria + " " + id);
  return b;
}
function draw(only) {
  for (const id of only ? [only] : Object.keys(items)) {
    const c = items[id].ctl;
    c.textContent = "";
    if (!qty[id]) { const b = button("أضف للسلة", id, 1); b.className = "add"; b.style.width = "100%"; c.append(b); continue; }
    const row = document.createElement("div"), s = document.createElement("span");
    row.className = "qty"; s.textContent = label(id);
    row.append(button("+", id, 1, "زود"), s, button("−", id, -1, "قلل"));
    c.append(row);
  }
  const ids = Object.keys(qty);
  $("cart").innerHTML = ids.length ? ids.map(id => `<li><span>${title(id)}</span><b>${label(id)}</b></li>`).join("") : "<li>لسه ما اخترتش حاجة</li>";
  $("bar").textContent = ids.length ? `السلة: ${ids.length.toLocaleString("ar-EG")} صنف ← اطلب` : "السلة فاضية";
}
$("form").onsubmit = e => {
  e.preventDefault();
  const ids = Object.keys(qty);
  $("msg").textContent = ids.length ? "" : "اختار صنف واحد على الأقل.";
  if (!ids.length) return;
  const text = ["طلب دليفري - ماركت عبد الرسول", ...ids.map(id => `• ${title(id)}: ${label(id)}`), "", "الاسم: " + $("name").value, "الموبايل: " + $("phone").value, "العنوان: " + $("addr").value, $("note").value && "ملاحظات: " + $("note").value].filter(x => x !== "").join("\n");
  $("out").value = text;
  $("result").hidden = false;
  if (STORE_WHATSAPP) { $("wa").href = `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(text)}`; $("wa").hidden = false; $("hint").textContent = ""; }
};
$("copy").onclick = () => {
  const fail = () => { $("out").select(); $("msg").textContent = "حدد النص وانسخه بإيدك."; };
  try { navigator.clipboard.writeText($("out").value).then(() => $("msg").textContent = "الطلب اتنسخ.", fail); } catch { fail(); }
};
draw();
async function loadProducts() {
  try {
    const querySnapshot = await getDocs(collection(db, "products"));

    querySnapshot.forEach((doc) => {
      console.log(doc.id, doc.data());
    });

  } catch (error) {
    console.error("خطأ في تحميل المنتجات:", error);
  }
}

loadProducts();
