# Data Model: Middle-Earth Senior Full-Stack Portfolio

**Feature**: `001-middle-earth-portfolio` | **Date**: 2026-12-07

## Entities

### 1. `Locale` & `LocalizedText`
- `Locale`: `"pt" | "en"`
- `LocalizedText`: `{ pt: string; en: string }`

### 2. `ProjectQuest` (`#quests`)
Representa cada entrega real verificada nos currículos PT/EN:
- `id`: `string` (ex.: `"mbmw-hub"`, `"whitecoat"`, `"skadi-agtech"`, `"enaex-traceability"`, `"schattdecor-legacy"`, `"boticario-ux"`, `"extractify-cvale"`, `"portugal-restaurant"`)
- `title`: `LocalizedText`
- `company`: `string`
- `period`: `LocalizedText`
- `domain`: `"HealthTech" | "FinTech" | "AgTech" | "Industry" | "Enterprise" | "Retail"`
- `summary`: `LocalizedText`
- `impactMetric`: `LocalizedText | null` (somente métricas reais dos CVs: `+30% performance`, `+45% eficiência operacional`, `1M+ req/mês <200ms p95`, etc.)
- `stack`: `string[]`
- `weightCategory`: `"fullstack" | "architecture-security" | "mobile-agtech" | "testing-qa"`
- `featured`: `boolean` (controla destaque no Bento Grid de 12 colunas)

### 3. `JourneyMilestone` (`#journey`)
Representa a linha do tempo cronológica real:
- `id`: `string`
- `role`: `LocalizedText`
- `company`: `string`
- `location`: `LocalizedText`
- `period`: `LocalizedText`
- `highlights`: `{ pt: string[]; en: string[] }`
- `stack`: `string[]`
- `isCurrent`: `boolean`

### 4. `TechnicalWeightGroup` (`#arsenal`)
Agrupa o peso técnico em abas/categorias interativas acessíveis:
- `id`: `"languages-frontend" | "backend-data" | "security-compliance" | "qa-ai-gates"`
- `title`: `LocalizedText`
- `subtitle`: `LocalizedText`
- `items`: `Array<{ name: string; proof: LocalizedText; level: "core" | "specialized" }>`

### 5. `ProfileIdentity` (`#hero` & `#riddle`)
- `name`: `"Igor de Castro Abrahão"`
- `role`: `LocalizedText`
- `location`: `LocalizedText`
- `education`: `LocalizedText` (`"Análise e Desenvolvimento de Sistemas — UNINTER (2022–2025)"`)
- `email`: `"igordc38@gmail.com"`
- `githubUrl`: `"https://github.com/castrintt"`
- `linkedinUrl`: `"https://www.linkedin.com/in/igor-castro-abr/"`
- `cvPaths`: `{ pt: "/cv/Igor-de-Castro-Abrahao-Curriculo-PT.pdf", en: "/cv/Igor-de-Castro-Abrahao-Resume-EN.pdf" }`
- *(Nota: número de telefone pessoal dos PDFs é explicitamente omitido da UI por decisão de privacidade.)*
