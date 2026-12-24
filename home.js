// Homepage look: full-screen picture panels, scroll progress line and the
// "View my resume" pop-up.
//
// The panels are built from the homepage cards that carry data-art, so each
// title, date and link is written once (in index.html). One panel per drawing:
// the first card with a given data-art wins. Sign-in itself stays in app.js;
// this file only opens and closes the pop-up around it.
//
// Drawings are inline SVG in an "engineering blueprint" style: shapes go in
// <g class="sk"> (hand-drawn wobble via the #rough filter), text stays crisp.
// Colours come from CSS tokens, so light and dark mode both work.

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = (n) => String(n).padStart(2, "0");
const f1 = (n) => n.toFixed(1);

// ---------- drawing helpers ----------
// Title block in the top-right corner, like an engineering drawing.
const titleBlock = (code) =>
  `<g class="sk"><rect x="588" y="14" width="198" height="48" rx="3" class="ink"/><line x1="588" y1="38" x2="786" y2="38" class="faint"/></g>` +
  `<text x="598" y="31">DWG ${code}</text><text x="598" y="55" class="m">S. MARSHALL · REV 2026</text>`;

const hex = (cx, cy, r, cls) => {
  const pts = [0, 1, 2, 3, 4, 5].map((k) => {
    const a = (Math.PI / 180) * (60 * k - 30);
    return `${f1(cx + r * Math.cos(a))},${f1(cy + r * Math.sin(a))}`;
  });
  return `<polygon points="${pts.join(" ")}" class="${cls}"/>`;
};

const spokes = (cx, cy, r0, r1, n, cls) =>
  Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return `<line x1="${f1(cx + r0 * Math.cos(a))}" y1="${f1(cy + r0 * Math.sin(a))}" x2="${f1(cx + r1 * Math.cos(a))}" y2="${f1(cy + r1 * Math.sin(a))}" class="${cls}"/>`;
  }).join("");

