const pages = [
  { id: "diagrama", label: "DIAGRAMA", file: "diagrama-de-atividades.md", kicker: "PROCESSO ÁGIL · FLUXO DE TRABALHO", title: "Diagrama de atividades" },
  { id: "atividades", label: "ATIVIDADES", file: "descricao-de-atividades.md", kicker: "PROCESSO ÁGIL · ATIVIDADES", title: "Descrição das atividades" },
  { id: "papeis", label: "PAPÉIS DO SCRUM", file: "papeis.md", kicker: "PROCESSO ÁGIL · RESPONSABILIDADES", title: "Papéis e responsabilidades", summary: "Conheça os papéis que contribuem para a colaboração, a qualidade e a entrega de valor em um processo ágil." },
  { id: "artefatos", label: "ARTEFATOS", file: "artefatos.md", kicker: "PROCESSO ÁGIL · PRODUTOS DE TRABALHO", title: "Artefatos e produtos de trabalho", summary: "Documentos e recursos que apoiam o planejamento, a comunicação, a verificação e a evolução do trabalho." },
  { id: "praticas", label: "PRÁTICAS ÁGEIS", file: "praticas-ageis.md", kicker: "PROCESSO ÁGIL · ABORDAGENS", title: "Práticas ágeis de desenvolvimento", summary: "Abordagens e práticas que podem ser combinadas para apoiar diferentes necessidades e contextos de trabalho." },
  { id: "processo", label: "PROCESSO", file: "processo-agil.md", kicker: "PROCESSO ÁGIL · VISÃO GERAL", title: "Processo ágil" },
];

const article = document.querySelector("#article");
const navigation = document.querySelector("#navigation");
const sidebar = document.querySelector("#sidebar-content");

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function pageForMarkdownPath(path) {
  const filename = path.split("/").pop();
  return pages.find((page) => page.file === filename);
}

function renderInline(text) {
  let html = escapeHtml(text);
  html = html.replace(/\[([^\]]+)\]\(([^)]+\.md)\)/g, (match, label, path) => {
    const target = pageForMarkdownPath(path);
    return target ? `<a href="?page=${target.id}">${label}</a>` : match;
  });
  html = html.replace(/\*\*(.+?)\*\*|__(.+?)__/g, "<strong>$1$2</strong>");
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
  return html;
}

function splitTableRow(row) {
  return row.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r/g, "").split("\n");
  const output = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) {
      index += 1;
      continue;
    }

    if (line.startsWith("```")) {
      const code = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith("```")) {
        code.push(lines[index]);
        index += 1;
      }
      index += 1;
      if (code.join("\n").trimStart().startsWith("flowchart")) {
        output.push(renderWorkflow());
      } else {
        output.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
      }
      continue;
    }

    if (line.startsWith("|") && index + 1 < lines.length && /^\|?[\s:|-]+\|?$/.test(lines[index + 1].trim())) {
      const headers = splitTableRow(line);
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) {
        rows.push(splitTableRow(lines[index]));
        index += 1;
      }
      output.push(`<table><thead><tr>${headers.map((cell) => `<th>${renderInline(cell)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${renderInline(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>`);
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const level = Math.max(Number(heading[1].length), 2);
      output.push(`<h${level}>${renderInline(heading[2])}</h${level}>`);
      index += 1;
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (index < lines.length && /^[-*]\s+/.test(lines[index].trim())) {
        items.push(`<li>${renderInline(lines[index].trim().replace(/^[-*]\s+/, ""))}</li>`);
        index += 1;
      }
      output.push(`<ul>${items.join("")}</ul>`);
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quote = [];
      while (index < lines.length && /^>\s?/.test(lines[index].trim())) {
        quote.push(renderInline(lines[index].trim().replace(/^>\s?/, "")));
        index += 1;
      }
      output.push(`<blockquote><p>${quote.join(" ")}</p></blockquote>`);
      continue;
    }

    const paragraph = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() && !/^(#{1,6}\s|```|[|]\s*[-:|]+\s*[|]?$|[-*]\s+|>\s?)/.test(lines[index].trim())) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    output.push(`<p>${renderInline(paragraph.join(" "))}</p>`);
  }

  return output.join("\n");
}

function renderWorkflow() {
  const steps = [
    ["▤", "Compreensão e alinhamento"],
    ["▱", "Priorizar o trabalho"],
    ["⌁", "Planejar o próximo ciclo"],
    ["⌘", "Desenvolver e integrar"],
    ["◉", "Testes e verificação"],
    ["↗", "Disponibilizar resultado"],
    ["◌", "Revisão e feedback"],
    ["↻", "Aprender e adaptar"],
  ];
  return `<section class="activity-panel" aria-label="Diagrama do fluxo de trabalho"><h2 class="panel-title">DIAGRAMA DE ATIVIDADES (FLUXO CONCEITUAL)</h2><div class="workflow">${steps.map(([icon, name]) => `<div class="workflow-step"><span class="step-icon" aria-hidden="true">${icon}</span><span>${name}</span></div>`).join("")}</div></section>`;
}

