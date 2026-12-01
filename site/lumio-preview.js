/* ==========================================================================
   LUMIO — Flagship Interactive & Motion Controller
   Zero-dependency ES6 · 60fps Canvas · Bilingual ES/EN · Dark/Light Sync
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==================== SAFE STORAGE HELPERS ==================== */
  function safeGet(key, fallback) {
    try {
      return window.localStorage.getItem(key) || fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage restrictions under file://
    }
  }

  /* ==================== BILINGUAL DICTIONARY (ES / EN) ==================== */
  const I18N = {
    es: {
      'nav.modules': 'Módulos',
      'nav.how': 'Cómo Funciona',
      'nav.capabilities': 'Capacidades',
      'nav.architecture': 'Arquitectura',
      'nav.cta': 'Abrir Studio',
      'hero.eyebrow': 'LUMIO AI STUDIO · OPEN-SOURCE LLMOps & AGENTIC WORKFLOWS',
      'hero.line1': 'Ilumina tus operaciones con',
      'hero.line2': 'agentes y flujos de IA',
      'hero.line3': 'listos para producción.',
      'hero.subtitle':
        'Diseña flujos visuales, conecta bases de conocimiento RAG con citas verificables y despliega agentes autónomos conectados a cualquier modelo LLM, sin fricción ni vendor lock-in.',
      'hero.ctaPrimary': 'Abrir Studio',
      'hero.ctaSecondary': 'Simular Pipeline',
      'metrics.m1': 'Módulos Integrados',
      'metrics.m2': 'Modelos LLM Compatibles',
      'metrics.m3': 'Despliegue en Producción',
      'metrics.m4': 'Open-Source y Self-Hosted',
      'modules.eyebrow': '01 · SUITE INTERACTIVA',
      'modules.title': 'Seis motores especializados. Un solo estudio visual.',
      'modules.desc':
        'Cambia entre cada módulo para inspeccionar la interfaz real de Lumio. Haz clic en cualquier captura para abrirla en alta resolución.',
      'modules.autoplayOn': 'Auto-avance: Activo',
      'modules.autoplayOff': 'Auto-avance: Pausado',
      'modules.expand': 'Ampliar HD',
      'modules.zoomHint': 'Clic para ampliar',
      'pipeline.eyebrow': '02 · MOTOR DE EJECUCIÓN EN VIVO',
      'pipeline.title': 'Cómo funciona Lumio en cada milisegundo.',
      'pipeline.desc':
        'Observa cómo viaja una solicitud real desde el evento de entrada hasta la ejecución autónoma y la entrega verificada en tu CRM o API.',
      'pipeline.ready': 'Listo para simular · 4 nodos conectados',
      'pipeline.running': 'Ejecutando flujo en tiempo real...',
      'pipeline.done': 'Ejecución completada con éxito · 0 errores',
      'pipeline.runBtn': 'Simular Ejecución',
      'pipeline.runningBtn': 'Ejecutando...',
      'pipeline.n1Title': 'Trigger / Input',
      'pipeline.n1Desc': 'Webhook, chat omnicanal o evento de negocio normalizado.',
      'pipeline.n2Title': 'RAG Knowledge',
      'pipeline.n2Desc': 'Búsqueda híbrida vectorial + BM25 con reranking y citas.',
      'pipeline.n3Title': 'AI Agent / LLM',
      'pipeline.n3Desc': 'Razonamiento multi-paso con herramientas en sandbox.',
      'pipeline.n4Title': 'CRM / API Output',
      'pipeline.n4Desc': 'Respuesta JSON estructurada, webhook y traza auditada.',
      'pipeline.consoleIdle':
        'Presiona "Simular Ejecución" para ver la traza de latencia paso a paso.',
      'bento.eyebrow': '03 · CAPACIDADES DE PRODUCCIÓN',
      'bento.title': 'Ingeniería de precisión para equipos que exigen control total.',
      'bento.desc':
        'Cada capa de Lumio está diseñada para pasar del prototipo a millones de ejecuciones con observabilidad, seguridad y libertad de infraestructura.',
      'bento.c1Title': 'LLMOps y Observabilidad en Tiempo Real',
      'bento.c1Desc':
        'Inspecciona cada prompt, consumo de tokens, latencia por nodo y tasa de acierto. Versiona flujos y ejecuta evaluaciones continuas sin salir del estudio.',
      'bento.c2Title': 'Multi-LLM sin Ataduras',
      'bento.c2Desc':
        'Orquesta OpenAI, Anthropic, Gemini, Llama, Mistral o modelos locales vía Ollama y vLLM con balanceo y fallback automático.',
      'bento.c3Title': 'Agentes en Sandbox (Go + Python)',
      'bento.c3Desc':
        'Ejecución aislada de código Python y Node en entornos seguros de alta velocidad para herramientas personalizadas y cálculos complejos.',
      'bento.c4Title': 'RAG Híbrido con Citas Exactas',
      'bento.c4Desc':
        'Ingesta PDFs, Notion, bases SQL y documentos corporativos con fragmentación inteligente, búsqueda híbrida y atribución exacta de fuente.',
      'bento.c5Title': 'API REST Instantánea y SDKs Nativos',
      'bento.c5Desc':
        'Cada flujo publicado expone endpoints REST con streaming SSE, autenticación por API Key y SDKs listos para Node.js, Python y PHP.',
      'arch.eyebrow': '04 · ARQUITECTURA SOBERANA',
      'arch.title': 'Despliega en tu nube, Docker o servidor privado en minutos.',
      'arch.desc':
        'Mantén el 100% de la soberanía sobre tus prompts, documentos y datos de clientes. Lumio escala horizontalmente desde un contenedor local hasta clusters empresariales.',
      'arch.li1': 'Docker Compose & Kubernetes Helm Charts listos para producción',
      'arch.li2': 'Control de acceso por roles (RBAC), auditoría y cifrado de credenciales',
      'arch.li3': 'Compatible con PostgreSQL, Redis, Qdrant, Weaviate y Milvus',
      'cta.eyebrow': 'LISTO PARA TRANSFORMAR TU OPERACIÓN',
      'cta.title': 'Construye tu primer agente de IA en producción hoy mismo.',
      'cta.desc':
        'Únete a los equipos de ingeniería y negocios que orquestan automatizaciones inteligentes con claridad, velocidad y control absoluto.',
      'cta.primary': 'Abrir Studio',
      'cta.secondary': 'Probar Simulador',
      'footer.tagline':
        'Plataforma open-source de orquestación de IA, agentes autónomos y flujos RAG de grado empresarial.',
      'footer.col1': 'Plataforma',
      'footer.col2': 'Ingeniería',
      'footer.rights': 'Todos los derechos reservados.',
      'footer.status': 'Todos los sistemas operativos',
      'studio.nav.overview': 'Apps & Overview',
      'studio.nav.workflow': 'Workflow Canvas',
      'studio.nav.chatflow': 'Chatflow Sandbox',
      'studio.nav.knowledge': 'Knowledge RAG',
      'studio.nav.logs': 'LLMOps Logs',
      'studio.status': 'Self-Hosted Demo · Ready',
      'studio.backLanding': 'Volver a Landing',
      'studio.kpi.apps': 'Apps Activas',
      'studio.kpi.runs': 'Ejecuciones (24h)',
      'studio.kpi.latency': 'Latencia Promedio',
      'studio.kpi.success': 'Tasa de Éxito',
      'studio.filter.all': 'Todos',
      'studio.newApp': 'Nueva App',
      'studio.wf.sub': 'Haz clic en cualquier nodo para editar su modelo, temperatura y prompt en vivo.',
      'studio.wf.run': 'Ejecutar Flujo',
      'studio.wf.running': 'Ejecutando...',
      'studio.wf.outputTitle': 'RESULTADO JSON EN VIVO',
      'studio.wf.inspector': 'INSPECTOR DE NODO',
      'studio.wf.model': 'Modelo LLM',
      'studio.wf.temp': 'Temperatura',
      'studio.wf.prompt': 'System Prompt / Configuración',
      'studio.wf.autosave': 'Cambios sincronizados automáticamente en el lienzo.',
      'studio.chat.title': 'Chatflow & Agent Sandbox',
      'studio.chat.sub': 'Prueba respuestas en tiempo real con citas verificables de tu base RAG y métricas de tokens.',
      'studio.chat.p1': '¿Cuál es el SLA de respuesta para planes empresariales?',
      'studio.chat.p2': 'Resume el proceso de calificación de leads en CRM',
      'studio.chat.p3': '¿Cómo desplegar Lumio en Docker con modelos locales?',
      'studio.chat.send': 'Enviar',
      'studio.rag.title': 'Bases de Conocimiento (RAG)',
      'studio.rag.sub': 'Índices vectoriales híbridos sincronizados y listos para citación exacta.',
      'studio.rag.kb1': 'Guías técnicas, API REST, SDKs Node/Python y despliegue Docker.',
      'studio.rag.kb2': 'Playbooks comerciales, manejo de objeciones, precios y propuestas B2B.',
      'studio.rag.kb3': 'Acuerdos SLA, escalamiento de tickets, reembolsos y seguridad RBAC.',
      'studio.rag.testTitle': 'Prueba de Recuperación Híbrida (Retrieval Test)',
      'studio.rag.testBtn': 'Probar Búsqueda',
      'studio.logs.title': 'LLMOps — Trazas de Ejecución en Vivo',
      'studio.logs.sub': 'Cada ejecución en Workflow Canvas o Chatflow Sandbox se registra automáticamente aquí.',
      'studio.logs.colTime': 'Timestamp',
      'studio.logs.colApp': 'App',
      'studio.logs.colModel': 'Modelo',
      'studio.logs.colLatency': 'Latencia',
      'studio.logs.colTokens': 'Tokens',
      'studio.logs.colStatus': 'Estado',
      'studio.modal.title': 'Crear Nueva App en Lumio',
      'studio.modal.name': 'Nombre de la App',
      'studio.modal.type': 'Tipo de Motor',
      'studio.modal.desc': 'Descripción',
      'studio.modal.submit': 'Crear y Abrir'
    },
    en: {
      'nav.modules': 'Modules',
      'nav.how': 'How It Works',
      'nav.capabilities': 'Capabilities',
      'nav.architecture': 'Architecture',
      'nav.cta': 'Launch Studio',
      'hero.eyebrow': 'LUMIO AI STUDIO · OPEN-SOURCE LLMOps & AGENTIC WORKFLOWS',
      'hero.line1': 'Illuminate your operations with',
      'hero.line2': 'production-ready AI',
      'hero.line3': 'agents and workflows.',
      'hero.subtitle':
        'Design visual workflows, connect verifiable RAG knowledge bases, and ship autonomous agents across any LLM model with zero vendor lock-in.',
      'hero.ctaPrimary': 'Launch Studio',
      'hero.ctaSecondary': 'Run Pipeline Sim',
      'metrics.m1': 'Integrated Modules',
      'metrics.m2': 'Supported LLM Models',
      'metrics.m3': 'Production Deployment',
      'metrics.m4': 'Open-Source & Self-Hosted',
      'modules.eyebrow': '01 · INTERACTIVE SUITE',
      'modules.title': 'Six specialized engines. One unified visual studio.',
      'modules.desc':
        'Switch between modules to inspect Lumio’s real interface. Click any capture to inspect it in full HD.',
      'modules.autoplayOn': 'Auto-advance: On',
      'modules.autoplayOff': 'Auto-advance: Paused',
      'modules.expand': 'Expand HD',
      'modules.zoomHint': 'Click to expand',
      'pipeline.eyebrow': '02 · LIVE EXECUTION ENGINE',
      'pipeline.title': 'How Lumio executes down to the millisecond.',
      'pipeline.desc':
        'Watch a live request travel from inbound trigger through hybrid retrieval and agent reasoning to verified CRM or API delivery.',
      'pipeline.ready': 'Ready to simulate · 4 connected nodes',
      'pipeline.running': 'Executing workflow in real time...',
      'pipeline.done': 'Execution completed successfully · 0 errors',
      'pipeline.runBtn': 'Run Simulation',
      'pipeline.runningBtn': 'Running...',
      'pipeline.n1Title': 'Trigger / Input',
      'pipeline.n1Desc': 'Webhook, omnichannel chat, or normalized business event.',
      'pipeline.n2Title': 'RAG Knowledge',
      'pipeline.n2Desc': 'Hybrid vector + BM25 retrieval with reranking and citations.',
      'pipeline.n3Title': 'AI Agent / LLM',
      'pipeline.n3Desc': 'Multi-step reasoning with sandboxed tool execution.',
      'pipeline.n4Title': 'CRM / API Output',
      'pipeline.n4Desc': 'Structured JSON payload, webhook push, and audited trace.',
      'pipeline.consoleIdle':
        'Press "Run Simulation" to inspect step-by-step latency telemetry.',
      'bento.eyebrow': '03 · PRODUCTION CAPABILITIES',
      'bento.title': 'Precision engineering for teams demanding full control.',
      'bento.desc':
        'Every layer of Lumio is engineered to scale from rapid prototype to millions of runs with observability, security, and infrastructure freedom.',
      'bento.c1Title': 'Real-Time LLMOps & Observability',
      'bento.c1Desc':
        'Inspect every prompt, token cost, per-node latency, and accuracy metric. Version workflows and run continuous evaluations right inside Studio.',
      'bento.c2Title': 'Model-Agnostic Multi-LLM',
      'bento.c2Desc':
        'Orchestrate OpenAI, Anthropic, Gemini, Llama, Mistral, or local models via Ollama and vLLM with routing and automatic fallbacks.',
      'bento.c3Title': 'Sandboxed Agents (Go + Python)',
      'bento.c3Desc':
        'Isolated, high-speed Python and Node execution sandboxes for custom tools, data transformations, and complex business logic.',
      'bento.c4Title': 'Hybrid RAG with Exact Citations',
      'bento.c4Desc':
        'Ingest PDFs, Notion, SQL databases, and enterprise docs with smart chunking, hybrid retrieval, and exact source attribution.',
      'bento.c5Title': 'Instant REST API & Native SDKs',
      'bento.c5Desc':
        'Every published workflow exposes SSE-streaming REST endpoints, API key auth, and ready-to-use Node.js, Python, and PHP SDKs.',
      'arch.eyebrow': '04 · SOVEREIGN ARCHITECTURE',
      'arch.title': 'Deploy on your cloud, Docker, or private servers in minutes.',
      'arch.desc':
        'Keep 100% ownership over your prompts, documents, and customer data. Lumio scales horizontally from a local container to enterprise clusters.',
      'arch.li1': 'Production-ready Docker Compose & Kubernetes Helm Charts',
      'arch.li2': 'Role-based access control (RBAC), audit trails, and encrypted secrets',
      'arch.li3': 'Compatible with PostgreSQL, Redis, Qdrant, Weaviate, and Milvus',
      'cta.eyebrow': 'READY TO TRANSFORM YOUR OPERATIONS',
      'cta.title': 'Ship your first production AI agent today.',
      'cta.desc':
        'Join engineering and operations teams orchestrating intelligent automation with clarity, speed, and absolute control.',
      'cta.primary': 'Launch Studio',
      'cta.secondary': 'Try Simulator',
      'footer.tagline':
        'Open-source AI orchestration platform for autonomous agents, visual workflows, and enterprise RAG.',
      'footer.col1': 'Platform',
      'footer.col2': 'Engineering',
      'footer.rights': 'All rights reserved.',
      'footer.status': 'All systems operational',
      'studio.nav.overview': 'Apps & Overview',
      'studio.nav.workflow': 'Workflow Canvas',
      'studio.nav.chatflow': 'Chatflow Sandbox',
      'studio.nav.knowledge': 'Knowledge RAG',
      'studio.nav.logs': 'LLMOps Logs',
      'studio.status': 'Self-Hosted Demo · Ready',
      'studio.backLanding': 'Back to Landing',
      'studio.kpi.apps': 'Active Apps',
      'studio.kpi.runs': 'Executions (24h)',
      'studio.kpi.latency': 'Avg Latency',
      'studio.kpi.success': 'Success Rate',
      'studio.filter.all': 'All',
      'studio.newApp': 'New App',
      'studio.wf.sub': 'Click any node to inspect and edit its model, temperature, and live prompt.',
      'studio.wf.run': 'Run Flow',
      'studio.wf.running': 'Running...',
      'studio.wf.outputTitle': 'LIVE JSON OUTPUT',
      'studio.wf.inspector': 'NODE INSPECTOR',
      'studio.wf.model': 'LLM Model',
      'studio.wf.temp': 'Temperature',
      'studio.wf.prompt': 'System Prompt / Config',
      'studio.wf.autosave': 'Changes synced automatically to canvas.',
      'studio.chat.title': 'Chatflow & Agent Sandbox',
      'studio.chat.sub': 'Test live responses with verifiable RAG citations, latency telemetry, and token counts.',
      'studio.chat.p1': 'What is the response SLA for enterprise plans?',
      'studio.chat.p2': 'Summarize the CRM lead qualification flow',
      'studio.chat.p3': 'How do I deploy Lumio on Docker with local LLMs?',
      'studio.chat.send': 'Send',
      'studio.rag.title': 'Knowledge Bases (RAG)',
      'studio.rag.sub': 'Synchronized hybrid vector indexes ready for verifiable source citations.',
      'studio.rag.kb1': 'Technical guides, REST API, Node/Python SDKs, and Docker deployment.',
      'studio.rag.kb2': 'Sales playbooks, objection handling, pricing, and B2B proposals.',
      'studio.rag.kb3': 'SLA agreements, ticket escalation, refunds, and RBAC security.',
      'studio.rag.testTitle': 'Hybrid Retrieval Test',
      'studio.rag.testBtn': 'Test Retrieval',
      'studio.logs.title': 'LLMOps — Live Execution Traces',
      'studio.logs.sub': 'Every run from Workflow Canvas or Chatflow Sandbox is logged automatically here.',
      'studio.logs.colTime': 'Timestamp',
      'studio.logs.colApp': 'App',
      'studio.logs.colModel': 'Model',
      'studio.logs.colLatency': 'Latency',
      'studio.logs.colTokens': 'Tokens',
      'studio.logs.colStatus': 'Status',
      'studio.modal.title': 'Create New Lumio App',
      'studio.modal.name': 'App Name',
      'studio.modal.type': 'Engine Type',
      'studio.modal.desc': 'Description',
      'studio.modal.submit': 'Create & Open'
    }
  };

  /* ==================== 6 MODULES DATA ==================== */
  const MODULES = {
    workflow: {
      shot: 'Workflow@2x.png',
      accent: 'violet',
      url: 'lumio.ai / studio / workflow',
      es: {
        badge: 'WORKFLOW STUDIO',
        title: 'Automatización visual sin fricción',
        desc: 'Conecta disparadores, ramas condicionales, llamadas HTTP y modelos LLM en un lienzo de alta precisión. Depura cada nodo en tiempo real y publica como API con un clic.',
        tags: ['Lienzo Drag & Drop', 'Ramas Condicionales', 'Webhooks & REST']
      },
      en: {
        badge: 'WORKFLOW STUDIO',
        title: 'Frictionless visual automation',
        desc: 'Connect triggers, conditional branches, HTTP requests, and LLM nodes on a precision canvas. Debug every node live and publish as an API in one click.',
        tags: ['Drag & Drop Canvas', 'Conditional Branching', 'Webhooks & REST']
      }
    },
    chatflow: {
      shot: 'Chatflow@2x.png',
      accent: 'indigo',
      url: 'lumio.ai / studio / chatflow',
      es: {
        badge: 'CHATFLOW ENGINE',
        title: 'Conversaciones con memoria y lógica de negocio',
        desc: 'Diseña experiencias conversacionales multi-turno con memoria persistente, detección de intención y consulta dinámica a tus sistemas internos.',
        tags: ['Memoria Contextual', 'Enrutamiento Dinámico', 'Streaming SSE']
      },
      en: {
        badge: 'CHATFLOW ENGINE',
        title: 'Conversations with memory & business logic',
        desc: 'Design multi-turn conversational flows with persistent memory, intent classification, and live queries against your internal systems.',
        tags: ['Contextual Memory', 'Dynamic Routing', 'SSE Streaming']
      }
    },
    chatbot: {
      shot: 'Chatbot@2x.png',
      accent: 'cyan',
      url: 'lumio.ai / studio / chatbot',
      es: {
        badge: 'OMNICHANNEL CHATBOT',
        title: 'Asistentes 24/7 listos para incrustar en segundos',
        desc: 'Publica asistentes entrenados con tu marca y base de conocimiento en tu sitio web, portal de clientes o aplicación móvil con un solo script embebible.',
        tags: ['Widget Embebible', 'Soporte 24/7', 'Respuestas Verificadas']
      },
      en: {
        badge: 'OMNICHANNEL CHATBOT',
        title: '24/7 assistants ready to embed in seconds',
        desc: 'Deploy brand-aligned assistants grounded in your knowledge base across your website, client portal, or mobile app with a single embed script.',
        tags: ['Embeddable Widget', '24/7 Support', 'Grounded Answers']
      }
    },
    agent: {
      shot: 'Agent@2x.png',
      accent: 'emerald',
      url: 'lumio.ai / studio / agent',
      es: {
        badge: 'AUTONOMOUS AGENTS',
        title: 'Agentes autónomos que razonan y actúan',
        desc: 'Equipa tus agentes con Function Calling, ReAct, búsqueda web y herramientas en sandbox para resolver tareas complejas de principio a fin.',
        tags: ['ReAct & Function Calling', 'Sandbox Go/Python', 'Traza en Vivo']
      },
      en: {
        badge: 'AUTONOMOUS AGENTS',
        title: 'Autonomous agents that reason and act',
        desc: 'Equip agents with Function Calling, ReAct reasoning, web search, and sandboxed tools to execute multi-step tasks end-to-end.',
        tags: ['ReAct & Function Calling', 'Go/Python Sandbox', 'Live Trace']
      }
    },
    pipeline: {
      shot: 'Pipeline@2x.png',
      accent: 'amber',
      url: 'lumio.ai / studio / rag-pipeline',
      es: {
        badge: 'HYBRID RAG PIPELINE',
        title: 'Tu conocimiento empresarial, citado con precisión',
        desc: 'Procesa PDFs, manuales y bases documentales con ETL visual, embeddings vectoriales, búsqueda híbrida y citas verificables en cada respuesta.',
        tags: ['ETL Documental', 'Búsqueda Híbrida + Rerank', 'Citas Exactas']
      },
      en: {
        badge: 'HYBRID RAG PIPELINE',
        title: 'Enterprise knowledge, cited with precision',
        desc: 'Ingest PDFs, manuals, and document repositories with visual ETL, vector embeddings, hybrid search, and verifiable source citations.',
        tags: ['Document ETL', 'Hybrid Search + Rerank', 'Exact Citations']
      }
    },
    textgen: {
      shot: 'TextGenerator@2x.png',
      accent: 'rose',
      url: 'lumio.ai / studio / text-generator',
      es: {
        badge: 'STRUCTURED GENERATION',
        title: 'Generación estructurada a escala empresarial',
        desc: 'Crea generadores de propuestas, reportes ejecutivos, resúmenes y contenido multicanal con plantillas tipadas y validación JSON automática.',
        tags: ['Salidas JSON Tipadas', 'Procesamiento Batch', 'Control de Tono']
      },
      en: {
        badge: 'STRUCTURED GENERATION',
        title: 'Structured generation at enterprise scale',
        desc: 'Build generators for proposals, executive briefings, summaries, and omnichannel content with typed templates and automatic JSON validation.',
        tags: ['Typed JSON Output', 'Batch Processing', 'Tone Guardrails']
      }
    }
  };

  const MODULE_ORDER = ['workflow', 'chatflow', 'chatbot', 'agent', 'pipeline', 'textgen'];

  /* ==================== GLOBAL STATE ==================== */
  const state = {
    lang: safeGet('lumio-lang', 'es') === 'en' ? 'en' : 'es',
    theme: safeGet('lumio-theme', 'dark') === 'light' ? 'light' : 'dark',
    activeModule: 'workflow',
    autoplay: !prefersReducedMotion,
    autoplayPausedByHover: false,
    simRunning: false
  };

  /* ==================== 1. PRELOADER INTRO ==================== */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    const counter = document.getElementById('preloader-counter');
    const barFill = document.getElementById('preloader-bar-fill');

    if (!preloader || prefersReducedMotion) {
      if (preloader) preloader.classList.add('is-done');
      document.body.classList.add('is-ready');
      return;
    }

    const duration = 640;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const pct = Math.round(eased * 100);

      if (counter) counter.textContent = pct + '%';
      if (barFill) barFill.style.width = pct + '%';

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setTimeout(function () {
          preloader.classList.add('is-done');
          document.body.classList.add('is-ready');
        }, 90);
      }
    }

    requestAnimationFrame(step);
  }

  /* ==================== 2. THEME (DARK / LIGHT) SYNC ==================== */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    safeSet('lumio-theme', theme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#07090F' : '#F8FAFC');
    }

    // Swap logos
    document.querySelectorAll('.theme-logo').forEach(function (img) {
      const target = theme === 'dark' ? img.dataset.logoDark : img.dataset.logoLight;
      if (target && img.getAttribute('src') !== target) {
        img.setAttribute('src', target);
      }
    });

    // Swap all theme-aware screenshots
    const folder = theme === 'dark' ? './screenshots/dark/' : './screenshots/light/';
    document.querySelectorAll('.theme-shot').forEach(function (img) {
      const shot = img.dataset.shot;
      if (shot) {
        img.setAttribute('src', folder + shot);
      }
    });

    // Sync lightbox image if open
    const lbImg = document.getElementById('lightbox-image');
    const activeMod = MODULES[state.activeModule];
    if (lbImg && activeMod) {
      lbImg.setAttribute('src', folder + activeMod.shot);
    }
  }

  function initThemeToggle() {
    applyTheme(state.theme);
    [document.getElementById('theme-toggle'), document.getElementById('studio-theme-toggle')].forEach(function (btn) {
      if (btn) {
        btn.addEventListener('click', function () {
          applyTheme(state.theme === 'dark' ? 'light' : 'dark');
        });
      }
    });
  }

  /* ==================== 3. BILINGUAL ES / EN ENGINE ==================== */
  let studioOnLangChange = null;

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.setAttribute('lang', lang);
    safeSet('lumio-lang', lang);

    const dict = I18N[lang] || I18N.es;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    const langLabel = document.getElementById('lang-toggle-label');
    if (langLabel) langLabel.textContent = lang.toUpperCase();
    document.querySelectorAll('.lang-sync-label').forEach(function (el) {
      el.textContent = lang.toUpperCase();
    });

    updateAutoplayLabel();
    renderModuleContent(state.activeModule, false);

    // Update pipeline status text if idle
    if (!state.simRunning) {
      const statusText = document.getElementById('sim-status-text');
      const runLabel = document.getElementById('run-sim-label');
      if (statusText) statusText.textContent = dict['pipeline.ready'];
      if (runLabel) runLabel.textContent = dict['pipeline.runBtn'];
    }

    if (typeof studioOnLangChange === 'function') {
      studioOnLangChange();
    }
  }

  function initLanguageToggle() {
    applyLanguage(state.lang);
    [document.getElementById('lang-toggle'), document.getElementById('studio-lang-toggle')].forEach(function (btn) {
      if (btn) {
        btn.addEventListener('click', function () {
          applyLanguage(state.lang === 'es' ? 'en' : 'es');
        });
      }
    });
  }

  /* ==================== 4. SCROLL PROGRESS & STICKY NAVBAR & DRAWER ==================== */
  function initNavigation() {
    const progressBar = document.getElementById('scroll-progress-bar');
    const navbar = document.getElementById('navbar');

    function onScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      if (progressBar) progressBar.style.width = pct + '%';
      if (navbar) navbar.classList.toggle('is-scrolled', scrollTop > 16);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Mobile drawer
    const menuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    const closeBtn = document.getElementById('mobile-menu-close');
    const backdrop = document.getElementById('mobile-drawer-backdrop');

    function setDrawer(open) {
      if (!drawer || !menuBtn) return;
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('is-locked', open);
    }

    if (menuBtn) {
      menuBtn.addEventListener('click', function () {
        const isOpen = drawer && drawer.classList.contains('is-open');
        setDrawer(!isOpen);
      });
    }
    if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
    if (backdrop) backdrop.addEventListener('click', function () { setDrawer(false); });

    document.querySelectorAll('.mobile-drawer__link, .mobile-drawer__cta').forEach(function (link) {
      link.addEventListener('click', function () { setDrawer(false); });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        setDrawer(false);
      }
    });
  }

  /* ==================== 5. 60FPS AMBIENT LUMINOUS CANVAS ==================== */
  function initAmbientCanvas() {
    if (prefersReducedMotion) return;
    const canvas = document.getElementById('lumio-ambient');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];
    let rafId = null;
    const mouse = { x: -9999, y: -9999, active: false };

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 22 : width < 1024 ? 36 : 52;
      nodes = Array.from({ length: count }, function () {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          r: 1.4 + Math.random() * 1.9,
          hue: Math.random() < 0.34 ? '124, 92, 255' : Math.random() < 0.67 ? '79, 141, 255' : '34, 211, 238'
        };
      });
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener(
      'pointermove',
      function (e) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
      },
      { passive: true }
    );
    window.addEventListener('pointerleave', function () {
      mouse.active = false;
    });

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isLight = state.theme === 'light';
      const maxDist = width < 640 ? 115 : 155;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Subtle mouse attraction
        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 190 && dist > 1) {
            n.x += (dx / dist) * 0.35;
            n.y += (dy / dist) * 0.35;
          }
        }

        // Connections
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isLight ? 0.16 : 0.22);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = 'rgba(' + n.hue + ',' + alpha.toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Node dot
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + n.hue + ',' + (isLight ? 0.55 : 0.78) + ')';
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(draw);
      }
    });

    resize();
    rafId = requestAnimationFrame(draw);
  }

  /* ==================== 6. HERO TILT + PARALLAX CHIPS + COUNT-UP ==================== */
  function initHeroMotion() {
    if (prefersReducedMotion) return;
    const stage = document.querySelector('.hero__stage');
    const frame = document.getElementById('hero-tilt-frame');
    const chips = document.querySelectorAll('.telemetry-chip[data-parallax]');

    if (stage && frame && window.matchMedia('(pointer: fine)').matches) {
      stage.addEventListener('pointermove', function (e) {
        const rect = stage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        frame.style.transform =
          'rotateX(' + (-ny * 5.5).toFixed(2) + 'deg) rotateY(' + (nx * 6.5).toFixed(2) + 'deg)';

        chips.forEach(function (chip) {
          const factor = parseFloat(chip.getAttribute('data-parallax') || '12');
          chip.style.transform =
            'translate3d(' + (nx * factor).toFixed(1) + 'px,' + (ny * factor).toFixed(1) + 'px, 0)';
        });
      });

      stage.addEventListener('pointerleave', function () {
        frame.style.transform = 'rotateX(0deg) rotateY(0deg)';
        chips.forEach(function (chip) {
          chip.style.transform = '';
        });
      });
    }
  }

  function animateCountUps() {
    const counters = document.querySelectorAll('.count-up');
    if (!counters.length) return;

    function runCounter(el) {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';

      const target = parseInt(el.dataset.target || '0', 10);
      const suffix = el.dataset.suffix || '';
      if (prefersReducedMotion) {
        el.textContent = target + suffix;
        return;
      }

      const duration = 1100;
      const start = performance.now();

      function tick(now) {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = target + suffix;
        }
      }
      requestAnimationFrame(tick);
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              runCounter(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      counters.forEach(function (c) { obs.observe(c); });
    } else {
      counters.forEach(runCounter);
    }
  }

  /* ==================== 7. INTERACTIVE 6-MODULE SHOWCASE + LIGHTBOX ==================== */
  let progressAnimFrame = null;
  let progressStart = 0;
  const AUTOPLAY_DURATION = 5200;

  function moveTabSlider(activeBtn) {
    const slider = document.getElementById('module-tabs-slider');
    if (!slider || !activeBtn) return;
    slider.style.width = activeBtn.offsetWidth + 'px';
    slider.style.transform = 'translateX(' + (activeBtn.offsetLeft - 5) + 'px)';
  }

  function updateAutoplayLabel() {
    const toggle = document.getElementById('autoplay-toggle');
    const label = document.getElementById('autoplay-label');
    const dict = I18N[state.lang] || I18N.es;
    if (toggle) {
      toggle.classList.toggle('is-playing', state.autoplay);
      toggle.setAttribute('aria-pressed', String(state.autoplay));
    }
    if (label) {
      label.textContent = state.autoplay ? dict['modules.autoplayOn'] : dict['modules.autoplayOff'];
    }
  }

  function renderModuleContent(moduleKey, animateImage) {
    const mod = MODULES[moduleKey];
    if (!mod) return;
    state.activeModule = moduleKey;

    const copy = mod[state.lang] || mod.es;
    const stage = document.getElementById('showcase-stage');
    const badge = document.getElementById('module-badge');
    const title = document.getElementById('module-title');
    const desc = document.getElementById('module-desc');
    const tags = document.getElementById('module-tags');
    const url = document.getElementById('module-url');
    const img = document.getElementById('showcase-image');

    if (stage) stage.setAttribute('data-accent', mod.accent);
    if (badge) badge.textContent = copy.badge;
    if (title) title.textContent = copy.title;
    if (desc) desc.textContent = copy.desc;
    if (url) url.textContent = mod.url;

    if (tags) {
      tags.innerHTML = copy.tags
        .map(function (t) {
          return '<span class="proof-tag">' + t + '</span>';
        })
        .join('');
    }

    // Update tabs active state
    const tabs = document.querySelectorAll('.module-tab');
    tabs.forEach(function (tab) {
      const isMatch = tab.dataset.module === moduleKey;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
      if (isMatch) {
        moveTabSlider(tab);
      }
    });

    // Update image with cross-fade
    if (img) {
      const folder = state.theme === 'dark' ? './screenshots/dark/' : './screenshots/light/';
      const nextSrc = folder + mod.shot;
      img.dataset.shot = mod.shot;
      img.alt = 'Lumio ' + copy.badge;

      if (animateImage && !prefersReducedMotion && img.getAttribute('src') !== nextSrc) {
        img.classList.add('is-swapping');
        setTimeout(function () {
          img.setAttribute('src', nextSrc);
          img.classList.remove('is-swapping');
        }, 160);
      } else {
        img.setAttribute('src', nextSrc);
      }
    }
  }

  function startAutoplayLoop() {
    if (progressAnimFrame) cancelAnimationFrame(progressAnimFrame);
    const fill = document.getElementById('showcase-progress-fill');
    progressStart = performance.now();

    function tick(now) {
      if (!state.autoplay || state.autoplayPausedByHover) {
        progressStart = now;
        if (fill && !state.autoplay) fill.style.width = '0%';
        progressAnimFrame = requestAnimationFrame(tick);
        return;
      }

      const elapsed = now - progressStart;
      const pct = Math.min((elapsed / AUTOPLAY_DURATION) * 100, 100);
      if (fill) fill.style.width = pct + '%';

      if (elapsed >= AUTOPLAY_DURATION) {
        const idx = MODULE_ORDER.indexOf(state.activeModule);
        const nextKey = MODULE_ORDER[(idx + 1) % MODULE_ORDER.length];
        renderModuleContent(nextKey, true);
        progressStart = now;
      }

      progressAnimFrame = requestAnimationFrame(tick);
    }

    progressAnimFrame = requestAnimationFrame(tick);
  }

  function initShowcase() {
    const tabs = document.querySelectorAll('.module-tab');
    const stage = document.getElementById('showcase-stage');
    const autoplayBtn = document.getElementById('autoplay-toggle');

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        renderModuleContent(tab.dataset.module, true);
        progressStart = performance.now();
      });
    });

    if (autoplayBtn) {
      autoplayBtn.addEventListener('click', function () {
        state.autoplay = !state.autoplay;
        progressStart = performance.now();
        updateAutoplayLabel();
      });
    }

    if (stage) {
      stage.addEventListener('pointerenter', function () {
        state.autoplayPausedByHover = true;
      });
      stage.addEventListener('pointerleave', function () {
        state.autoplayPausedByHover = false;
        progressStart = performance.now();
      });
    }

    window.addEventListener('resize', function () {
      const activeTab = document.querySelector('.module-tab.is-active');
      if (activeTab) moveTabSlider(activeTab);
    });

    // Lightbox modal
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-image');
    const lbTitle = document.getElementById('lightbox-title');
    const lbClose = document.getElementById('lightbox-close');
    const lbBackdrop = document.getElementById('lightbox-backdrop');
    const openBtn = document.getElementById('open-lightbox-btn');
    const imgTrigger = document.getElementById('showcase-img-trigger');

    function openLightbox() {
      const mod = MODULES[state.activeModule];
      if (!lightbox || !mod) return;
      const folder = state.theme === 'dark' ? './screenshots/dark/' : './screenshots/light/';
      const copy = mod[state.lang] || mod.es;
      if (lbImg) {
        lbImg.setAttribute('src', folder + mod.shot);
        lbImg.alt = copy.title;
      }
      if (lbTitle) lbTitle.textContent = 'LUMIO · ' + copy.badge + ' — ' + copy.title;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');
      state.autoplayPausedByHover = true;
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-locked');
      state.autoplayPausedByHover = false;
      progressStart = performance.now();
    }

    if (openBtn) openBtn.addEventListener('click', openLightbox);
    if (imgTrigger) imgTrigger.addEventListener('click', openLightbox);
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });

    renderModuleContent('workflow', false);
    updateAutoplayLabel();
    if (!prefersReducedMotion) {
      startAutoplayLoop();
    }
  }

  /* ==================== 8. LIVE ANIMATED PIPELINE SIMULATOR ==================== */
  function initPipelineSimulator() {
    const runBtn = document.getElementById('run-sim-btn');
    const runLabel = document.getElementById('run-sim-label');
    const statusLed = document.getElementById('sim-status-led');
    const statusText = document.getElementById('sim-status-text');
    const logsContainer = document.getElementById('sim-logs');
    const totalEl = document.getElementById('sim-total-time');

    if (!runBtn || !logsContainer) return;

    const STEPS = [
      {
        latency: 14,
        es: '[Trigger] Webhook POST /v1/workflows/run recibido y validado (schema OK)',
        en: '[Trigger] Webhook POST /v1/workflows/run received & validated (schema OK)'
      },
      {
        latency: 68,
        es: '[RAG Knowledge] 4 fragmentos recuperados vía búsqueda híbrida (score 0.94 · 2 citas)',
        en: '[RAG Knowledge] 4 chunks retrieved via hybrid search (score 0.94 · 2 citations)'
      },
      {
        latency: 214,
        es: '[AI Agent] Razonamiento multi-paso + sandbox Python ejecutado (Claude/GPT fallback ready)',
        en: '[AI Agent] Multi-step reasoning + Python sandbox executed (Claude/GPT fallback ready)'
      },
      {
        latency: 34,
        es: '[CRM / API] Payload JSON enviado al CRM · HTTP 200 OK · Traza guardada en LLMOps',
        en: '[CRM / API] Structured JSON pushed to CRM · HTTP 200 OK · Trace logged to LLMOps'
      }
    ];

    function appendLog(ts, msg, lat) {
      const line = document.createElement('div');
      line.className = 'log-line';
      line.innerHTML =
        '<span class="log-line__ts">[' +
        ts +
        ']</span>' +
        '<span class="log-line__msg">' +
        msg +
        '</span>' +
        '<span class="log-line__badge">+' +
        lat +
        'ms</span>';
      logsContainer.appendChild(line);
    }

    function runSimulation() {
      if (state.simRunning) return;
      state.simRunning = true;

      const dict = I18N[state.lang] || I18N.es;
      const nodes = [0, 1, 2, 3].map(function (i) {
        return document.getElementById('pipe-node-' + i);
      });

      nodes.forEach(function (n) {
        if (n) n.classList.remove('is-active', 'is-done');
      });

      logsContainer.innerHTML = '';
      if (statusLed) {
        statusLed.classList.remove('is-done');
        statusLed.classList.add('is-running');
      }
      if (statusText) statusText.textContent = dict['pipeline.running'];
      if (runLabel) runLabel.textContent = dict['pipeline.runningBtn'];
      runBtn.disabled = true;

      let cumulative = 0;

      STEPS.forEach(function (step, idx) {
        const delay = prefersReducedMotion ? idx * 80 : idx * 620;
        setTimeout(function () {
          if (idx > 0 && nodes[idx - 1]) {
            nodes[idx - 1].classList.remove('is-active');
            nodes[idx - 1].classList.add('is-done');
          }
          if (nodes[idx]) {
            nodes[idx].classList.add('is-active');
          }

          cumulative += step.latency;
          const ts = '00:00.' + String(cumulative).padStart(3, '0');
          appendLog(ts, step[state.lang] || step.es, step.latency);
          if (totalEl) totalEl.textContent = 'TOTAL: ' + cumulative + 'ms';

          if (idx === STEPS.length - 1) {
            setTimeout(function () {
              if (nodes[idx]) {
                nodes[idx].classList.remove('is-active');
                nodes[idx].classList.add('is-done');
              }
              if (statusLed) {
                statusLed.classList.remove('is-running');
                statusLed.classList.add('is-done');
              }
              const latestDict = I18N[state.lang] || I18N.es;
              if (statusText) statusText.textContent = latestDict['pipeline.done'];
              if (runLabel) runLabel.textContent = latestDict['pipeline.runBtn'];
              runBtn.disabled = false;
              state.simRunning = false;
            }, prefersReducedMotion ? 100 : 480);
          }
        }, delay);
      });
    }

    runBtn.addEventListener('click', runSimulation);
  }

  /* ==================== 9. SCROLL REVEALS & SPOTLIGHT CARDS ==================== */
  function initRevealsAndSpotlight() {
    const revealEls = document.querySelectorAll('[data-reveal]');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    } else {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    }

    // Pointer-tracking radial spotlight border glow
    document.querySelectorAll('.spotlight-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', e.clientX - rect.left + 'px');
        card.style.setProperty('--mouse-y', e.clientY - rect.top + 'px');
      });
    });
  }

  /* ==================== 10. INTERACTIVE LUMIO STUDIO DASHBOARD ==================== */
  function initStudioDashboard() {
    const studioEl = document.getElementById('lumio-studio');
    if (!studioEl) return;

    const studioState = {
      isOpen: false,
      activeTab: 'overview',
      activeFilter: 'all',
      searchQuery: '',
      runs24h: 14820,
      selectedNode: 'trigger',
      wfRunning: false,
      activeAppName: 'Support Triage Workflow',
      apps: [
        {
          id: 'app-1',
          name: 'Support Triage Workflow',
          type: 'Workflow',
          model: 'GPT-4o',
          runs: '4,920',
          targetView: 'workflow',
          es: 'Clasifica tickets entrantes, consulta SLA en RAG y asigna prioridad automáticamente en tu CRM.',
          en: 'Classifies inbound tickets, queries SLA docs via RAG, and routes priority directly into your CRM.'
        },
        {
          id: 'app-2',
          name: 'Lead Qualification Chatflow',
          type: 'Chatflow',
          model: 'Claude 3.7 Sonnet',
          runs: '3,640',
          targetView: 'chatflow',
          es: 'Califica prospectos 24/7 con memoria contextual, agenda reuniones y sincroniza oportunidades.',
          en: 'Qualifies leads 24/7 with contextual memory, books appointments, and syncs pipeline opportunities.'
        },
        {
          id: 'app-3',
          name: 'Autonomous Ops Agent',
          type: 'Agent',
          model: 'Claude 3.7 Sonnet',
          runs: '2,180',
          targetView: 'chatflow',
          es: 'Agente autónomo con herramientas en sandbox Go/Python para auditorías y reportes ejecutivos.',
          en: 'Autonomous agent equipped with Go/Python sandbox tools for audits and executive reporting.'
        },
        {
          id: 'app-4',
          name: 'Enterprise RAG Copilot',
          type: 'RAG',
          model: 'Llama 3.3 70B',
          runs: '1,910',
          targetView: 'knowledge',
          es: 'Asistente interno sobre manuales, contratos y políticas con citas exactas por página.',
          en: 'Internal copilot grounded in manuals, contracts, and policies with exact page-level citations.'
        },
        {
          id: 'app-5',
          name: 'Invoice & Contract Extractor',
          type: 'Workflow',
          model: 'GPT-4o',
          runs: '1,340',
          targetView: 'workflow',
          es: 'Extrae campos estructurados JSON de PDFs comerciales y valida totales antes de enviar al ERP.',
          en: 'Extracts typed JSON fields from commercial PDFs and validates totals before pushing to ERP.'
        },
        {
          id: 'app-6',
          name: 'Omnichannel FAQ Bot',
          type: 'Chatflow',
          model: 'Gemini 2.5 Pro',
          runs: '830',
          targetView: 'chatflow',
          es: 'Asistente embebible web/WhatsApp con respuestas verificadas y escalamiento a humano.',
          en: 'Embeddable web/WhatsApp assistant with grounded answers and seamless human handoff.'
        }
      ],
      nodes: {
        trigger: {
          title: 'Webhook / Inbound Event',
          model: 'GPT-4o',
          temp: '0.2',
          prompt: 'POST /v1/triage\nValidate JSON payload: { customer_id, channel, message, priority_hint }'
        },
        rag: {
          title: 'RAG Knowledge Retriever',
          model: 'GPT-4o',
          temp: '0.1',
          prompt: 'Index: [Politicas_SLA, Manual_Comercial]\nMode: Hybrid (Vector + BM25)\nTop-K: 4 · Rerank: enabled'
        },
        llm: {
          title: 'LLM Reasoning Engine',
          model: 'GPT-4o',
          temp: '0.2',
          prompt: 'Eres el motor de orquestación de Lumio. Clasifica la solicitud, cita las fuentes RAG exactas y devuelve JSON válido con { intent, urgency, reply, citations }.'
        },
        action: {
          title: 'CRM / Webhook Output',
          model: 'GPT-4o',
          temp: '0.0',
          prompt: 'POST https://api.crm.company/v2/tickets\nHeaders: Authorization: Bearer {{env.CRM_KEY}}\nRetry: 3x exponential backoff'
        }
      },
      logs: [
        { time: '18:38:12', app: 'Support Triage Workflow', model: 'GPT-4o', latency: '342ms', tokens: '518', status: '200 OK' },
        { time: '18:36:49', app: 'Lead Qualification Chatflow', model: 'Claude 3.7 Sonnet', latency: '410ms', tokens: '642', status: '200 OK' },
        { time: '18:34:05', app: 'Enterprise RAG Copilot', model: 'Llama 3.3 70B', latency: '295ms', tokens: '488', status: '200 OK' },
        { time: '18:31:22', app: 'Invoice & Contract Extractor', model: 'GPT-4o', latency: '520ms', tokens: '912', status: '200 OK' }
      ]
    };

    const topbarTitle = document.getElementById('studio-topbar-title');
    const activeAppPill = document.getElementById('studio-active-app-pill');
    const wfAppTitle = document.getElementById('wf-current-app-title');
    const appsGrid = document.getElementById('studio-apps-grid');
    const logsTbody = document.getElementById('studio-logs-tbody');
    const logsCount = document.getElementById('studio-logs-count');
    const kpiApps = document.getElementById('kpi-active-apps');
    const kpiRuns = document.getElementById('kpi-runs-24h');

    function nowTimestamp() {
      const d = new Date();
      return [d.getHours(), d.getMinutes(), d.getSeconds()]
        .map(function (n) { return String(n).padStart(2, '0'); })
        .join(':');
    }

    function openStudio(defaultTab) {
      studioState.isOpen = true;
      studioEl.classList.add('is-open');
      studioEl.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-studio-open');
      if (defaultTab) switchStudioTab(defaultTab);
      if (window.location.hash !== '#studio') {
        try {
          window.history.replaceState(null, '', '#studio');
        } catch (_) {
          // Ignore under restricted origins
        }
      }
    }

    function closeStudio() {
      studioState.isOpen = false;
      studioEl.classList.remove('is-open', 'is-sidebar-open');
      studioEl.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-studio-open');
      if (window.location.hash === '#studio') {
        try {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        } catch (_) {
          // Ignore
        }
      }
    }

    function switchStudioTab(tabKey) {
      studioState.activeTab = tabKey;
      studioEl.classList.remove('is-sidebar-open');

      document.querySelectorAll('.studio-nav__item').forEach(function (btn) {
        const match = btn.dataset.studioTab === tabKey;
        btn.classList.toggle('is-active', match);
        btn.setAttribute('aria-selected', String(match));
      });

      document.querySelectorAll('.studio-view').forEach(function (view) {
        view.classList.toggle('is-active', view.dataset.studioView === tabKey);
      });

      const dict = I18N[state.lang] || I18N.es;
      const titleKey = 'studio.nav.' + tabKey;
      if (topbarTitle && dict[titleKey]) {
        topbarTitle.textContent = dict[titleKey];
      }
    }

    function renderApps() {
      if (!appsGrid) return;
      const q = studioState.searchQuery.trim().toLowerCase();
      const filtered = studioState.apps.filter(function (app) {
        const matchesType = studioState.activeFilter === 'all' || app.type === studioState.activeFilter;
        const desc = (app[state.lang] || app.es).toLowerCase();
        const matchesQuery = !q || app.name.toLowerCase().includes(q) || desc.includes(q) || app.type.toLowerCase().includes(q);
        return matchesType && matchesQuery;
      });

      const openCta = state.lang === 'en' ? 'Open →' : 'Abrir →';
      appsGrid.innerHTML = filtered
        .map(function (app) {
          const desc = app[state.lang] || app.es;
          return (
            '<button type="button" class="app-card" data-open-app="' + app.id + '">' +
            '<div class="app-card__top">' +
            '<span class="app-type-badge app-type-badge--' + app.type + '">' + app.type + '</span>' +
            '<span class="app-card__model">' + app.model + '</span>' +
            '</div>' +
            '<h3>' + app.name + '</h3>' +
            '<p>' + desc + '</p>' +
            '<div class="app-card__foot"><span>' + app.runs + ' runs</span><span class="app-card__cta">' + openCta + '</span></div>' +
            '</button>'
          );
        })
        .join('');

      if (kpiApps) kpiApps.textContent = String(studioState.apps.length);
      if (kpiRuns) kpiRuns.textContent = studioState.runs24h.toLocaleString('en-US');

      appsGrid.querySelectorAll('[data-open-app]').forEach(function (card) {
        card.addEventListener('click', function () {
          const app = studioState.apps.find(function (a) { return a.id === card.dataset.openApp; });
          if (!app) return;
          studioState.activeAppName = app.name;
          if (activeAppPill) activeAppPill.textContent = app.name;
          if (wfAppTitle) wfAppTitle.textContent = app.name;
          switchStudioTab(app.targetView || 'workflow');
        });
      });
    }

    function renderLogs(highlightFirst) {
      if (!logsTbody) return;
      logsTbody.innerHTML = studioState.logs
        .map(function (row, idx) {
          return (
            '<tr class="' + (highlightFirst && idx === 0 ? 'is-new' : '') + '">' +
            '<td>' + row.time + '</td>' +
            '<td>' + row.app + '</td>' +
            '<td>' + row.model + '</td>' +
            '<td>' + row.latency + '</td>' +
            '<td>' + row.tokens + '</td>' +
            '<td><span class="status-ok-pill">' + row.status + '</span></td>' +
            '</tr>'
          );
        })
        .join('');
      if (logsCount) logsCount.textContent = String(studioState.logs.length);
    }

    function addLogEntry(appName, model, latency, tokens) {
      studioState.runs24h += 1;
      if (kpiRuns) kpiRuns.textContent = studioState.runs24h.toLocaleString('en-US');
      studioState.logs.unshift({
        time: nowTimestamp(),
        app: appName,
        model: model,
        latency: latency,
        tokens: String(tokens),
        status: '200 OK'
      });
      if (studioState.logs.length > 20) studioState.logs.pop();
      renderLogs(true);
    }

    // Wire open/close Studio triggers
    document.querySelectorAll('[data-open-studio]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        openStudio('overview');
      });
    });

    document.querySelectorAll('[data-close-studio]').forEach(function (btn) {
      btn.addEventListener('click', closeStudio);
    });

    const brandHome = document.getElementById('studio-brand-home');
    if (brandHome) brandHome.addEventListener('click', closeStudio);

    // Mobile sidebar controls
    const sbOpen = document.getElementById('studio-sidebar-open');
    const sbClose = document.getElementById('studio-sidebar-close');
    const sbBackdrop = document.getElementById('studio-sidebar-backdrop');
    if (sbOpen) sbOpen.addEventListener('click', function () { studioEl.classList.add('is-sidebar-open'); });
    if (sbClose) sbClose.addEventListener('click', function () { studioEl.classList.remove('is-sidebar-open'); });
    if (sbBackdrop) sbBackdrop.addEventListener('click', function () { studioEl.classList.remove('is-sidebar-open'); });

    // Studio tabs
    document.querySelectorAll('.studio-nav__item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchStudioTab(btn.dataset.studioTab);
      });
    });

    // Overview search & filters
    const searchInput = document.getElementById('studio-app-search');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        studioState.searchQuery = searchInput.value;
        renderApps();
      });
    }

    document.querySelectorAll('#studio-app-filters .filter-pill').forEach(function (pill) {
      pill.addEventListener('click', function () {
        studioState.activeFilter = pill.dataset.filter || 'all';
        document.querySelectorAll('#studio-app-filters .filter-pill').forEach(function (p) {
          p.classList.toggle('is-active', p === pill);
        });
        renderApps();
      });
    });

    // New App Modal
    const newAppModal = document.getElementById('new-app-modal');
    const openNewAppBtn = document.getElementById('open-new-app-btn');
    const closeNewAppBtn = document.getElementById('new-app-close');
    const newAppBackdrop = document.getElementById('new-app-backdrop');
    const newAppForm = document.getElementById('new-app-form');

    function setNewAppModal(open) {
      if (!newAppModal) return;
      newAppModal.classList.toggle('is-open', open);
      newAppModal.setAttribute('aria-hidden', String(!open));
    }

    if (openNewAppBtn) openNewAppBtn.addEventListener('click', function () { setNewAppModal(true); });
    if (closeNewAppBtn) closeNewAppBtn.addEventListener('click', function () { setNewAppModal(false); });
    if (newAppBackdrop) newAppBackdrop.addEventListener('click', function () { setNewAppModal(false); });

    if (newAppForm) {
      newAppForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const nameEl = document.getElementById('new-app-name');
        const typeEl = document.getElementById('new-app-type');
        const descEl = document.getElementById('new-app-desc');
        const name = (nameEl && nameEl.value.trim()) || 'Custom AI App';
        const type = (typeEl && typeEl.value) || 'Workflow';
        const desc = (descEl && descEl.value.trim()) || 'Custom Lumio orchestration pipeline.';
        const targetView = type === 'Chatflow' || type === 'Agent' ? 'chatflow' : type === 'RAG' ? 'knowledge' : 'workflow';

        studioState.apps.unshift({
          id: 'app-' + Date.now(),
          name: name,
          type: type,
          model: 'GPT-4o',
          runs: '0',
          targetView: targetView,
          es: desc,
          en: desc
        });
        studioState.activeAppName = name;
        if (activeAppPill) activeAppPill.textContent = name;
        if (wfAppTitle) wfAppTitle.textContent = name;
        renderApps();
        newAppForm.reset();
        setNewAppModal(false);
        switchStudioTab(targetView);
      });
    }

    // Workflow Canvas Inspector & Execution
    const inspTitle = document.getElementById('inspector-node-title');
    const inspModel = document.getElementById('inspector-model');
    const inspTemp = document.getElementById('inspector-temp');
    const inspTempVal = document.getElementById('inspector-temp-val');
    const inspPrompt = document.getElementById('inspector-prompt');
    const wfLlmSummary = document.getElementById('wf-llm-summary');

    function selectWorkflowNode(nodeKey) {
      const cfg = studioState.nodes[nodeKey];
      if (!cfg) return;
      studioState.selectedNode = nodeKey;

      document.querySelectorAll('.wf-node').forEach(function (n) {
        n.classList.toggle('is-selected', n.dataset.wfNode === nodeKey);
      });
      if (inspTitle) inspTitle.textContent = cfg.title;
      if (inspModel) inspModel.value = cfg.model;
      if (inspTemp) inspTemp.value = cfg.temp;
      if (inspTempVal) inspTempVal.textContent = cfg.temp;
      if (inspPrompt) inspPrompt.value = cfg.prompt;
    }

    document.querySelectorAll('.wf-node').forEach(function (nodeBtn) {
      nodeBtn.addEventListener('click', function () {
        selectWorkflowNode(nodeBtn.dataset.wfNode);
      });
    });

    function syncInspectorToNode() {
      const cfg = studioState.nodes[studioState.selectedNode];
      if (!cfg) return;
      if (inspModel) cfg.model = inspModel.value;
      if (inspTemp) {
        cfg.temp = inspTemp.value;
        if (inspTempVal) inspTempVal.textContent = cfg.temp;
      }
      if (inspPrompt) cfg.prompt = inspPrompt.value;
      if (wfLlmSummary) {
        wfLlmSummary.textContent = studioState.nodes.llm.model + ' · Temp ' + studioState.nodes.llm.temp;
      }
    }

    if (inspModel) inspModel.addEventListener('change', syncInspectorToNode);
    if (inspTemp) inspTemp.addEventListener('input', syncInspectorToNode);
    if (inspPrompt) inspPrompt.addEventListener('input', syncInspectorToNode);
    selectWorkflowNode('llm');

    const wfRunBtn = document.getElementById('wf-run-btn');
    const wfRunLabel = document.getElementById('wf-run-label');
    const wfOutJson = document.getElementById('wf-output-json');
    const wfOutMeta = document.getElementById('wf-output-meta');

    if (wfRunBtn) {
      wfRunBtn.addEventListener('click', function () {
        if (studioState.wfRunning) return;
        studioState.wfRunning = true;
        wfRunBtn.disabled = true;
        const dict = I18N[state.lang] || I18N.es;
        if (wfRunLabel) wfRunLabel.textContent = dict['studio.wf.running'];
        if (wfOutMeta) wfOutMeta.textContent = 'RUNNING...';

        const order = ['trigger', 'rag', 'llm', 'action'];
        const latencies = [18, 72, 248, 38];
        order.forEach(function (k) {
          const el = document.querySelector('.wf-node[data-wf-node="' + k + '"]');
          const st = document.querySelector('[data-wf-status="' + k + '"]');
          if (el) el.classList.remove('is-running', 'is-done');
          if (st) st.textContent = 'QUEUED';
        });

        order.forEach(function (k, idx) {
          setTimeout(function () {
            if (idx > 0) {
              const prev = document.querySelector('.wf-node[data-wf-node="' + order[idx - 1] + '"]');
              const prevSt = document.querySelector('[data-wf-status="' + order[idx - 1] + '"]');
              if (prev) {
                prev.classList.remove('is-running');
                prev.classList.add('is-done');
              }
              if (prevSt) prevSt.textContent = latencies[idx - 1] + 'ms';
            }
            const cur = document.querySelector('.wf-node[data-wf-node="' + k + '"]');
            const curSt = document.querySelector('[data-wf-status="' + k + '"]');
            if (cur) cur.classList.add('is-running');
            if (curSt) curSt.textContent = 'RUNNING';

            if (idx === order.length - 1) {
              setTimeout(function () {
                if (cur) {
                  cur.classList.remove('is-running');
                  cur.classList.add('is-done');
                }
                if (curSt) curSt.textContent = latencies[idx] + 'ms';
                const totalMs = latencies.reduce(function (a, b) { return a + b; }, 0);
                const activeModel = studioState.nodes.llm.model;
                const payload = {
                  status: 'success',
                  app: studioState.activeAppName,
                  model: activeModel,
                  temperature: Number(studioState.nodes.llm.temp),
                  latency_ms: totalMs,
                  tokens_used: 486,
                  citations: ['Politicas_SLA.docx · p.3', 'Manual_Comercial.pdf · p.14'],
                  crm_dispatch: 'HTTP 200 OK'
                };
                if (wfOutJson) wfOutJson.textContent = JSON.stringify(payload, null, 2);
                if (wfOutMeta) wfOutMeta.textContent = '200 OK · ' + totalMs + 'ms';
                addLogEntry(studioState.activeAppName, activeModel, totalMs + 'ms', 486);

                const latestDict = I18N[state.lang] || I18N.es;
                if (wfRunLabel) wfRunLabel.textContent = latestDict['studio.wf.run'];
                wfRunBtn.disabled = false;
                studioState.wfRunning = false;
              }, prefersReducedMotion ? 60 : 320);
            }
          }, prefersReducedMotion ? idx * 60 : idx * 360);
        });
      });
    }

    // Chatflow & Agent Sandbox
    const chatMessages = document.getElementById('chat-messages');
    const chatComposer = document.getElementById('chat-composer');
    const chatInput = document.getElementById('chat-input');

    function appendChatMessage(role, text, citations, meta) {
      if (!chatMessages) return;
      const div = document.createElement('div');
      div.className = 'chat-msg chat-msg--' + role;
      let html = '<div>' + text + '</div>';
      if (citations && citations.length) {
        html += '<div class="chat-citations">' + citations.map(function (c) {
          return '<span class="citation-chip">' + c + '</span>';
        }).join('') + '</div>';
      }
      if (meta) {
        html += '<div class="chat-meta">' + meta + '</div>';
      }
      div.innerHTML = html;
      chatMessages.appendChild(div);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function seedWelcomeChat() {
      if (!chatMessages || chatMessages.children.length > 0) return;
      const welcome =
        state.lang === 'en'
          ? 'Hello! I am your Lumio RAG + Agent sandbox. Ask a question or click any quick prompt above to inspect live citations and latency.'
          : '¡Hola! Soy tu sandbox de Lumio RAG + Agent. Escribe una consulta o haz clic en un prompt rápido para ver citas verificables y telemetría en vivo.';
      appendChatMessage('bot', welcome, ['Documentacion_Producto.pdf · p.1'], 'Lumio Agent · Ready');
    }

    function handleChatSubmit(promptText) {
      const clean = promptText.trim();
      if (!clean) return;
      appendChatMessage('user', clean);

      const lower = clean.toLowerCase();
      let reply = '';
      let citations = ['Manual_Comercial.pdf · p.14', 'Politicas_SLA.docx · p.3'];
      let latency = 380;
      let tokens = 412;

      if (lower.includes('sla') || lower.includes('empresarial') || lower.includes('enterprise')) {
        reply =
          state.lang === 'en'
            ? 'Enterprise plans guarantee 99.9% uptime SLA with < 15 min critical incident response, dedicated RBAC audit logs, and automatic multi-LLM failover.'
            : 'Los planes empresariales garantizan un SLA de 99.9% de disponibilidad, respuesta crítica en < 15 min, auditoría RBAC y failover automático multi-LLM.';
        citations = ['Politicas_SLA.docx · p.3', 'Manual_Comercial.pdf · p.14'];
        latency = 348;
        tokens = 394;
      } else if (lower.includes('docker') || lower.includes('local') || lower.includes('ollama')) {
        reply =
          state.lang === 'en'
            ? 'Run `docker compose up -d` inside `lumio/docker` and connect Ollama or vLLM in Model Providers for 100% private self-hosted inference.'
            : 'Ejecuta `docker compose up -d` dentro de `lumio/docker` y conecta Ollama o vLLM en Proveedores de Modelos para inferencia 100% privada y self-hosted.';
        citations = ['Documentacion_Producto.pdf · p.8', 'Docker_SelfHost.md · p.2'];
        latency = 365;
        tokens = 428;
      } else {
        reply =
          state.lang === 'en'
            ? 'Lumio scores inbound leads against your ICP criteria, retrieves pricing & objection rules from your RAG Knowledge Base, and dispatches structured JSON straight to your CRM.'
            : 'Lumio califica cada prospecto según tu ICP, recupera reglas comerciales y precios desde tu base RAG y envía un JSON estructurado directo a tu CRM.';
        citations = ['Manual_Comercial.pdf · p.14', 'Playbook_CRM.pdf · p.6'];
        latency = 392;
        tokens = 445;
      }

      setTimeout(function () {
        appendChatMessage(
          'bot',
          reply,
          citations,
          studioState.nodes.llm.model + ' · ' + latency + 'ms · ' + tokens + ' tokens'
        );
        addLogEntry('Chatflow Sandbox', studioState.nodes.llm.model, latency + 'ms', tokens);
      }, prefersReducedMotion ? 50 : 280);
    }

    if (chatComposer) {
      chatComposer.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!chatInput) return;
        handleChatSubmit(chatInput.value);
        chatInput.value = '';
      });
    }

    document.querySelectorAll('.quick-prompt-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        handleChatSubmit(chip.textContent || '');
      });
    });

    // Knowledge RAG Retrieval Tester
    const ragForm = document.getElementById('rag-test-form');
    const ragInput = document.getElementById('rag-test-input');
    const ragResults = document.getElementById('rag-test-results');

    function renderRagHits(query) {
      if (!ragResults) return;
      const q = (query || 'SLA').trim();
      const hits =
        state.lang === 'en'
          ? [
              { src: 'Politicas_SLA.docx · p.3', score: '0.96', text: 'Enterprise SLA guarantees 99.9% runtime availability with sub-second streaming and automated failover for query: "' + q + '".' },
              { src: 'Manual_Comercial.pdf · p.14', score: '0.91', text: 'Dedicated onboarding, RBAC permissions, and custom CRM connectors included across Business & Enterprise tiers.' },
              { src: 'Documentacion_Producto.pdf · p.8', score: '0.87', text: 'Hybrid retrieval combines dense embeddings with BM25 lexical scoring and cross-encoder reranking.' }
            ]
          : [
              { src: 'Politicas_SLA.docx · p.3', score: '0.96', text: 'El SLA empresarial garantiza 99.9% de disponibilidad con streaming sub-segundo y failover automático para: "' + q + '".' },
              { src: 'Manual_Comercial.pdf · p.14', score: '0.91', text: 'Incluye onboarding dedicado, control RBAC y conectores CRM personalizados en planes Business y Enterprise.' },
              { src: 'Documentacion_Producto.pdf · p.8', score: '0.87', text: 'La búsqueda híbrida combina embeddings vectoriales con BM25 y reranking de alta precisión.' }
            ];

      ragResults.innerHTML = hits
        .map(function (h) {
          return (
            '<div class="rag-hit">' +
            '<div class="rag-hit__head"><strong>' + h.src + '</strong><span class="rag-hit__score">score ' + h.score + '</span></div>' +
            '<p>' + h.text + '</p>' +
            '</div>'
          );
        })
        .join('');
    }

    if (ragForm) {
      ragForm.addEventListener('submit', function (e) {
        e.preventDefault();
        renderRagHits(ragInput ? ragInput.value : '');
      });
    }

    // Sync language updates into dynamic studio views
    studioOnLangChange = function () {
      renderApps();
      renderRagHits(ragInput ? ragInput.value : '');
      const dict = I18N[state.lang] || I18N.es;
      const titleKey = 'studio.nav.' + studioState.activeTab;
      if (topbarTitle && dict[titleKey]) topbarTitle.textContent = dict[titleKey];
    };

    // Hash deep-linking (#studio) & Escape key
    window.addEventListener('hashchange', function () {
      if (window.location.hash === '#studio' && !studioState.isOpen) {
        openStudio('overview');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (newAppModal && newAppModal.classList.contains('is-open')) {
          setNewAppModal(false);
        } else if (studioState.isOpen) {
          closeStudio();
        }
      }
    });

    // Initial renders
    renderApps();
    renderLogs(false);
    seedWelcomeChat();
    renderRagHits(ragInput ? ragInput.value : '');

    if (window.location.hash === '#studio') {
      openStudio('overview');
    }
  }

  /* ==================== BOOTSTRAP ==================== */
  document.addEventListener('DOMContentLoaded', function () {
    initPreloader();
    initThemeToggle();
    initLanguageToggle();
    initNavigation();
    initAmbientCanvas();
    initHeroMotion();
    animateCountUps();
    initShowcase();
    initPipelineSimulator();
    initRevealsAndSpotlight();
    initStudioDashboard();
  });
})();