// ---------- the drawings (viewBox 0 0 800 480) ----------
const ART = {
  // kubeguide-coder: a small model chip wired to four tools; it writes a manifest, validates, fixes, ships.
  kubeguide() {
    const pins = [190, 210, 230, 250, 270].map((y) => `<path d="M306 ${y}h14M480 ${y}h14"/>`).join("") +
      [350, 375, 400, 425, 450].map((x) => `<path d="M${x} 156v14M${x} 290v14"/>`).join("");
    return `<g class="sk">
      <rect x="36" y="40" width="200" height="50" rx="16" class="ink"/>
      <path d="M80 90l-6 20 22-20" class="ink"/>
      <rect x="60" y="130" width="180" height="46" rx="6" class="ink bgfill"/>
      <rect x="60" y="330" width="180" height="46" rx="6" class="ink bgfill"/>
      <rect x="560" y="150" width="190" height="46" rx="6" class="acc bgfill"/>
      <rect x="560" y="330" width="190" height="46" rx="6" class="ink bgfill"/>
      <path d="M240 153C280 153 290 200 320 205M240 353C280 353 290 270 320 265M494 270C530 280 530 350 560 353" class="faint dash"/>
      <path d="M494 196C520 170 535 168 556 170" class="acc thick"/><path d="M548 162l9 8-11 5" class="acc"/>
      <path d="M560 186C530 222 515 228 496 232" class="acc2 dash"/>
      <g class="ink">${pins}</g>
      <rect x="320" y="170" width="160" height="120" rx="10" class="ink bgfill"/>
      <path d="M368 360h52l16 16v80h-68z M420 360v16h16" class="ink bgfill"/>
      <path d="M380 392h40M380 406h32M380 420h40" class="faint"/>
      <path d="M384 438l10 10 20-22" class="acc thick"/>
      <path d="M400 290v70" class="faint dash"/>
    </g>
    <text x="136" y="70" text-anchor="middle">a Deployment, please?</text>
    <text x="150" y="158" text-anchor="middle">search_docs</text>
    <text x="150" y="358" text-anchor="middle">explain_field</text>
    <text x="655" y="178" text-anchor="middle" class="ta">validate_yaml</text>
    <text x="655" y="358" text-anchor="middle">lint_yaml</text>
    <text x="526" y="150" text-anchor="middle" class="m ta">check</text>
    <text x="528" y="250" text-anchor="middle" class="m ta2">✗ fix</text>
    <text x="400" y="232" text-anchor="middle" class="ta big">1.5B</text>
    <text x="400" y="256" text-anchor="middle" class="m">qwen2.5-coder</text>
    <text x="560" y="440" class="m">validated → answer</text>
    ${titleBlock("KUBEGUIDE-1.5B")}`;
  },

  // Council of Models: six models round a table, a chairman, blind ranking, one answer.
  council() {
    const models = [[160, 200], [140, 340], [290, 416], [510, 416], [660, 340], [640, 200]];
    const rays = models.map(([x, y]) => `<line x1="${x}" y1="${y}" x2="400" y2="270" class="faint dash"/>`).join("");
    const seats = models.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="26" class="ink bgfill"/>`).join("");
    const names = models.map(([x, y], i) => `<text x="${x}" y="${y + 4}" text-anchor="middle">M${i + 1}</text>`).join("");
    const ranks = [[180, 150, "#2"], [530, 368, "#1"], [680, 292, "#3"]];
    return `<g class="sk">
      <ellipse cx="400" cy="282" rx="200" ry="82" class="faint"/>
      <ellipse cx="400" cy="270" rx="200" ry="82" class="ink bgfill"/>
      ${rays}
      <rect x="372" y="234" width="56" height="70" rx="4" class="acc bgfill"/>
      <path d="M382 252h36M382 264h36M382 276h28M382 288h32" class="faint"/>
      <line x1="400" y1="130" x2="400" y2="234" class="acc thick"/>
      <circle cx="400" cy="96" r="34" class="acc bgfill"/>
      <polyline points="380,70 386,50 400,62 414,50 420,70" class="acc2"/>
      ${seats}
      <rect x="36" y="40" width="168" height="50" rx="16" class="ink"/>
      <path d="M78 90l-6 20 22-20" class="ink"/>
      ${ranks.map(([x, y]) => `<rect x="${x}" y="${y}" width="36" height="22" rx="4" class="acc2"/>`).join("")}
    </g>
    <text x="400" y="101" text-anchor="middle" class="ta">chair</text>
    ${names}
    <text x="120" y="70" text-anchor="middle">one question?</text>
    ${ranks.map(([x, y, t]) => `<text x="${x + 18}" y="${y + 15}" text-anchor="middle" class="ta2">${t}</text>`).join("")}
    ${titleBlock("COUNCIL-01")}`;
  },

  // Cut the Knot: a tangled rope (excuses, approval) cut by scissors, five nights, "now".
  knot() {
    const left = "M90 330C150 150 300 120 300 250C300 360 180 360 230 270C280 180 430 150 450 250C465 330 380 380 400 300C410 260 470 250 500 290";
    const right = "M540 275C580 230 640 220 680 260C720 300 700 360 740 380";
    const moons = [0, 1, 2, 3, 4].map((i) => `<circle cx="${60 + i * 36}" cy="58" r="12" class="ink" style="fill:var(--accent-2);fill-opacity:${(i + 1) / 5}"/>`).join("");
    return `<g class="sk">
      ${moons}
      <path d="${left}" class="rope"/><path d="${left}" class="rope-in"/>
      <path d="${right}" class="rope"/><path d="${right}" class="rope-in"/>
      <path d="M500 290l10-8M500 290l12 2M500 290l6 10M540 275l-10-6M540 275l-12 4M540 275l-4 12" class="ink"/>
      <circle cx="486" cy="138" r="16" class="acc2 thick"/><circle cx="556" cy="138" r="16" class="acc2 thick"/>
      <line x1="494" y1="152" x2="530" y2="268" class="acc2 thick"/><line x1="548" y1="152" x2="510" y2="268" class="acc2 thick"/>
      <circle cx="520" cy="237" r="4" class="fa2"/>
      <path d="M300 444H720" class="faint dash"/>
    </g>
    <text x="42" y="94" class="m">5 nights</text>
    <text x="150" y="400" class="m">excuses</text>
    <text x="390" y="160" class="m">approval</text>
    <text x="720" y="430" text-anchor="end" class="ta">now →</text>
    ${titleBlock("KNOT-05")}`;
  },

  // Kubernetes v1.37: exploded cluster drawing, control plane over three nodes.
  k8s() {
    const nodes = [60, 300, 540];
    const boxes = nodes.map((x) => `<rect x="${x}" y="290" width="200" height="140" rx="10" class="ink bgfill"/>`).join("");
    const pods = nodes.map((x, i) => [0, 1, 2].map((k) => hex(x + 50 + k * 50, 372, 20, i === 1 && k === 2 ? "acc2 dash" : "acc")).join("")).join("");
    const labels = nodes.map((x, i) => `<text x="${x + 14}" y="314">node-${i + 1}</text>`).join("");
    return `<g class="sk">
      <circle cx="96" cy="84" r="38" class="acc"/><circle cx="96" cy="84" r="11" class="acc"/>${spokes(96, 84, 11, 48, 7, "acc")}
      <line x1="400" y1="150" x2="160" y2="290" class="faint dash"/><line x1="400" y1="150" x2="400" y2="290" class="faint dash"/><line x1="400" y1="150" x2="640" y2="290" class="faint dash"/>
      <rect x="290" y="30" width="220" height="120" rx="10" class="ink bgfill"/>
      <rect x="304" y="62" width="58" height="30" rx="4" class="ink"/><rect x="371" y="62" width="58" height="30" rx="4" class="ink"/><rect x="438" y="62" width="58" height="30" rx="4" class="ink"/>
      <line x1="510" y1="88" x2="534" y2="88" class="faint dash"/>
      <ellipse cx="560" cy="62" rx="24" ry="8" class="ink"/><path d="M536 62v48M584 62v48M536 110a24 8 0 0 0 48 0" class="ink"/>
      ${boxes}${pods}
      <path d="M60 462H740M60 454v16M740 454v16" class="faint"/>
    </g>
    <text x="304" y="52">control plane</text>
    <text x="333" y="82" text-anchor="middle" class="m">api</text>
    <text x="400" y="82" text-anchor="middle" class="m">sched</text>
    <text x="467" y="82" text-anchor="middle" class="m">ctrl</text>
    <text x="304" y="136" class="ta2">v1.37</text>
    <text x="560" y="92" text-anchor="middle" class="m">etcd</text>
    ${labels}
    <text x="400" y="418" text-anchor="middle" class="m ta2">ingress → gateway</text>
    <text x="400" y="450" text-anchor="middle" class="m">3 nodes · 9 pods</text>
    ${titleBlock("K8S-1.37")}`;
  },

  // OpenTofu 1.13: a plan sheet with add / change / guarded destroy, a stamp and a pencil.
  tofu() {
    return `<g class="sk">
      <path d="M170 40H520L560 80V440H170Z" class="ink bgfill"/><path d="M520 40V80H560" class="ink"/>
      <line x1="190" y1="98" x2="540" y2="98" class="faint"/>
      <line x1="196" y1="246" x2="372" y2="246" class="acc2"/>
      <rect x="384" y="238" width="18" height="14" rx="3" class="acc2"/><path d="M388 238v-5a5 5 0 0 1 10 0v5" class="acc2"/>
      <line x1="190" y1="330" x2="540" y2="330" class="faint"/>
      <g transform="rotate(-12 652 336)"><rect x="582" y="306" width="140" height="60" rx="6" class="acc2 thick"/><rect x="590" y="314" width="124" height="44" rx="4" class="acc2"/></g>
      <g transform="rotate(32 690 170)"><rect x="620" y="160" width="150" height="20" rx="3" class="ink bgfill"/><path d="M620 160L594 170L620 180" class="ink"/><line x1="745" y1="160" x2="745" y2="180" class="ink"/></g>
    </g>
    <text x="196" y="80" class="ta">$ tofu plan</text>
    <text x="196" y="138" class="ta">+ aws_eks_cluster.main</text>
    <text x="196" y="176" class="ta2">~ aws_iam_role.node</text>
    <text x="212" y="196" class="m">update in-place</text>
    <text x="196" y="250">- aws_s3_bucket.legacy</text>
    <text x="196" y="290" class="m">lifecycle { prevent_destroy = true }</text>
    <text x="196" y="366">Plan: 1 to add, 1 to change,</text>
    <text x="196" y="388">0 to destroy.</text>
    <g transform="rotate(-12 652 336)"><text x="652" y="343" text-anchor="middle" class="ta2 big">PLAN OK</text></g>
    ${titleBlock("TOFU-1.13")}`;
  },

  // Terraform your Claude agents: main.tf → plan → apply → a workspace of agents, state under lock.
  terraform() {
    const code = [150, 172, 194, 216, 238, 260, 282].map((y, i) =>
      `<line x1="${i % 3 ? 116 : 104}" y1="${y}" x2="${[200, 176, 212, 168, 196, 184, 150][i]}" y2="${y}" class="${i === 3 ? "acc" : "faint"}"/>`).join("");
    const bots = [[540, 180], [660, 180]].map(([x, y]) =>
      `<line x1="${x}" y1="${y - 14}" x2="${x}" y2="${y - 2}" class="ink"/><circle cx="${x}" cy="${y - 18}" r="5" class="fa2"/>` +
      `<rect x="${x - 26}" y="${y}" width="52" height="36" rx="9" class="ink bgfill"/>` +
      `<circle cx="${x - 10}" cy="${y + 17}" r="3.5" class="fa"/><circle cx="${x + 10}" cy="${y + 17}" r="3.5" class="fa"/>` +
      `<rect x="${x - 18}" y="${y + 40}" width="36" height="26" rx="6" class="ink"/>`).join("");
    return `<g class="sk">
      <path d="M84 110H196L230 144V330H84Z" class="ink bgfill"/><path d="M196 110V144H230" class="ink"/>
      ${code}
      <path d="M250 220H452" class="acc thick"/><path d="M440 208l14 12-14 12" class="acc thick"/>
      <circle cx="300" cy="220" r="15" class="ink bgfill"/><circle cx="351" cy="220" r="15" class="ink bgfill"/><circle cx="402" cy="220" r="15" class="acc bgfill"/>
      <path d="M394 221l6 6 10-12" class="acc"/>
      <rect x="470" y="112" width="262" height="250" rx="14" class="ink dash"/>
      ${bots}
      <rect x="566" y="284" width="68" height="44" rx="6" class="acc2 bgfill"/><circle cx="600" cy="306" r="11" class="acc2"/><path d="M600 306l7-6" class="acc2"/>
      <path d="M380 404v-14a20 20 0 0 1 40 0v14" class="ink"/><rect x="368" y="404" width="64" height="48" rx="6" class="ink bgfill"/>
      <circle cx="400" cy="424" r="5" class="fa"/><line x1="400" y1="429" x2="400" y2="440" class="ink"/>
      <path d="M402 266V384" class="faint dash"/>
    </g>
    <text x="96" y="100" class="ta">main.tf</text>
    <text x="300" y="256" text-anchor="middle" class="m">plan</text>
    <text x="351" y="256" text-anchor="middle" class="m">review</text>
    <text x="402" y="256" text-anchor="middle" class="m">apply</text>
    <text x="486" y="138" class="m">workspace</text>
    <text x="540" y="266" text-anchor="middle" class="m">agent v2</text>
    <text x="660" y="266" text-anchor="middle" class="m">agent v7</text>
    <text x="600" y="346" text-anchor="middle" class="m">vault</text>
    <text x="446" y="440" class="m">remote state · locked</text>
    <text x="250" y="200" class="ta">anthropics/anthropic</text>
    ${titleBlock("TF-CLAUDE")}`;
  },

  // The Last Pager: a 2030 night-shift pager, three agents behind a guardrail.
  pager() {
    const bots = [150, 400, 650].map((x) =>
      `<line x1="${x}" y1="324" x2="${x}" y2="336" class="ink"/><circle cx="${x}" cy="320" r="5" class="fa2"/>` +
      `<rect x="${x - 24}" y="336" width="48" height="34" rx="9" class="ink bgfill"/>` +
      `<circle cx="${x - 9}" cy="352" r="3.5" class="fa"/><circle cx="${x + 9}" cy="352" r="3.5" class="fa"/>` +
      `<rect x="${x - 17}" y="374" width="34" height="24" rx="6" class="ink"/>`).join("");
    const posts = Array.from({ length: 9 }, (_, i) => `<line x1="${80 + i * 80}" y1="412" x2="${80 + i * 80}" y2="436" class="ink"/>`).join("");
    const rails = ["identity", "policy", "state", "budget"].map((t, i) => `<text x="${160 + i * 160}" y="462" text-anchor="middle" class="m">${t}</text>`).join("");
    return `<g class="sk">
      <path d="M96 40a42 42 0 1 0 44 66a34 34 0 1 1-44-66z" class="acc2"/>
      <path d="M200 60v12M194 66h12M240 110v10M235 115h10" class="faint"/>
      <line x1="150" y1="315" x2="286" y2="262" class="faint dash"/><line x1="400" y1="315" x2="400" y2="292" class="faint dash"/><line x1="650" y1="315" x2="514" y2="262" class="faint dash"/>
      <rect x="270" y="120" width="260" height="170" rx="30" class="ink bgfill"/>
      <rect x="530" y="160" width="14" height="80" rx="4" class="ink"/>
      <rect x="298" y="146" width="204" height="80" rx="8" class="acc"/>
      <circle cx="326" cy="258" r="11" class="ink"/><circle cx="364" cy="258" r="11" class="ink"/><rect x="430" y="248" width="70" height="20" rx="10" class="ink"/>
      ${bots}
      <path d="M80 412H720M80 436H720" class="ink"/>${posts}
    </g>
    <text x="312" y="178" class="ta">02:14 · SEV2</text>
    <text x="312" y="202">db latency ↑</text>
    <text x="488" y="166" text-anchor="end" class="m">2030</text>
    ${rails}
    ${titleBlock("PAGER-2030")}`;
  },

  // Thinking in Platforms: a building section, infrastructure → platform → AI, 3×3×3 windows.
  platform() {
    const floors = [[140, 330, 520, "ink"], [190, 240, 420, "ink"], [250, 150, 300, "acc"]];
    const boxes = floors.map(([x, y, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="90" rx="4" class="${c} bgfill"/>`).join("");
    const windows = floors.map(([x, y, w, c]) => {
      const gw = w / 3;
      let s = "";
      for (let g = 0; g < 3; g++) for (let k = 0; k < 3; k++) {
        s += `<rect x="${f1(x + g * gw + gw / 2 - 32 + k * 22)}" y="${y + 44}" width="16" height="22" rx="2" class="${c === "acc" ? "acc" : "faint"}"/>`;
      }
      return s;
    }).join("");
    const hatch = Array.from({ length: 33 }, (_, i) => `<line x1="${80 + i * 20}" y1="420" x2="${70 + i * 20}" y2="434" class="faint"/>`).join("");
    return `<g class="sk">
      <line x1="400" y1="150" x2="400" y2="98" class="ink"/><circle cx="400" cy="92" r="6" class="fa"/>
      <path d="M380 76a28 28 0 0 1 40 0M368 62a46 46 0 0 1 64 0" class="acc2"/>
      ${boxes}${windows}
      <line x1="80" y1="420" x2="720" y2="420" class="ink thick"/>${hatch}
      <path d="M118 196H250M118 286H190M118 376H140" class="faint dash"/>
      <path d="M696 150V420M688 150h16M688 420h16" class="faint"/>
    </g>
    <text x="262" y="172" class="ta">AI / agents</text>
    <text x="202" y="262">platform</text>
    <text x="152" y="352">infrastructure</text>
    <text x="30" y="200" class="m">interfaces</text>
    <text x="30" y="290" class="m">policy</text>
    <text x="30" y="380" class="m">state</text>
    <text x="716" y="290" text-anchor="middle" class="m" transform="rotate(90 716 290)">3 × 3 × 3</text>
    ${titleBlock("PLATFORM-3")}`;
  },
};

