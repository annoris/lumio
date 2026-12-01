<p align="center">
  <img src="site/logo/lumio-logo.svg" alt="Lumio" width="240" />
</p>

<h1 align="center">Lumio — Visual AI App &amp; Workflow Platform</h1>

<p align="center">
  <strong>Production-ready AI Orchestration for Visual Workflows, Chatflows, Chatbots, Autonomous Sandboxed Agents, Hybrid RAG Pipelines &amp; Text Generation.</strong><br />
  <em>Plataforma open-source de orquestación de IA para diseñar, depurar y desplegar flujos visuales, agentes autónomos, RAG híbrido y chatbots listos para producción.</em>
</p>

<p align="center">
  <a href="https://annoris.github.io/lumio/">
    <img src="https://img.shields.io/badge/Live_Interactive_Demo-annoris.github.io%2Flumio-6366F1?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Interactive Demo" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Python_%2F_Flask-3.12-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python / Flask" />
  <img src="https://img.shields.io/badge/Go_Sandbox-Runtime-00ADD8?style=flat-square&logo=go&logoColor=white" alt="Go Sandbox" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Open_Source-Apache_2.0-10B981?style=flat-square&logo=opensourceinitiative&logoColor=white" alt="Open Source" />
</p>

<p align="center">
  <a href="https://annoris.github.io/lumio/">
    <strong>🚀 Launch Live Interactive Showcase → https://annoris.github.io/lumio/</strong>
  </a>
</p>

---

## Overview / Descripción General

**English:** **Lumio** is an end-to-end visual AI application and workflow orchestration platform built to take teams from rapid prototype to production. Its visual studio unifies node-based workflow automation, multi-turn conversational apps, autonomous sandboxed agents, hybrid RAG knowledge pipelines, structured text generation, and LLMOps observability in a single coherent workspace.

**Español:** **Lumio** es una plataforma integral de desarrollo visual y orquestación de aplicaciones de IA diseñada para llevar equipos desde el prototipo hasta producción. Su estudio visual integra automatización por nodos, aplicaciones conversacionales con memoria, agentes autónomos en sandbox aislado, pipelines RAG híbridos, generación de texto estructurado y observabilidad LLMOps en un solo entorno.

---

## Core Modules / Los 6 Módulos Principales

