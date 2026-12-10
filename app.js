const pages = [
  {
    id: "diagrama",
    label: "DIAGRAMA",
    kicker: "PROCESSO ÁGIL · FLUXO DE TRABALHO",
    title: "Diagrama de atividades",
    summary: "Representação visual das atividades de um processo e das relações entre elas, incluindo a ordem do fluxo, possíveis decisões e caminhos alternativos. No contexto ágil, ajuda a compreender como o trabalho pode avançar da identificação de uma necessidade até a avaliação do resultado, destacando ciclos de inspeção, adaptação e feedback.",
    content: () => `
      <p>O diagrama a seguir apresenta um fluxo conceitual. Ele não define etapas obrigatórias nem corresponde a um método, equipe ou produto específico: as atividades e sua sequência podem variar conforme o contexto. Em processos ágeis, o fluxo é revisto e adaptado continuamente, e algumas atividades podem ocorrer em paralelo ou de forma recorrente.</p>
      ${renderProcessDiagram()}
      <p>O fluxo ilustra a natureza iterativa e adaptativa do trabalho ágil: resultados são avaliados, o feedback pode levar a ajustes e as prioridades podem ser atualizadas. O diagrama serve como uma visão simplificada do processo; não substitui a definição das práticas adequadas a cada contexto.</p>
      ${renderActivityIndex()}
    `,
  },
  {
    id: "atividades",
    label: "ATIVIDADES",
    kicker: "PROCESSO ÁGIL · ATIVIDADES",
    title: "Descrição das atividades",
    summary: "Atividades que ajudam a transformar necessidades em resultados e a adaptar o processo com base em feedback.",
    content: () => `
      <p>Em um processo ágil, as atividades representam tipos de trabalho que ajudam a transformar necessidades em resultados e a adaptar o processo com base em feedback. As atividades e sua ordem variam conforme o contexto, o produto e a abordagem adotada; elas não constituem uma sequência obrigatória nem precisam ocorrer em ciclos com duração fixa.</p>
      <p>A tabela apresenta exemplos de atividades comuns. Dependendo do processo, algumas podem ser combinadas, recorrentes ou realizadas em paralelo.</p>
      ${renderActivityTable()}
      <p>Essas atividades são apoiadas pelos papéis e artefatos descritos em <a href="?page=papeis">Papéis</a> e <a href="?page=artefatos">Artefatos</a>. As abordagens e práticas relacionadas estão em <a href="?page=praticas">Práticas ágeis</a>; sua aplicação depende das necessidades de cada contexto.</p>
    `,
  },
  {
    id: "papeis",
    label: "PAPÉIS DO SCRUM",
    kicker: "PROCESSO ÁGIL · RESPONSABILIDADES",
    title: "Papéis e responsabilidades",
    summary: "As responsabilidades e atividades associadas às pessoas que contribuem para a colaboração, a qualidade e a entrega de valor.",
    content: renderEntryList("PAPÉIS E RESPONSABILIDADES", [
      ["Product Owner", "Maximiza o valor do produto definindo a visão do sistema, gerenciando e priorizando o Product Backlog com base nas necessidades do negócio e validando as entregas ao final de cada ciclo.", "Levantamento de Requisitos, Planejamento (Refinamento e Sprint Planning) e Revisão da Entrega (Sprint Review)."],
      ["Scrum Master", "Atua como líder servidor e facilitador da metodologia ágil, garantindo que a equipe siga os rituais e boas práticas do processo, além de remover impedimentos que travem o fluxo de trabalho.", "Planejamento, Acompanhamento Diário (Daily), Gerência de Fluxo e Retrospectiva."],
      ["Equipe de Desenvolvimento", "Time multidisciplinar e auto-organizável responsável por projetar, codificar, realizar testes unitários e integrar as funcionalidades priorizadas para gerar incrementos funcionais do software.", "Planejamento (estimativas técnicas), Desenvolvimento/Codificação e Correção de Defeitos."],
      ["Analista de testes", "Garante a qualidade e a confiabilidade do produto por meio da criação e execução de planos e casos de teste (manuais e automatizados), identificando falhas antes da liberação.", "Planejamento de Testes, Execução de Testes (funcionais, integração e regressão) e Homologação."],
      ["Arquiteto de software", "Define a estrutura técnica, os padrões de código, as tecnologias e as integrações do sistema, apoiando os desenvolvedores em decisões complexas para garantir escalabilidade e manutenibilidade.", "Concepção/Arquitetura, Revisão de Código (Code Review) e Suporte Técnico ao Desenvolvimento."],
      ["Engenheiro DevOps", "Gerencia a infraestrutura, a automação das esteiras de integração e entrega contínua (CI/CD) e o monitoramento dos ambientes, assegurando implantações rápidas, seguras e sem indisponibilidade.", "Configuração de Ambiente, Testes Automatizados na Esteira e Implantação (Deploy) em Produção."],
      ["Gerente de projeto", "No contexto corporativo, atua na interface estratégica e organizacional, gerenciando orçamento, prazos macro, alocação de recursos, gestão de riscos e alinhamento com a governança da empresa.", "Iniciação/Planejamento Estratégico, Gerência e Monitoramento de Riscos/Métricas e Encerramento."],
      ["Stakeholders", "Clientes, usuários-chave, patrocinadores e setores internos que fornecem feedback contínuo sobre o negócio, participam das demonstrações e validam se o produto atende às expectativas do mercado.", "Definição de Demandas/Requisitos e Validação na Revisão da Sprint (Sprint Review)."],
    ], "Atividades associadas"),
  },
  {
    id: "artefatos",
    label: "ARTEFATOS",
    kicker: "PROCESSO ÁGIL · PRODUTOS DE TRABALHO",
    title: "Artefatos e produtos de trabalho",
    summary: "Documentos e recursos que apoiam o planejamento, a comunicação, a verificação e a evolução do trabalho.",
    content: renderEntryList("ARTEFATOS E PRODUTOS DE TRABALHO", [
      ["Documento de Visão", "Define o escopo macro do projeto, os objetivos de negócio, o público-alvo, os requisitos de alto nível e as restrições arquiteturais, alinhando as expectativas entre os stakeholders e o time técnico antes do início do desenvolvimento.", "Iniciação / Concepção e Planejamento Estratégico."],
      ["Product Backlog", "Lista dinâmica e ordenada de todas as funcionalidades, melhorias, requisitos técnicos e correções necessárias no produto, geralmente descritas como Histórias de Usuário e priorizadas continuamente pelo valor de negócio.", "Levantamento de Requisitos e Planejamento (Refinamento)."],
      ["Sprint Backlog", "Conjunto de itens selecionados do Product Backlog para serem entregues na Sprint atual, detalhados em tarefas técnicas menores com suas respectivas estimativas de esforço e plano de execução.", "Planejamento da Sprint (Sprint Planning)."],
      ["Incremento de Software", "Versão funcional, integrada e testada do produto resultante da soma dos itens concluídos na Sprint atual com os incrementos anteriores, atendendo aos critérios de aceitação e à Definição de Pronto (Definition of Done).", "Desenvolvimento / Codificação e Revisão da Entrega (Sprint Review)."],
      ["Casos e Relatórios de Teste", "Documentação que especifica os cenários, entradas e resultados esperados para validar o sistema (casos de teste), acompanhada do registro de execução, evidências, taxa de cobertura e defeitos encontrados (relatório).", "Planejamento e Execução de Testes (QA)."],
      ["Pacote / Build de Release", "Artefato compilado, empacotado e versionado do código-fonte, validado nas esteiras de integração contínua (CI) e pronto para ser implantado nos ambientes de homologação ou produção.", "Integração Contínua e Implantação (Deploy)."],
      ["Release Notes", "Documento informativo entregue junto à nova versão do software, detalhando as funcionalidades adicionadas, melhorias implementadas, bugs corrigidos e eventuais impactos ou instruções para os usuários e equipes de operação.", "Implantação (Deploy) e Encerramento do Ciclo."],
      ["Ata da Retrospectiva", "Registro consolidado das lições aprendidas ao final da Sprint, destacando o que funcionou bem, os pontos de melhoria identificados pela equipe e o plano de ações práticas para otimizar o processo no próximo ciclo.", "Retrospectiva da Sprint e Melhoria Contínua."],
      ["Quadro Kanban e Gráfico Burndown", "Ferramentas visuais de acompanhamento em tempo real: o Kanban organiza o fluxo de tarefas por status (ex.: A Fazer, Em Andamento, Em Teste, Concluído), enquanto o Burndown monitora o trabalho restante em relação ao tempo da Sprint.", "Gerência, Monitoramento e Acompanhamento Diário (Daily)."],
      ["Registro de Riscos e Impedimentos", "Planilha ou painel de controle utilizado para identificar, classificar e monitorar bloqueios operacionais do dia a dia (impedimentos) e ameaças futuras ao prazo, escopo ou infraestrutura do projeto (riscos), definindo planos de mitigação.", "Gerência de Projeto, Acompanhamento Diário e Controle de Riscos."],
    ], "Atividade associada"),
  },
  {
    id: "praticas",
    label: "PRÁTICAS ÁGEIS",
    kicker: "PROCESSO ÁGIL · ABORDAGENS",
    title: "Práticas ágeis de desenvolvimento",
    summary: "Abordagens e práticas que podem apoiar diferentes aspectos do trabalho e ser combinadas conforme as necessidades de cada contexto.",
    content: renderEntryList("ABORDAGENS E PRÁTICAS", [
      ["Scrum", "Framework que organiza o trabalho em ciclos curtos e de duração fixa (Sprints), estruturando a colaboração da equipe por meio de papéis definidos e cerimônias periódicas (Sprint Planning, Daily Standup, Sprint Review e Sprint Retrospective) para garantir entregas frequentes e adaptação contínua.", "Planejamento, Gerência/Acompanhamento Diário, Revisão de Entrega e Melhoria Contínua."],
      ["XP", "Conjunto de práticas de engenharia de software focadas na qualidade do código e na resposta rápida a mudanças, aplicando técnicas como Desenvolvimento Orientado a Testes (TDD), Programação em Par (Pair Programming), Refatoração Contínua, Revisão de Código (Code Review) e Padrões de Codificação.", "Desenvolvimento / Codificação e Testes (Unitários e Integração)."],
      ["Kanban", "Método visual de gerenciamento de fluxo que utiliza quadros divididos por etapas do processo e limites de trabalho em andamento (WIP Limits), permitindo identificar gargalos rapidamente, equilibrar a carga da equipe e aumentar a previsibilidade das entregas.", "Gerência de Fluxo, Monitoramento e Execução de Tarefas (do Planejamento à Implantação)."],
      ["DevOps", "Cultura e conjunto de práticas que integram as equipes de desenvolvimento e operações por meio de esteiras automatizadas de Integração Contínua e Entrega/Implantação Contínua (CI/CD), testes automatizados, infraestrutura como código e monitoramento contínuo em produção.", "Testes Automatizados, Homologação, Implantação (Deploy) e Operação/Monitoramento."],
    ], "Atividades associadas"),
  },
  {
    id: "processo",
    label: "PROCESSO",
    kicker: "PROCESSO ÁGIL · VISÃO GERAL",
    title: "Processo ágil",
    summary: "Uma forma de organizar o trabalho de maneira iterativa ou incremental, com colaboração, avaliação frequente e adaptação.",
    content: `
      <section class="article-section">
        <h2>O que é um processo ágil</h2>
        <p>Um processo ágil é uma forma de organizar o trabalho para produzir resultados de maneira iterativa ou incremental, com colaboração entre as pessoas envolvidas, avaliação frequente do que foi realizado e adaptação diante de mudanças e aprendizados. Em vez de depender de um plano detalhado e imutável definido de antemão, o trabalho é planejado e revisto continuamente, mantendo o foco nas necessidades e no valor esperado.</p>
        <p>Agilidade não significa ausência de planejamento, documentação ou controle. Esses elementos são definidos e ajustados de acordo com o contexto, de modo que apoiem a comunicação, a qualidade e a tomada de decisões sem impedir a adaptação.</p>
      </section>
      <section class="article-section">
        <h2>Como o processo pode se organizar</h2>
        <p>Um processo ágil pode ser organizado em ciclos de trabalho ou em fluxo contínuo, conforme a abordagem e as necessidades das pessoas envolvidas. Em geral, há atividades de compreensão e priorização das necessidades, planejamento, execução, verificação dos resultados e obtenção de feedback. Essas atividades podem se repetir, ocorrer em paralelo ou ser adaptadas; não há uma sequência única que se aplique a todos os contextos.</p>
        <p>O feedback e os aprendizados ajudam a revisar prioridades, ajustar o trabalho e identificar melhorias. Métodos e práticas como Scrum, Kanban, XP e DevOps podem oferecer formas de apoiar diferentes aspectos do processo, mas sua adoção e combinação dependem do contexto. Não existe uma composição obrigatória para que um processo seja ágil.</p>
        <p>Papéis, artefatos e práticas podem ser definidos conforme as necessidades do processo. Exemplos e conceitos relacionados estão descritos em <a href="?page=papeis">Papéis</a>, <a href="?page=artefatos">Artefatos</a> e <a href="?page=praticas">Práticas ágeis</a>.</p>
      </section>
    `,
  },
];