// ---------- panels ----------
function buildGallery() {
  const host = $("#gallery");
  if (!host) return;
  const seen = new Set();
  const cards = $$("#projects .post-card[data-art], #latest .post-card[data-art], #articles .post-card[data-art]").filter((c) => {
    const a = c.dataset.art;
    if (!ART[a] || seen.has(a)) return false;
    seen.add(a);
    return true;
  });
  const total = cards.length + 1; // + the intro panel (the hero)
  $(".hero")?.insertAdjacentHTML("afterbegin", `<span class="count" aria-hidden="true">01 / ${pad(total)}</span>`);

  host.innerHTML = cards.map((c, i) => {
    const title = c.querySelector("strong")?.textContent.trim() || "";
    const meta = c.querySelector(".meta")?.textContent.trim() || "";
    const href = esc(c.getAttribute("href"));
    const ext = c.target === "_blank" ? ' target="_blank" rel="noopener"' : "";
    return `<article class="panel">
      <a class="frame" href="${href}"${ext} tabindex="-1" aria-hidden="true">
        <span class="count">${pad(i + 2)} / ${pad(total)}</span>
        <svg class="art" viewBox="0 0 800 480" preserveAspectRatio="xMidYMid meet">${ART[c.dataset.art]()}</svg>
      </a>
      <div class="caption">
        <div><strong>${esc(title)}</strong><div class="meta">${esc(meta)}</div></div>
        <a class="more" href="${href}"${ext}>More <span aria-hidden="true">→</span><span class="sr">: ${esc(title)}</span></a>
      </div>
    </article>`;
  }).join("");

  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    }), { threshold: 0.15 });
    $$(".panel", host).forEach((p) => { p.classList.add("reveal"); io.observe(p); });
  }
}

