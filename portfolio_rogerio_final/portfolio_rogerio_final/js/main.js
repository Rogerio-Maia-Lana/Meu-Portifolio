// Rogério Maia — Portfólio (JS)
// - Renderiza projetos dinamicamente
// - Filtro + busca
// - Tema (dark/light) persistido
// - Form gera mailto preenchido
// - Anima contador no hero

const state = {
  profile: {
    email: "0001140317@senaimgaluno.com.br",
    github: "https://github.com/Rogerio-Maia-Lana",
    linkedin: "https://www.linkedin.com/in/rogerio-m-852b453b1/"
  },
  projects: [
    {
      title: "Apoio Pet",
      category: "web",
      status: "Em desenvolvimento",
      desc:
        "Plataforma para dar visibilidade a cães e gatos em situação de vulnerabilidade, conectando protetores a adotantes e promovendo adoção responsável.",
      tags: ["HTML", "CSS", "JavaScript", "Responsabilidade social"],
      links: {
        demo: "#",
        repo: "#"
      }
    },
    {
      title: "World Guessing Game (Ranking Edition)",
      category: "game",
      status: "Protótipo / evoluindo",
      desc:
        "Jogo interativo de adivinhação sobre países: dicas, pontuação por desempenho e ranking para aumentar competitividade e engajamento.",
      tags: ["JavaScript", "Lógica", "Ranking", "UX"],
      links: {
        demo: "#",
        repo: "#"
      }
    }
  ],
  hardSkills: [
    { name: "HTML5", note: "interfaces e semântica" },
    { name: "CSS3", note: "responsivo e layouts" },
    { name: "Bootstrap", note: "componentes rápidos" },
    { name: "JavaScript", note: "interatividade e lógica" },
    { name: "Python", note: "back-end e automações" },
    { name: "Java", note: "POO e estrutura" },
    { name: "SQL (MySQL)", note: "CRUD e modelagem" }
  ],
  softSkills: [
    "Trabalho em equipe",
    "Comunicação clara e objetiva",
    "Proatividade",
    "Determinação",
    "Organização"
  ],
  tools: [
    "Visual Studio Code",
    "NetBeans",
    "MySQL Workbench",
    "Git/GitHub",
    "Chrome/Edge (testes)",
    "Insomnia/Postman (API)",
    "Figma (referências UI)"
  ]
};

const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => Array.from(el.querySelectorAll(q));

function setProfileLinks() {
  $("#mailtoBtn").href = `mailto:${encodeURIComponent(state.profile.email)}?subject=${encodeURIComponent(
    "Oportunidade"
  )}&body=${encodeURIComponent("Olá! Vi seu portfólio e...")}`;

  $("#linkGitHub").href = state.profile.github;
  $("#linkLinkedIn").href = state.profile.linkedin;
  $("#ghText").href = state.profile.github;
  $("#liText").href = state.profile.linkedin;
  $("#ghText").textContent = state.profile.github.replace("https://", "");
  $("#liText").textContent = state.profile.linkedin.replace("https://", "").replace(/\/$/, "");
}

function pill(text, strong = "") {
  const el = document.createElement("div");
  el.className = "pill";
  if (strong) {
    el.innerHTML = `<b>${escapeHtml(strong)}</b> <span>${escapeHtml(text)}</span>`;
  } else {
    el.textContent = text;
  }
  return el;
}

function renderSkills() {
  const hard = $("#hardSkills");
  const soft = $("#softSkills");
  const tools = $("#tools");

  hard.innerHTML = "";
  soft.innerHTML = "";
  tools.innerHTML = "";

  state.hardSkills.forEach((s) => hard.appendChild(pill(s.note, s.name)));
  state.softSkills.forEach((s) => soft.appendChild(pill(s)));
  state.tools.forEach((t) => tools.appendChild(pill(t)));
}

function projectCard(p) {
  const el = document.createElement("article");
  el.className = "card project";
  el.setAttribute("data-category", p.category);

  const badges = p.tags
    .slice(0, 4)
    .map((t) => `<span class="kbd">${escapeHtml(t)}</span>`)
    .join("");

  el.innerHTML = `
    <div class="project__top">
      <div>
        <h3 class="project__title">${escapeHtml(p.title)}</h3>
        <div class="project__meta">${escapeHtml(p.status)} • ${labelCategory(p.category)}</div>
      </div>
      <span class="kbd">${escapeHtml(p.category.toUpperCase())}</span>
    </div>

    <p class="project__desc">${escapeHtml(p.desc)}</p>

    <div class="project__tags">${badges}</div>

    <div class="project__cta">
      <a class="btn small ghost" href="${state.profile.github}" target="_blank" rel="noreferrer">Repositório</a>
    </div>
  `;

  return el;
}

