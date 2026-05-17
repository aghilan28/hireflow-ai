# HireFlow AI

**AI Resume & Interview Intelligence Platform**

HireFlow AI is a production-ready MVP for AI-powered candidate intelligence. It combines resume parsing, ATS scoring, interview question generation, a browser voice simulator, skill gap analysis, portfolio scoring, and analytics inside a premium SaaS dashboard.

## Features

- Modern Next.js 15 App Router application with TypeScript and Tailwind CSS
- Premium dark-first landing page with pricing, FAQ, product showcase, testimonials, and CTA sections
- Clerk authentication with protected dashboard routes
- Drag-and-drop PDF/DOCX resume upload using `react-dropzone`, `pdf-parse`, and `mammoth`
- AI service layer with OpenAI primary provider and Gemini fallback support
- ATS score generation, keyword gaps, weak sections, and AI improvement suggestions
- Interview question generator with technical, behavioral, HR, system design, and scenario prompts
- Voice interview simulator using SpeechRecognition and Text-to-Speech browser APIs
- Skill gap roadmap, recommended certifications, radar chart, and progress visualization
- Portfolio scoring for GitHub, LinkedIn, and personal portfolio URLs
- Analytics dashboard powered by Recharts
- Prisma schema for PostgreSQL/Supabase persistence
- Vercel-ready environment configuration



## Tech Stack

- Frontend: Next.js 15/16 App Router, React 19, TypeScript, Tailwind CSS, shadcn-style components
- UI: Framer Motion, Lucide Icons, Recharts, Sonner
- Auth: Clerk
- AI: OpenAI API, Gemini API fallback
- Parsing: pdf-parse, mammoth, react-dropzone
- Database: PostgreSQL or Supabase with Prisma ORM
- Deployment: Vercel

## Project Structure

```txt
app/                 App Router pages, layouts, and API routes
components/          Reusable landing, dashboard, UI, chart, resume, and AI components
context/             Theme provider and future global providers
hooks/               Reusable React hooks
lib/                 Shared utilities, sample data, Prisma client
services/            AI provider and prompt orchestration layer
types/               Application TypeScript types
utils/               Resume parsing helpers
public/              Static assets
styles/              Design system notes
prisma/              Prisma schema
api/                 API documentation placeholder
```

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run prisma:generate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

```bash
OPENAI_API_KEY=
GEMINI_API_KEY=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
DATABASE_URL=
```
---


## 🔁 Core Workflow

1. Candidate uploads resume  
2. Resume parsing engine extracts structured data  
3. AI scoring system evaluates candidate profile  
4. Skill-gap analysis identifies missing competencies  
5. AI generates interview recommendations  
6. Recruiter dashboard visualizes insights and analytics  

---

# 🤖 AI Integration

## AI-Powered Components

### 📄 Resume Parsing Engine
Extracts:
- Skills
- Education
- Experience
- Certifications
- Projects

### 🧠 ATS Compatibility Scoring
Evaluates:
- Resume structure
- Keyword optimization
- Skill relevance
- Profile completeness

### 🎯 Skill Gap Analysis
Identifies:
- Missing technical skills
- Domain mismatches
- Recommended learning paths

### 💬 AI Interview Assistant
Generates:
- Technical interview questions
- Behavioral questions
- Role-specific evaluation prompts

### 📊 Recruitment Analytics Engine
Provides:
- Candidate distribution insights
- Hiring pipeline analytics
- Skill demand visualization

> Designed for AI-assisted hiring with recruiter-in-the-loop validation.

---

# ⚙️ Features

- 📤 Resume upload & parsing
- 📊 ATS compatibility scoring
- 🎯 Skill-gap analysis
- 💬 AI interview assistant
- 📈 Candidate analytics dashboard
- 📁 Recruiter workflow management
- 👥 Candidate profile tracking
- 🔍 Search & filtering system
- 📱 Fully responsive SaaS interface
- 🌙 Modern enterprise dashboard UI

---

# 📊 Impact Model (Estimated)

| Metric | Traditional Hiring | With HireFlow AI |
|--------|--------------------|------------------|
| Resume screening time | High | Reduced |
| Candidate filtering speed | Slow | Faster |
| Recruiter workload | Heavy | AI-assisted |
| Hiring visibility | Limited | Improved |
| Candidate evaluation consistency | Moderate | High |

---

## Implementation

- Medium-scale recruitment operations
- Hundreds of applications per hiring cycle
- AI-assisted pre-screening before recruiter review

👉 Enables faster and more consistent hiring workflows.

---

# 🎬 Demo Flow

1. Recruiter logs into dashboard  
2. Resume uploaded into system  
3. AI extracts candidate data  
4. ATS score generated automatically  
5. Skill-gap analysis displayed  
6. AI-generated interview questions created  
7. Analytics dashboard updates in real time  

---


# ⚙️ Tech Stack

## Frontend
- Next.js
- React
- Tailwind CSS
- Recharts

## Backend
- FastAPI
- Python

## AI Layer
- OpenAI / Gemini APIs
- Resume parsing pipeline
- ATS scoring engine

## Deployment
- Vercel
- Render / Railway

---


# 🔐 Design Philosophy

- AI-assisted recruitment workflows
- Human-centered hiring systems
- Explainable candidate evaluation
- Scalable recruitment intelligence
- Enterprise-grade recruiter experience


## Deployment

1. Push the repository to GitHub.
2. Import it into Vercel.
3. Add the environment variables from `.env.example`.
4. Connect a PostgreSQL or Supabase database.
5. Run `npm run prisma:generate` during build if your deployment flow requires it.
6. Deploy.

## Future Scope

- Persist every AI report to PostgreSQL
- Add recruiter mode and team workspaces
- Export resume and interview reports to PDF
- Add email reports and scheduled progress summaries
- Add real GitHub/LinkedIn enrichment integrations
- Add resume template editor and version comparison

The app includes deterministic fallback AI responses, so the product demo still works before provider keys are added. Clerk keys are required for full authentication.