// ---------- thin progress line on the right edge ----------
function progress() {
  const bar = $(".progress");
  if (!bar) return;
  let queued = false;
  const update = () => {
    queued = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleY(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
  };
  window.addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener("resize", update);
  update();
}

// ---------- "View my resume" pop-up ----------
function resumeDialog() {
  const dlg = $("#resume-dialog");
  if (!dlg) return;
  let wantCv = false;
  const signedIn = () => document.body.classList.contains("signed-in");
  const showCv = () => {
    const target = $("#cvnav:not([hidden])") || $("#cv");
    target?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };
  const open = () => {
    if (signedIn() && !$("#cv").hidden) { showCv(); return; }
    wantCv = true;
    if (typeof dlg.showModal === "function") { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute("open", "");
  };
  const close = () => { if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open"); };

  $$("[data-resume]").forEach((b) => b.addEventListener("click", open));
  $("[data-close]", dlg)?.addEventListener("click", close);
  dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); }); // click on the backdrop
  dlg.addEventListener("close", () => { if (!signedIn()) wantCv = false; });

  // Events from app.js: close the pop-up once signed in, then take the visitor to the CV.
  window.addEventListener("cv:auth", (e) => {
    const user = !!e.detail?.user;
    document.documentElement.classList.toggle("snap", !user);
    if (user && dlg.open) close();
  });
  window.addEventListener("cv:ready", () => {
    if (!wantCv) return;
    wantCv = false;
    setTimeout(showCv, 60);
  });
}

// ---------- Light/Dark switch: top bar on desktop, footer on phones ----------
// theme.js creates the switch on DOMContentLoaded and pins it top-right; here it
// joins the top bar instead, so nothing floats over the panels.
function placeThemeSwitch() {
  const sw = $(".theme-switch");
  if (!sw) return;
  const phone = window.matchMedia("(max-width: 760px)");
  const place = () => (phone.matches ? $(".site-footer") : $(".tb-links"))?.append(sw);
  phone.addEventListener("change", place);
  place();
}

function init() {
  document.documentElement.classList.add("snap");
  buildGallery();
  progress();
  resumeDialog();
  // Module scripts run before DOMContentLoaded, so this listener fires after theme.js's.
  if ($(".theme-switch")) placeThemeSwitch();
  else document.addEventListener("DOMContentLoaded", placeThemeSwitch, { once: true });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