function renderSidebar() {
  const groups = [
    { title: "PAPÉIS NO SCRUM TEAM", page: "papeis", names: [["Product Owner", "Visão e valor do produto"], ["Scrum Master", "Facilitação do processo"], ["Equipe de Desenvolvimento", "Construção do incremento"], ["Analista de testes", "Qualidade e validação"], ["Arquiteto de software", "Estrutura técnica"], ["Engenheiro DevOps", "Automação e operação"], ["Gerente de projeto", "Alinhamento e riscos"], ["Stakeholders", "Feedback e validação"]] },
    { title: "ARTEFATOS & PRODUTOS DE TRABALHO", page: "artefatos", names: [["Documento de Visão", "Objetivos e escopo"], ["Product Backlog", "Trabalho priorizado"], ["Sprint Backlog", "Plano do ciclo"], ["Incremento de Software", "Resultado integrado"], ["Casos e Relatórios de Teste", "Evidências de qualidade"], ["Pacote / Build de Release", "Versão pronta para entrega"], ["Release Notes", "Novidades da versão"], ["Ata da Retrospectiva", "Aprendizados do ciclo"]] },
    { title: "PRÁTICAS ÁGEIS INTEGRADAS", page: "praticas", names: [["Scrum", "Organização em ciclos"], ["XP / TDD", "Engenharia e qualidade"], ["Kanban", "Gestão visual do fluxo"], ["DevOps CI/CD", "Integração e entrega"]] },
  ];

  sidebar.innerHTML = groups.map((group) => `<section class="sidebar-panel"><h2 class="panel-title">${group.title}</h2><div class="sidebar-cards">${group.names.map(([name, description]) => `<a class="sidebar-card" href="?page=${group.page}">${name}<small>${description}</small></a>`).join("")}</div></section>`).join("");
}

function renderNavigation(activePage) {
  navigation.innerHTML = pages.map((page) => `<a class="nav-link" href="?page=${page.id}"${page.id === activePage.id ? ' aria-current="page"' : ""}>${page.label}</a>`).join("");
}

function renderActivityDetails() {
  const activityPage = pages.find((page) => page.id === "atividades");
  return fetch(`./doc%20/${encodeURIComponent(activityPage.file)}`)
    .then((response) => {
      if (!response.ok) throw new Error(`Não foi possível carregar ${activityPage.file}: ${response.status}`);
      return response.text();
    })
    .then((text) => {
      const rows = [...text.matchAll(/^\| ([^|]+) \| ([^|]+) \| ([^|]+) \|$/gm)].slice(1);
      if (!rows.length) return "";
      return `<h2 class="section-heading">01. ATIVIDADES DO PROCESSO</h2><div class="activity-list">${rows.map((row, index) => `<details${index === 0 ? " open" : ""}><summary><span class="activity-icon" aria-hidden="true">${["▤", "⌕", "⌘", "◉", "↗"][index % 5]}</span>${renderInline(row[1].trim())}</summary><p>${renderInline(row[2].trim())}<br><strong>Resultado:</strong> ${renderInline(row[3].trim())}</p></details>`).join("")}</div>`;
    });
}

async function loadPage() {
  const requestedId = new URLSearchParams(window.location.search).get("page");
  const activePage = pages.find((page) => page.id === requestedId) || pages[0];
  renderNavigation(activePage);
  renderSidebar();

  try {
    const response = await fetch(`./doc%20/${encodeURIComponent(activePage.file)}`);
    if (!response.ok) throw new Error(`Não foi possível carregar ${activePage.file}: ${response.status}`);
    const markdown = await response.text();
    const hasPageHeading = ["diagrama", "atividades", "processo"].includes(activePage.id);
    const title = activePage.title || markdown.match(/^#\s+(.+)$/m)?.[1] || activePage.label;
    const body = markdown.replace(/^#\s+.+\n+/, "");
    const firstParagraph = body.match(/^(?:__Descrição:__\s*)?(.+?)(?:\n\n|$)/s)?.[1] || "";
    const deck = activePage.summary || firstParagraph.replace(/^__Descrição:__\s*/, "");
    const articleContent = hasPageHeading
      ? body.replace(/^(?:__Descrição:__\s*)?[\s\S]+?\n\s*\n/, "")
      : markdown;
    let rendered = renderMarkdown(articleContent);

    if (activePage.id === "diagrama") {
      const activityDetails = await renderActivityDetails();
      rendered += activityDetails;
    }

    article.innerHTML = `<header class="article-header"><p class="article-kicker">${activePage.kicker}</p><h1>${escapeHtml(title)}</h1><p class="article-deck">${renderInline(deck)}</p></header><div class="article-body">${rendered}</div>`;
    document.title = `${title} — Nexus // Tech Review`;
  } catch (error) {
    article.innerHTML = `<p class="error-state">ERRO AO CARREGAR A MATÉRIA. ${escapeHtml(error.message)}</p>`;
  }
}

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="?page="]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  history.pushState({}, "", link.href);
  loadPage();
});

window.addEventListener("popstate", loadPage);
loadPage();
