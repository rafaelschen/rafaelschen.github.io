/* ==========================================================================
   CONTEÚDO DO PORTFÓLIO — edite apenas este arquivo para trocar os dados.
   --------------------------------------------------------------------------
   • Campos bilíngues usam { pt: "...", en: "..." }.
   • Campos de texto simples (string) aparecem iguais nos dois idiomas.
   • Os títulos em Latim ficam no index.html e não são traduzidos.
   • Para a versão de catálogo (Kova Studios), basta duplicar este arquivo
     com dados demonstrativos.
   • Itens marcados com TODO são placeholders a substituir pelos dados reais.
   ========================================================================== */

window.PORTFOLIO = {
  meta: {
    defaultLang: "pt",            // "pt" | "en"
    siteTitle: "Rafael Schen — Portfolio",
    monogram: "S.",
    year: "MMXXVI"
  },

  /* Nome em duas linhas (tipografia gigante) */
  name: ["Rafael", "Schen"],

  role: {
    pt: "Designer & Desenvolvedor",
    en: "Designer & Developer"
  },
  location: { pt: "Brasil — Remoto", en: "Brazil — Remote" },

  summary: {
    pt: "Designer e desenvolvedor. Fundador da Kova Studios, onde une design editorial, interfaces digitais e código para criar experiências web claras, rápidas e com identidade própria.",
    en: "Designer and developer. Founder of Kova Studios, combining editorial design, digital interfaces and code to build web experiences that are clear, fast and distinctive."
  },

  /* ---- Coluna I: Educatio ---------------------------------------------- */
  education: [
    {
      years: "2023 — 2025",
      title: { pt: "Análise e Desenvolvimento de Sistemas", en: "Systems Analysis and Development" },
      institution: "Universidade Paulista — UNIP"
    },
    {
      years: "2019 — 2021",
      title: { pt: "Técnico em Mecatrônica", en: "Mechatronics Technician" },
      institution: "Etec Getúlio Vargas"
    }
  ],

  /* ---- Coluna I: Artes --------------------------------------------------
     Grupos de habilidades; cada item tem level de 0 a 100.
     Para criar um grupo novo, copie um bloco { group, items }.            */
  skills: [
    {
      group: { pt: "Programação", en: "Programming" },
      items: [
        { name: "Python", level: 95 },
        { name: "JavaScript", level: 80 },
        { name: "HTML & CSS", level: 90 },
        { name: "SQL", level: 70 }
      ]
    },
    {
      group: { pt: "Dados & Ferramentas", en: "Data & Tools" },
      items: [
        { name: "Power BI", level: 80 },
        { name: "Excel", level: 100 },
        { name: "Git & GitHub", level: 70 }
      ]
    },
    {
      group: { pt: "Design", en: "Design" },
      items: [
        { name: { pt: "UI / UX Design", en: "UI / UX Design" }, level: 85 },
        { name: "Figma", level: 65 },
        { name: { pt: "Identidade Visual", en: "Visual Identity" }, level: 80 }
      ]
    }
  ],

  /* ---- Coluna I: Linguae ----------------------------------------------- */
  languages: [
    { name: { pt: "Português", en: "Portuguese" }, level: { pt: "Nativo", en: "Native" } },
    { name: { pt: "Inglês", en: "English" }, level: { pt: "Avançado", en: "Advanced" } },
    { name: { pt: "Espanhol", en: "Spanish" }, level: { pt: "Intermediário", en: "Intermediate" } } // TODO
  ],

  /* ---- Coluna II: Experientia (mais recente primeiro) ------------------ */
  experience: [
    {
      start: "2026",
      end: null, // null = atual
      role: { pt: "Fundador & Designer", en: "Founder & Designer" },
      company: "Kova Studios",
      description: {
        pt: "Direção criativa, design de interfaces e desenvolvimento de sites e identidades visuais para marcas e projetos independentes.",
        en: "Creative direction, interface design and development of websites and visual identities for brands and independent projects."
      }
    },
    { // Out 2024 — Fev 2026
      start: "2024",
      end: "2026",
      role: { pt: "Analista Júnior — Compra de Contratos", en: "Junior Analyst — Contract Purchasing" },
      company: "GM Financial · Chevrolet",
      description: {
        pt: "Formalização na compra de contratos de financiamento: análise de documentos e dados cadastrais, identificação de fraudes e decisão com base na política de crédito.",
        en: "Formalization of financing contract purchases: reviewing documents and customer data, detecting fraud and deciding based on credit policy."
      }
    },
    { // Out 2023 — Out 2024
      start: "2023",
      end: "2024",
      role: { pt: "Estagiário em Risco", en: "Risk Intern" },
      company: "GM Financial · Chevrolet",
      description: {
        pt: "Apoio à análise de crédito e financeira da rede de concessionárias Chevrolet, relatórios de revisão de crédito e automação de processos manuais.",
        en: "Supported credit and financial analysis of the Chevrolet dealer network, credit review reports and automation of manual processes."
      }
    },
    { // Nov 2022 — Out 2023
      start: "2022",
      end: "2023",
      role: { pt: "Jovem Aprendiz", en: "Young Apprentice" },
      company: "GM Financial · Chevrolet",
      description: {
        pt: "Suporte ao fluxo de análise de crédito: análise de fichas Bacen na Neurotech, ajustes em documentação de compra e controle de planilhas.",
        en: "Supported the credit analysis flow: Bacen record checks in Neurotech, purchase documentation adjustments and spreadsheet control."
      }
    }
  ],

  /* ---- Coluna III: Studia ---------------------------------------------- */
  interests: [
    { pt: "Web Design", en: "Web Design" },
    { pt: "Desenvolvimento Web", en: "Web Development" },
    { pt: "Python", en: "Python" },
    { pt: "Inteligência Artificial", en: "Artificial Intelligence" },
    { pt: "Análise de Dados", en: "Data Analysis" },
    { pt: "Automação de Processos", en: "Process Automation" }
  ],

  /* ---- Coluna III: Contactus ------------------------------------------- */
  contacts: [
    { label: "E-mail",   value: "schen.rafael@gmail.com",  href: "mailto:schen.rafael@gmail.com" },
    { label: "LinkedIn", value: "/in/rafael-schen",        href: "https://www.linkedin.com/in/rafael-schen-3a5a07213/" },
    { label: "GitHub",   value: "@rafaelschen",            href: "https://github.com/rafaelschen" },
    { label: "WhatsApp", value: "+55 11 95073-4273",       href: "https://wa.me/5511950734273" }
  ],

  /* ---- Currículo em PDF (botão "Baixar CV") ----------------------------
     file = arquivo na pasta do site; name = nome com que ele é baixado.  */
  cv: {
    pt: { file: "cv.pdf",    name: "Rafael-Schen-Curriculo.pdf" },
    en: { file: "cv-en.pdf", name: "Rafael-Schen-Resume.pdf" }
  },

  /* ---- Textos de interface --------------------------------------------- */
  ui: {
    skip:        { pt: "Pular para o conteúdo", en: "Skip to content" },
    present:     { pt: "Atual", en: "Present" },
    cvDownload:  { pt: "Baixar CV", en: "Download CV" },
    langLabel:   { pt: "Idioma", en: "Language" },
    navLabel:    { pt: "Navegação principal", en: "Main navigation" },
    oooText: {
      pt: "Curadoria de projetos em andamento. Em breve, novos estudos de caso estarão disponíveis aqui.",
      en: "Project curation in progress. New case studies will be available here soon."
    },
    footer:      { pt: "Desenhado e desenvolvido por Rafael Schen.", en: "Designed and built by Rafael Schen." },
    backToTop:   { pt: "Voltar ao topo", en: "Back to top" }
  }
};