const activities = [
  ["Compreensão e alinhamento", "Explorar o contexto, os objetivos, as pessoas envolvidas, as restrições e as incertezas relevantes para orientar o trabalho.", "Entendimento compartilhado do propósito e do contexto."],
  ["Identificação de necessidades", "Investigar e esclarecer necessidades, oportunidades, regras, requisitos e critérios que ajudem a avaliar os resultados.", "Necessidades compreendidas e comunicáveis à equipe."],
  ["Priorização e detalhamento do trabalho", "Organizar o trabalho considerando valor, urgência, risco, dependências e aprendizados, detalhando o que estiver mais próximo de ser realizado.", "Trabalho ordenado e suficientemente claro para orientar decisões."],
  ["Planejamento do trabalho", "Definir um objetivo próximo, considerar capacidade e dependências e acordar como o trabalho será conduzido. O planejamento pode ocorrer em ciclos ou continuamente.", "Objetivo e plano de trabalho compartilhados."],
  ["Desenvolvimento e integração", "Projetar, criar ou modificar o produto e integrar as contribuições de forma adequada ao contexto.", "Resultado integrado, pronto para avaliação."],
  ["Testes e verificação", "Verificar o resultado com práticas apropriadas ao tipo de mudança e aos riscos, identificando problemas e oportunidades de ajuste.", "Evidências de verificação e resultado avaliado em relação aos critérios acordados."],
  ["Revisão e feedback", "Examinar o resultado com as pessoas relevantes, avaliar seu valor e reunir informações para orientar próximos passos.", "Aprendizados e feedback que apoiam decisões e ajustes."],
  ["Disponibilização e acompanhamento", "Quando aplicável, preparar e disponibilizar o resultado, observando as condições necessárias e acompanhando seu comportamento.", "Resultado acessível e informações sobre seu uso ou funcionamento."],
  ["Reflexão e melhoria contínua", "Analisar o modo de trabalho, reconhecer o que contribui para os resultados e identificar mudanças que possam aprimorá-lo.", "Oportunidades de melhoria para orientar o trabalho futuro."],
  ["Acompanhamento e adaptação", "Tornar visíveis o andamento, os riscos, os impedimentos e as mudanças de contexto, ajustando prioridades e ações quando necessário.", "Obstáculos tratados e decisões atualizadas diante de novas informações."],
];