function labelCategory(c) {
  const map = { web: "Web", game: "Jogo", backend: "Back-end", db: "Banco de dados" };
  return map[c] ?? "Projeto";
}

function renderProjects(list) {
  const grid = $("#projectsGrid");
  grid.innerHTML = "";
  if (!list.length) {
    const empty = document.createElement("div");
    empty.className = "card";
    empty.innerHTML = `<b>Nenhum projeto encontrado</b><p class="muted">Tente ajustar a busca ou o filtro.</p>`;
    grid.appendChild(empty);
    return;
  }
  list.forEach((p) => grid.appendChild(projectCard(p)));
}

function applyProjectFilters() {
  const q = $("#searchProjects").value.trim().toLowerCase();
  const filter = $("#filterProjects").value;

  const filtered = state.projects.filter((p) => {
    const hay = (p.title + " " + p.desc + " " + p.tags.join(" ")).toLowerCase();
    const matchQ = !q || hay.includes(q);
    const matchF = filter === "all" || p.category === filter;
    return matchQ && matchF;
  });

  renderProjects(filtered);
}

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  window.clearTimeout(toast._id);
  toast._id = window.setTimeout(() => t.classList.remove("show"), 2400);
}

function setupTheme() {
  const key = "rm_theme";
  const root = document.documentElement;
  const saved = localStorage.getItem(key);
  if (saved === "light") root.dataset.theme = "light";

  $("#btnTheme").addEventListener("click", () => {
    const isLight = root.dataset.theme === "light";
    if (isLight) {
      delete root.dataset.theme;
      localStorage.setItem(key, "dark");
      toast("Tema escuro ativado");
    } else {
      root.dataset.theme = "light";
      localStorage.setItem(key, "light");
      toast("Tema claro ativado");
    }
  });
}

function setupMenu() {
  const btn = $("#btnMenu");
  const links = $("#navLinks");

  btn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });

  // fechar ao clicar em um link (mobile)
  $$("#navLinks a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    })
  );
}

function setupFormMailto() {
  $("#quickForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const nome = String(fd.get("nome") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const msg = String(fd.get("mensagem") ?? "").trim();

    const subject = `Oportunidade / Contato — ${nome || "Visitante"}`;
    const body =
      `Olá, Rogério!%0D%0A%0D%0A` +
      `Meu nome é ${encodeURIComponent(nome)} (%0D%0AEmail: ${encodeURIComponent(email)}).%0D%0A%0D%0A` +
      `${encodeURIComponent(msg)}%0D%0A%0D%0A` +
      `Abraço!`;

    const href = `mailto:${encodeURIComponent(state.profile.email)}?subject=${encodeURIComponent(
      subject
    )}&body=${body}`;

    window.location.href = href;
  });
}

function setupCounters() {
  const els = $$("[data-counter]");
  const run = () => {
    els.forEach((el) => animateCounter(el, Number(el.dataset.counter)));
  };

  // dispara quando o hero fica visível
  const hero = $("#inicio");
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        run();
        io.disconnect();
      }
    },
    { threshold: 0.4 }
  );
  io.observe(hero);
}

function animateCounter(el, target) {
  const start = 0;
  const dur = 900;
  const t0 = performance.now();

  const tick = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = Math.round(start + (target - start) * eased);
    el.textContent = String(val);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;" }[m]));
}

function init() {
  $("#year").textContent = String(new Date().getFullYear());

  setupTheme();
  setupMenu();

  setProfileLinks();
  renderSkills();
  renderProjects(state.projects);
  setupCounters();

  $("#searchProjects").addEventListener("input", applyProjectFilters);
  $("#filterProjects").addEventListener("change", applyProjectFilters);

  setupFormMailto();

  // Dica inicial (se ainda estiver com placeholders)
  const isPlaceholder =
    state.profile.email.includes("exemplo.com") ||
    state.profile.github.includes("seu-usuario") ||
    state.profile.linkedin.includes("seu-usuario");

  if (isPlaceholder) {
    toast("Edite js/main.js e coloque seu e-mail, GitHub e LinkedIn 🙂");
  }
}

init();