Explore every module live (in Dark & Light themes, ES/EN) inside the **[Interactive Showcase](https://annoris.github.io/lumio/)**:

| Module | English Overview | Descripción en Español |
| --- | --- | --- |
| **1. Workflow** | Visual node-based DAG canvas for deterministic & AI-assisted pipelines with branching, iteration, HTTP/tool calls, code execution, and structured JSON outputs. | Lienzo visual por nodos para flujos deterministas y asistidos por IA con ramificación condicional, iteraciones, llamadas a APIs/herramientas y salidas estructuradas. |
| **2. Chatflow** | Stateful conversational workflow orchestration with conversation variables, multi-turn memory, streaming responses, and branching dialogue logic. | Orquestación conversacional avanzada con variables de sesión, memoria multi-turno, streaming en tiempo real y lógica de diálogo ramificada. |
| **3. Chatbot** | Turnkey conversational AI assistants connected to knowledge bases, custom system prompts, citation controls, and embeddable web widgets. | Asistentes conversacionales listos para producción conectados a bases de conocimiento, prompts configurables, citas verificables y widgets embebibles. |
| **4. Agent** | Autonomous reasoning agents equipped with isolated Go sandbox execution, tool calling, file operations, and MCP / custom API integrations. | Agentes autónomos con razonamiento paso a paso, ejecución segura en sandbox aislado (Go), uso de herramientas, manejo de archivos e integración MCP/API. |
| **5. RAG Pipeline** | End-to-end knowledge ingestion, semantic chunking, vector + full-text hybrid search, reranking, and document lifecycle management. | Pipeline completo de ingesta de documentos, segmentación semántica, búsqueda híbrida (vectorial + texto completo), reranking y gestión de conocimiento. |
| **6. Text Generator** | Prompt IDE & single-turn generation studio for high-throughput copywriting, classification, extraction, translation, and side-by-side model evaluation. | Prompt IDE y generador de texto de alta velocidad para redacción, clasificación, extracción estructurada, traducción y comparación entre modelos LLM. |

---

## Visual Preview / Vista Previa

<p align="center">
  <a href="https://annoris.github.io/lumio/">
    <img src="site/screenshots/dark/Workflow@2x.png" alt="Lumio Visual Workflow Studio" width="48%" />
    <img src="site/screenshots/dark/Agent@2x.png" alt="Lumio Autonomous Sandboxed Agent" width="48%" />
  </a>
</p>
<p align="center">
  <a href="https://annoris.github.io/lumio/">
    <img src="site/screenshots/dark/Chatflow@2x.png" alt="Lumio Chatflow Orchestration" width="48%" />
    <img src="site/screenshots/dark/Pipeline@2x.png" alt="Lumio Hybrid RAG Pipeline" width="48%" />
  </a>
</p>

---

## Architecture & Tech Stack / Arquitectura y Stack Tecnológico

| Layer | Technologies |
| --- | --- |
| **Frontend Studio** | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| **Orchestration Backend** | Python, Flask, REST & Streaming SSE APIs, Celery Workers |
| **Autonomous Agent Runtime** | Go Isolated Execution Sandbox, Tool & MCP Connectors |
| **Knowledge & Retrieval (RAG)** | Hybrid Vector + Full-Text Search, Reranking, Document ETL |
| **Observability & LLMOps** | Execution Traces, Token & Latency Metrics, Prompt Versioning |
| **Live Showcase** | Zero-dependency Static Web App (HTML5, CSS3, ES6+, Canvas 60fps, Dual Theme & ES/EN i18n) deployed via GitHub Pages |

---

## About This Repository / Acerca de Este Repositorio

> **Curated Public Showcase Repository**  
> This repository publishes Lumio's **curated public documentation, brand assets, GitHub Pages deployment workflow, and interactive live showcase** (`site/`), rather than the entire internal multi-service monorepo. This keeps the public repository lightweight, fast to clone, and directly browsable via GitHub Pages at **[https://annoris.github.io/lumio/](https://annoris.github.io/lumio/)**.
>
> **Repositorio Público Curado**  
> Este repositorio publica de forma curada la **documentación oficial, activos de marca, flujo de despliegue en GitHub Pages y la demo interactiva en vivo** (`site/`), en lugar de subir todo el monorepo interno multiservicio. De esta forma se mantiene ligero, limpio y accesible instantáneamente en **[https://annoris.github.io/lumio/](https://annoris.github.io/lumio/)**.

### Repository Layout

```text
lumio/
├── README.md                      # Project overview & bilingual showcase documentation
├── LICENSE                        # Open-source license
├── AUTHORS                        # Project authors
├── SECURITY.md                    # Security policy
├── CONTRIBUTING.md                # Contribution guidelines
├── .github/workflows/pages.yml    # Automated GitHub Pages deployment workflow
└── site/                          # Live interactive showcase published to GitHub Pages
    ├── index.html                 # Interactive Lumio Studio showcase (ES/EN, Dark/Light)
    ├── lumio-preview.css          # Obsidian glassmorphic styling
    ├── lumio-preview.js           # Interactive module switcher, 60fps canvas & i18n engine
    ├── logo/                      # Official Lumio SVG brand marks
    └── screenshots/               # High-DPI (@2x) dark & light screenshots for all 6 modules
```

---

## Run the Showcase Locally / Ejecutar la Demo en Local

```bash
git clone https://github.com/annoris/lumio.git
cd lumio
npx serve site
# Open http://localhost:3000
```

---

## Governance & License / Gobernanza y Licencia

- **Contributing:** [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Security Policy:** [SECURITY.md](./SECURITY.md)
- **Authors:** [AUTHORS](./AUTHORS)
- **License:** [LICENSE](./LICENSE)