const article = document.querySelector("#article");
const navigation = document.querySelector("#navigation");
const sidebar = document.querySelector("#sidebar-content");

function renderEntryList(title, entries, activityLabel) {
  return `<section class="article-section"><h2>${title}</h2><div class="editorial-list">${entries.map(([name, description, activity]) => `
    <article class="editorial-card">
      <h3>${name}</h3>
      <p>${description}</p>
      <p class="entry-meta"><strong>${activityLabel}:</strong> ${activity}</p>
    </article>
  `).join("")}</div></section>`;
}

function renderActivityTable() {
  return `<div class="table-wrap"><table class="activity-table">
    <thead><tr><th>Atividade</th><th>Descrição</th><th>Resultado esperado</th></tr></thead>
    <tbody>${activities.map(([name, description, result]) => `<tr><th scope="row">${name}</th><td>${description}</td><td>${result}</td></tr>`).join("")}</tbody>
  </table></div>`;
}

function renderActivityIndex() {
  const icons = ["▤", "⌕", "⌁", "▱", "⌘", "◉", "↻", "↗", "◇", "⊙"];
  return `<section class="article-section"><h2>Atividades do processo</h2><div class="activity-list">${activities.map(([name, description, result], index) => `
    <details class="activity-item"${index === 0 ? " open" : ""}>
      <summary><span class="activity-icon" aria-hidden="true">${icons[index]}</span><span>${name}</span></summary>
      <div class="activity-detail"><p>${description}</p><p><strong>Resultado esperado:</strong> ${result}</p></div>
    </details>
  `).join("")}</div></section>`;
}

