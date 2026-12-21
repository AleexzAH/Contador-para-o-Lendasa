// Lógica do app: estado, contagem de PV, itens e desenho da tela.
let S = {
  pv: 500,
  m: null,
  cf: false,
  p: [0, 1].map(() => ({ c: null, hp: 0, step: 10, it: [] })),
};
try {
  const x = JSON.parse(localStorage.getItem("lendas-pv") || "null");
  if (x && x.p && x.p.length == 2) S = Object.assign(x, { m: null, cf: false });
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem("lendas-pv", JSON.stringify(S));
  } catch (e) {}
};
let uid = Date.now();
function pick(i, c) {
  const p = S.p[i];
  p.c = c;
  p.hp = S.pv;
  p.it = [];
  S.m = null;
  draw();
}
function adj(i, d) {
  const p = S.p[i];
  p.hp = Math.max(0, p.hp + d * p.step);
  draw();
}
function iadj(i, k, d) {
  const it = S.p[i].it.find((x) => x.id == k);
  it.hp = Math.max(0, it.hp + d * S.p[i].step);
  draw();
}
function step(i, v) {
  S.p[i].step = v;
  draw();
}
function menu(i) {
  S.m = S.m === i ? null : i;
  draw();
}
function addIt(i, n, hp) {
  const p = S.p[i];
  const q = p.it.filter((x) => x.b == n).length;
  p.it.push({ id: ++uid, b: n, n: q ? `${n} ${q + 1}` : n, hp, max: hp });
  if (q == 1) {
    const f = p.it.find((x) => x.b == n && x.n == n);
    if (f) f.n = n + " 1";
  }
  draw();
}
function addCustom(i) {
  const n = document.getElementById("cn" + i).value.trim() || "Item",
    v = parseInt(document.getElementById("cv" + i).value) || 0;
  addIt(i, n, v);
}
function rem(i, k) {
  S.p[i].it = S.p[i].it.filter((x) => x.id != k);
  draw();
}
function swap(i) {
  S.p[i] = { c: null, hp: 0, step: S.p[i].step, it: [] };
  S.m = null;
  draw();
}
function restart() {
  if (!S.cf) {
    S.cf = true;
    draw();
    setTimeout(() => {
      S.cf = false;
      draw();
    }, 3000);
    return;
  }
  S.cf = false;
  S.m = null;
  S.p.forEach((p) => {
    if (p.c) {
      p.hp = S.pv;
      p.it = [];
    }
  });
  draw();
}
function setPv(v) {
  S.pv = +v;
  draw();
}
function half(i) {
  const p = S.p[i],
    top = i == 0 ? " top" : "";
  if (!p.c)
    return `<section class="h${top}" style="background:${COR.null}"><div class="hd"><b>Jogador ${i + 1}: escolha o personagem</b></div><div class="ch"><button style="background:${COR.Fleya}" onclick="pick(${i},'Fleya')">Fleya</button><button style="background:${COR.Ray}" onclick="pick(${i},'Ray')">Ray</button></div></section>`;
  const rows = p.it
    .map(
      (x) =>
        `<div class="r${x.hp <= 0 ? " d" : ""}"><span>${x.n} <small>/ ${x.max}</small></span><button onclick="iadj(${i},${x.id},-1)">−</button><b class="v">${x.hp}</b><button onclick="iadj(${i},${x.id},1)">+</button><button onclick="rem(${i},${x.id})">✕</button></div>`,
    )
    .join("");
  const mn =
    S.m === i
      ? `<div class="menu"><div class="hd"><b>Itens com PV</b><button onclick="menu(${i})">Fechar</button></div><div class="g">${CAT[p.c].map(([n, h]) => `<button onclick="addIt(${i},'${n}',${h})">${n}<br><small>${h} PV</small></button>`).join("")}</div>
 <b style="margin-top:6px">Item personalizado</b><input id="cn${i}" placeholder="Nome"><input id="cv${i}" type="number" inputmode="numeric" placeholder="PV"><button onclick="addCustom(${i})">Adicionar</button></div>`
      : "";
  return `<section class="h${top}" style="background:${COR[p.c]}"><div class="hd"><b>${p.c}</b><button onclick="menu(${i})">☰ Itens</button><button onclick="swap(${i})">Trocar</button></div>
 <div class="hp"><button class="rb" onclick="adj(${i},-1)">−</button><div class="n${p.hp <= 0 ? " z" : ""}">${p.hp}</div><button class="rb" onclick="adj(${i},1)">+</button></div>
 <div class="st">${STEPS.map((v) => `<button class="${p.step == v ? "on" : ""}" onclick="step(${i},${v})">${v}</button>`).join("")}</div>
 <div class="it">${rows}</div>${mn}</section>`;
}
function draw() {
  document.getElementById("app").innerHTML =
    half(0) +
    `<div class="mid"><button onclick="restart()">${S.cf ? "Toque de novo para reiniciar" : "Reiniciar"}</button><label>PV inicial <select onchange="setPv(this.value)">${[200, 400, 500, 800].map((v) => `<option ${v == S.pv ? "selected" : ""}>${v}</option>`).join("")}</select></label></div>` +
    half(1);
  save();
}
draw();