function renderProcessDiagram() {
  return `<section class="activity-panel diagram-panel" aria-label="Diagrama conceitual do fluxo de trabalho">
    <h2 class="panel-title">FLUXO CONCEITUAL · DA NECESSIDADE AO APRENDIZADO</h2>
    <div class="diagram-scroll">
      <svg class="process-diagram" viewBox="0 0 1100 590" role="img" aria-labelledby="diagram-title diagram-description">
        <title id="diagram-title">Fluxo conceitual de um processo ágil</title>
        <desc id="diagram-description">O fluxo parte de uma necessidade, prioriza e planeja o trabalho, executa e avalia o resultado. Se o objetivo não for atendido, o trabalho é revisado e executado novamente. Se for atendido, o resultado é disponibilizado e novas necessidades podem reiniciar a priorização.</desc>
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="strokeWidth"><path d="M0,0 L8,4 L0,8 z" fill="#bd8069"/></marker>
        </defs>
        <g class="diagram-edges">
          <path d="M155 66 H210"/>
          <path d="M430 66 H510"/>
          <path d="M650 96 V125 H885 V158"/>
          <path d="M780 190 H730"/>
          <path d="M510 190 H435"/>
          <path d="M325 222 V270"/>
          <path d="M415 320 H510"/>
          <path d="M620 288 V250 H750 V190 H732"/>
          <path d="M325 370 V445"/>
          <path d="M440 475 H565"/>
          <path d="M760 475 H875"/>
          <path d="M660 440 V112 H650 V98"/>
        </g>
        <g class="diagram-labels">
          <text x="458" y="52">PRIORIZAR</text>
          <text x="787" y="119">PLANEJAR</text>
          <text x="460" y="179">EXECUTAR</text>
          <text x="331" y="252">AVALIAR</text>
          <text x="450" y="307">NÃO</text>
          <text x="765" y="247">REVISAR E TENTAR NOVAMENTE</text>
          <text x="338" y="415">SIM</text>
          <text x="493" y="458">CONTINUAR</text>
          <text x="765" y="458">NÃO</text>
          <text x="674" y="130">SIM · ATUALIZAR PRIORIDADES</text>
        </g>
        <g class="diagram-node diagram-terminal">
          <rect x="35" y="42" width="120" height="48" rx="24"/><text x="95" y="71">INÍCIO</text>
          <rect x="875" y="445" width="190" height="60" rx="8"/><text x="970" y="471"><tspan x="970">PAUSAR OU</tspan><tspan x="970" dy="15">ENCERRAR O FLUXO</tspan></text>
        </g>
        <g class="diagram-node">
          <rect x="210" y="36" width="220" height="60" rx="8"/><text x="320" y="61"><tspan x="320">IDENTIFICAR UMA</tspan><tspan x="320" dy="16">NECESSIDADE OU OPORTUNIDADE</tspan></text>
          <rect x="510" y="36" width="280" height="60" rx="8"/><text x="650" y="61"><tspan x="650">SELECIONAR E PRIORIZAR</tspan><tspan x="650" dy="16">O TRABALHO</tspan></text>
          <rect x="780" y="158" width="210" height="64" rx="8"/><text x="885" y="184"><tspan x="885">PLANEJAR O</tspan><tspan x="885" dy="16">PRÓXIMO TRABALHO</tspan></text>
          <rect x="510" y="158" width="220" height="64" rx="8"/><text x="620" y="184"><tspan x="620">EXECUTAR O</tspan><tspan x="620" dy="16">TRABALHO</tspan></text>
          <rect x="210" y="158" width="225" height="64" rx="8"/><text x="322" y="184"><tspan x="322">AVALIAR O RESULTADO</tspan><tspan x="322" dy="16">E OBTER FEEDBACK</tspan></text>
          <rect x="510" y="288" width="220" height="64" rx="8"/><text x="620" y="314"><tspan x="620">REVISAR O TRABALHO</tspan><tspan x="620" dy="16">COM BASE NO FEEDBACK</tspan></text>
          <rect x="210" y="445" width="230" height="60" rx="8"/><text x="325" y="470"><tspan x="325">DISPONIBILIZAR OU DAR</tspan><tspan x="325" dy="16">CONTINUIDADE AO RESULTADO</tspan></text>
        </g>
        <g class="diagram-decision">
          <path d="M325 270 L415 320 L325 370 L235 320 Z"/><text x="325" y="314"><tspan x="325">O RESULTADO</tspan><tspan x="325" dy="15">ATENDE AO OBJETIVO?</tspan></text>
          <path d="M660 440 L760 475 L660 510 L560 475 Z"/><text x="660" y="471"><tspan x="660">HÁ NOVAS NECESSIDADES</tspan><tspan x="660" dy="15">OU APRENDIZADOS?</tspan></text>
        </g>
      </svg>
    </div>
    <p class="diagram-note">As setas mostram caminhos possíveis: decisões e feedback podem levar à revisão do trabalho ou à atualização das prioridades.</p>
  </section>`;
}

function renderSidebar() {
  const groups = [
    { title: "PAPÉIS NO SCRUM TEAM", page: "papeis", names: [["Product Owner", "Visão e valor do produto"], ["Scrum Master", "Facilitação do processo"], ["Desenvolvedores", "Construção do incremento"], ["QA Analyst", "Qualidade e validação"], ["Tech Lead", "Estrutura técnica"], ["DevOps", "Automação e operação"], ["Gerente de Projeto", "Alinhamento e riscos"], ["Stakeholders", "Feedback e validação"]] },
    { title: "ARTEFATOS & PRODUTOS DE TRABALHO", page: "artefatos", names: [["Documento de Visão", "Objetivos e escopo"], ["Product Backlog", "Trabalho priorizado"], ["Sprint Backlog", "Plano do ciclo"], ["Incremento de Software", "Resultado integrado"], ["Casos e Relatórios de Teste", "Evidências de qualidade"], ["Pacote de Release", "Versão pronta para entrega"], ["Release Notes", "Novidades da versão"], ["Ata da Retrospectiva", "Aprendizados do ciclo"]] },
    { title: "PRÁTICAS ÁGEIS INTEGRADAS", page: "praticas", names: [["Scrum", "Organização em ciclos"], ["XP / TDD", "Engenharia e qualidade"], ["Kanban", "Gestão visual do fluxo"], ["DevOps CI/CD", "Integração e entrega"]] },
  ];

  sidebar.innerHTML = groups.map((group) => `<section class="sidebar-panel"><h2 class="panel-title">${group.title}</h2><div class="sidebar-cards">${group.names.map(([name, description]) => `<a class="sidebar-card" href="?page=${group.page}">${name}<small>${description}</small></a>`).join("")}</div></section>`).join("");
}

function renderNavigation(activePage) {
  navigation.innerHTML = pages.map((page) => `<a class="nav-link" href="?page=${page.id}"${page.id === activePage.id ? ' aria-current="page"' : ""}>${page.label}</a>`).join("");
}

function loadPage() {
  const requestedId = new URLSearchParams(window.location.search).get("page");
  const activePage = pages.find((page) => page.id === requestedId) || pages[0];
  renderNavigation(activePage);
  renderSidebar();
  const content = typeof activePage.content === "function" ? activePage.content() : activePage.content;
  article.innerHTML = `<header class="article-header"><p class="article-kicker">${activePage.kicker}</p><h1>${activePage.title}</h1><p class="article-deck">${activePage.summary}</p></header><div class="article-body">${content}</div>`;
  document.title = `${activePage.title} — Nexus // Tech Review`;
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
