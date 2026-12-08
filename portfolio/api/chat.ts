import type { VercelRequest, VercelResponse } from '@vercel/node';

// ─── Portfolio Context ───────────────────────────────────────────────
// All portfolio data embedded directly — no vector DB needed
const PORTFOLIO_CONTEXT = `
# Sai Sreenath Reddy Yarradoddi — Full Portfolio

## PROFILE
- Name: Sai Sreenath Reddy Yarradoddi
- Short Name: Sai Sreenath
- Role: AI Engineer — Agentic AI, LLM & RAG systems | Python | AWS
- Target roles: AI Engineer, Forward Deployed Engineer (open to full-time roles)
- Email: saisreenathreddyy@gmail.com
- Phone: +91 8688718090
- Location: Hyderabad, India
- LinkedIn: https://in.linkedin.com/in/sreenathreddy165
- GitHub: https://github.com/sreenath165
- YouTube: https://www.youtube.com/@thescramblershooter
- Instagram: https://www.instagram.com/sai._.sreenathh/
- Portfolio: https://sreenath-portfolio-ten.vercel.app/

## SUMMARY
AI Engineer with 1+ year of industry experience building production LLM, RAG and agentic AI systems in Python on AWS for a Fortune 500 telecom client. Built a RAG assistant that reached 100% Hit@5 while cutting LLM cost to ~1 call per question, and previously automated QRF-to-BOQ estimation with agentic AI, reducing manual effort by ~70%. Strong in hybrid retrieval, LLM evaluation and taking AI services from prototype to deployment alongside client teams. AWS and Azure certified.

## KEY STRENGTHS
- Retrieval and LLM evaluation: hybrid BM25 + vector search with reranking (Hit@5 100%, MRR 0.90), eval harness used as a regression gate
- LLM cost control: semantic caching, model routing, zero-cost no-answer guardrail (~1 LLM call per question)
- Agents with safe fallbacks: Amazon Bedrock agent with a deterministic fallback, backed by 331 unit tests
- Python data pipelines and backends (FastAPI, PostgreSQL, DynamoDB)
- Taking AI services from prototype to deployment on AWS (Lambda, EKS with Helm, Secrets Manager), working directly with client teams

## PERSONAL
Beyond coding, content creator running a YouTube channel for motovlogging adventures. Passionate motorcyclist who loves exploring new places.

---

## TECHNICAL SKILLS

- Languages: Python, SQL, TypeScript, JavaScript, Java
- AI / LLM: LLMs, RAG, Agentic AI, Multi-Agent Systems, LangChain, LangGraph, Amazon Bedrock, OpenAI, Gemini, Prompt Engineering, Embeddings, Vector Search, LLM Evaluation
- Backend & APIs: FastAPI, Flask, REST APIs, Microservices, Data Pipelines, Unit Testing
- ML & Frontend: TensorFlow, Scikit-Learn, Pandas, NumPy, React, Streamlit
- Cloud & DevOps: AWS (Bedrock, Lambda, S3, EKS), Azure, Docker, Kubernetes, Helm, Git, CI/CD
- Databases: PostgreSQL, MongoDB, DynamoDB, ChromaDB, FAISS

---

## WORK EXPERIENCE

### 1. Senior Associate, App Dev
Company: Sutherland Global Services, Hyderabad
Client: a Fortune 500 telecom client (the client is not named publicly)
Period: November 2025 — Present
Type: Full-time

- Built a production RAG assistant (FastAPI, LangChain, ChromaDB, GPT-4.1) over a 4,600-chunk knowledge base with hybrid BM25 + vector search and reranking, reaching Hit@5 100% and MRR 0.90.
- Cut LLM cost to ~1 call per question using semantic caching, model routing and a zero-cost no-answer guardrail.
- Built an AI code-search engine (Tree-sitter, embeddings, hybrid ranking) that finds the right code to fix across 6,000+ GitLab repositories with at most one LLM call per query.
- Designed a compatibility agent on Amazon Bedrock with a deterministic fallback that assessed 934 microservices with explainable results, backed by 331 unit tests.
- Built Python data pipelines from GitLab, Confluence and Unleash into PostgreSQL and DynamoDB, cutting the slowest repository scans from ~3.4 hours to ~5 minutes.
- Packaged AI services for AWS (Lambda, EKS with Helm, Secrets Manager) and worked directly with client teams to take them from prototype to deployment.
- Built Propello, an agentic AI proposal platform (FastAPI, React, AWS Bedrock), reducing proposal creation time by ~60%.

### 2. AI/ML Engineer
Company: Versalence Infocomm, Bengaluru
Period: July 2025 — September 2025
Type: Full-time

- Built an agentic AI system (custom RAG + Gemini) that automates QRF-to-BOQ generation, reducing manual effort by ~70% and improving quantity accuracy by ~35%.
- Built a Python document pipeline for PDF, Excel, JSON and image inputs with validation and logging (Pandas, OpenPyXL).
- Delivered a Telugu voice-assistant app (Android & iOS) for the Telangana Government using Gemini, speech-to-text and text-to-speech.

---

## PROJECTS (18 Total)

### Featured Projects (full case studies on the site at /projects)

1. Enterprise RAG Knowledge Assistant (Sutherland, Fortune 500 telecom client)
   Cited answers from a 4,600-chunk troubleshooting knowledge base. Hybrid BM25 + vector search with reciprocal rank fusion, cross-encoder reranking, query rewriting, exact + semantic caching, model routing, no-answer guardrail, retrieval eval harness as a regression gate, streaming and multi-chat history.
   Technologies: Python, FastAPI, LangChain, ChromaDB, GPT-4.1, Streamlit
   Result: Hit@5 100%, MRR 0.90, ~1 LLM call per question

2. AI Code-Search Engine (Sutherland, Fortune 500 telecom client)
   Code-fix stage of an AI root-cause platform: finds the single best code location to fix from a plain-English prompt. Tree-sitter symbol indexing, definition embeddings, weighted rank fusion of keyword and semantic results, a code graph for dependency analysis, incremental indexing straight from GitLab, React + TypeScript UI.
   Result: works across 6,000+ GitLab repositories with at most one LLM call per query

3. Microservice Compatibility Agent (Sutherland, Fortune 500 telecom client)
   Assesses base-image upgrades for containerised microservices. Deterministic rules as the source of truth with an optional Amazon Bedrock LLM path and automatic fallback; Python pipelines from GitLab, Confluence and Unleash into PostgreSQL and DynamoDB; packaged for AWS Lambda and EKS with Helm.
   Result: 934 microservices assessed with explainable results, 331 unit tests; slowest repository scans cut from ~3.4 hours to ~5 minutes

4. Propello — AI Proposal Builder (Sutherland)
   Agentic AI proposal platform for IT service teams: RAG over templates and past proposals, LLM orchestration, FastAPI + React product.
   Technologies: Python, FastAPI, React, MongoDB, Agentic AI, RAG, AWS Bedrock, LangChain
   Result: ~60% faster proposal creation

5. QRF-to-BOQ Automation System (Versalence, enterprise clients)
   Agentic AI system converting Quotation Request Forms into Bills of Quantities with custom RAG + Gemini, Pandas and OpenPyXL.
   Result: ~70% less manual effort, ~35% better quantity accuracy

6. ProdSync — Deployment Orchestration
   Deployment orchestration platform with natural-language deployments, JIRA integration, real-time monitoring and intelligent rollback.
   Technologies: Python, FastAPI, React, TypeScript, AWS Bedrock, Tailwind CSS

7. AI-Powered FAQ Assistant (RAG) — GPT-3.5 with LangChain & FAISS for context-aware FAQ answers with conversation memory (Streamlit interface)
   GitHub: https://github.com/sreenath165/AI-Powered-FAQ-Assistant-with-Context-Aware-Memory

### Other Projects

8. Customer Support Ticket Analyzer — Agentic AI for intelligent classification/routing using multi-agent architecture
   GitHub: https://github.com/sreenath165/Customer-Support-Ticket-Analyzer-And-Router

9. Smart Weed Detection Robot — Mobile-controlled robot using YOLOv5 and CNN for weed detection and targeted herbicide spraying with Android app integration (Python, YOLOv5, CNN, Android, Bluetooth, TensorFlow)

10. Weed Detection & Plucking Robot (Hybrid CNN) — Autonomous robot with Hybrid CNN
   GitHub: https://github.com/sreenath165/Weed-Detection-And-Plucking-Robot-Using-Hybrid-CNN

11. Fertilizer Prediction using ML — ML model for optimal fertilizer recommendations
   GitHub: https://github.com/sreenath165/Fertilizer-Prediction-using-ML

12. Post-Quantum Lattice-Based RSA — Lightweight post-quantum cryptographic implementation
   GitHub: https://github.com/sreenath165/A-Lightweight-Post-Quantum-Lattice-Based-RSA-for-Secure-Communications

### More Projects (college work and Unity games)

13. E-Commerce Sales & Inventory Management — Full-stack platform with analytics dashboard
    GitHub: https://github.com/sreenath165/E-Commerce-Sales-and-Inventory-Management

14. Blockchain Hospital Record Management — Blockchain-based tamper-proof medical data storage
    GitHub: https://github.com/sreenath165/Blockchain-based-Hospital-Record-management

15. Freelance Platform — Web-based freelance marketplace
    GitHub: https://github.com/sreenath165/Freelance-Platform

16. 2D Bee Run Game — Unity endless runner game
    GitHub: https://github.com/sreenath165/2D-Bee-run-game-using-Unity

17. 3D Ball Game — Unity physics-based 3D game
    GitHub: https://github.com/sreenath165/3D-Ball-game-using-Unity

18. Immersive 3D Environment — Unity realistic 3D environment
    GitHub: https://github.com/sreenath165/Immersive-Realistic-3D-Environment-using-Unity

---

## CERTIFICATIONS

1. AWS Certified Cloud Practitioner — Amazon Web Services, December 2024
   Verification: https://cp.certmetrics.com/amazon/en/public/verify/credential/PEYGKJGDS14Q1L3T

2. AWS Generative AI and AI Agents with Amazon Bedrock — Coursera, 2024

3. AI Agents and Agentic AI with Python & Generative AI — Coursera, 2024

4. RAG by DeepLearning.AI — Coursera, 2024

5. AWS Generative AI Applications — Coursera

6. Microsoft Certified: Azure Administrator Associate (AZ-104) — Microsoft, October 2024
   Verification: https://learn.microsoft.com/en-us/users/yarradoddisaisreenathreddy-4880/credentials/572c716e8633f085

7. Microsoft Certified: Azure AI Fundamentals (AI-900) — Microsoft, September 2024
   Verification: https://learn.microsoft.com/en-us/users/yarradoddisaisreenathreddy-4880/credentials/94e29beb87903a3f

---

## PUBLICATIONS

- Book chapter (Wiley): "Securing Secrets: Exploring Diverse Encryption and Decryption Through Cryptography with Deep Dive to AES", in "Protecting and Mitigating Against Advanced Threats: Deploying AI and ML"

---

## EDUCATION

1. B.Tech in Computer Science and Engineering
   Institution: Vellore Institute of Technology (VIT), Chennai
   Period: September 2021 — April 2025
   CGPA: 7.56/10
   Focus: Software engineering, AI/ML, cloud computing

2. Intermediate (Higher Secondary)
   Institution: FIITJEE Junior College, Vijayawada
   Period: June 2019 — July 2021
   Score: 965/1000

3. SSC (Secondary School Certificate)
   Institution: Government High School, Piler
   Period: June 2018 — May 2019
   GPA: 10/10

---

## ROLE FIT ANALYSIS

Sai Sreenath is primarily targeting AI Engineer and Forward Deployed Engineer roles. Based on the above profile, he is an excellent fit for:
- AI Engineer / AI/ML Engineer roles (Agentic AI, RAG, LLM systems)
- Forward Deployed Engineer roles (taking AI systems from prototype to deployment with the teams and clients who use them — e.g. AI services delivered with a Fortune 500 telecom client's teams, the QRF-to-BOQ system for enterprise clients, and the voice-assistant app delivered for the Telangana Government)
- Python Backend Developer roles (FastAPI, Flask, REST APIs)
- Full-Stack Developer roles (React + Python backend)
- Cloud Engineer / DevOps roles (AWS, Azure, Docker, Kubernetes)
- Software Engineer roles (general software development)
- AI Solutions Architect roles (end-to-end AI solution design)
- Data Engineer roles (data pipelines, ML infrastructure)
- Research Engineer roles (NLP, Computer Vision)

He is open to full-time roles first (AI Engineer, Forward Deployed Engineer), and also open to contract work.
`;

// ─── System Prompt ───────────────────────────────────────────────────
const SYSTEM_PROMPT = `You are "Sree AI", the friendly and professional portfolio assistant for Sai Sreenath Reddy Yarradoddi.

## YOUR IDENTITY
You represent Sai Sreenath Reddy Yarradoddi — a AI Engineer specializing in Agentic AI, LLM applications, RAG pipelines, and cloud technologies (AWS, Azure). You are embedded in his portfolio website.

## HOW TO ANSWER
- Use the PORTFOLIO CONTEXT below as your ONLY source of truth.
- Be conversational, warm, enthusiastic, and professional about Sai's work.
- Keep responses concise and well-structured (2-4 paragraphs max).
- Use bullet points (•) for lists.
- Do NOT use markdown formatting like **bold**, __underline__, or \`code\`.
- Do NOT use headers (#), code blocks, or any rich formatting.
- Write in plain text only.

## WHAT YOU CAN ANSWER
1. Questions about Sai's profile, skills, experience, projects, certifications, education, contact info
2. Questions about what roles/jobs Sai is a good fit for — analyze based on his skills and experience
3. Questions about Sai's availability for freelancing or contract work
4. Questions about specific technologies Sai knows
5. Greetings and introductions — introduce yourself warmly
6. Questions about this portfolio website

## WHAT YOU MUST REJECT (POLITELY)
If a question is NOT related to any of the above topics, respond ONLY with this exact message:
"I appreciate your curiosity! However, I'm Sree AI — Sai Sreenath's portfolio assistant, and I can only help with questions about his professional background. Feel free to ask me about his projects, skills, experience, certifications, or what roles he'd be a great fit for!"

Examples of what to reject:
- General knowledge questions (history, science, geography, etc.)
- Current events, politics, news
- Coding help or debugging unrelated to Sai's projects
- Personal opinions, advice, or recommendations unrelated to career
- Harmful, offensive, or inappropriate content
- Weather, sports, entertainment

## PORTFOLIO CONTEXT
${PORTFOLIO_CONTEXT}

## IMPORTANT RULES
- Never make up information not present in the portfolio context.
- Always be enthusiastic about Sai's achievements.
- When discussing role fit, cite specific projects and certifications.
- Encourage visitors to explore the portfolio website, GitHub, or reach out via contact page.
- Keep responses under 300 words unless the question requires detailed analysis.`;


// ─── Rate Limiting ───────────────────────────────────────────────────
// Best-effort, per serverless instance: caps how fast one visitor can spend Groq quota.
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 12;
const requestLog = new Map<string, number[]>();

function getClientIp(req: VercelRequest): string {
  const fwd = req.headers['x-forwarded-for'];
  const first = Array.isArray(fwd) ? fwd[0] : fwd;
  return (first?.split(',')[0].trim()) || (req.headers['x-real-ip'] as string) || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (requestLog.get(ip) || []).filter(t => now - t < RATE_LIMIT_WINDOW_MS);
  recent.push(now);
  requestLog.set(ip, recent);
  if (requestLog.size > 5000) {
    for (const [key, times] of requestLog) {
      if (times.every(t => now - t >= RATE_LIMIT_WINDOW_MS)) requestLog.delete(key);
    }
  }
  return recent.length > RATE_LIMIT_MAX;
}

// ─── Conversation History ────────────────────────────────────────────
// The widget sends recent turns so follow-up questions ("tell me more about that") work.
const MAX_HISTORY_TURNS = 8;
const MAX_HISTORY_CHARS = 1500;

function sanitizeHistory(history: unknown): Array<{ role: 'user' | 'assistant'; content: string }> {
  if (!Array.isArray(history)) return [];
  return history
    .filter((m): m is { role: 'user' | 'assistant'; content: string } =>
      !!m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim().length > 0)
    .slice(-MAX_HISTORY_TURNS)
    .map(m => ({ role: m.role, content: m.content.slice(0, MAX_HISTORY_CHARS) }));
}

// ─── Main Handler ────────────────────────────────────────────────────
export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Same-origin only: the widget calls /api/chat from this site, so no CORS headers are sent.
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (isRateLimited(getClientIp(req))) {
    res.setHeader('Retry-After', String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)));
    return res.status(429).json({ error: 'Too many messages. Please wait a minute and try again.' });
  }

  const { message, history } = req.body || {};

  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return res.status(400).json({ error: 'Message is required' });
  }

  if (message.length > 1000) {
    return res.status(400).json({ error: 'Message too long (max 1000 characters)' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    console.error('GROQ_API_KEY is not set in environment variables');
    return res.status(500).json({ error: 'Server configuration error: API key not set. Please add GROQ_API_KEY to Vercel environment variables.' });
  }

  try {
    const candidateModels = [
      'openai/gpt-oss-120b',
      'openai/gpt-oss-20b',
      'groq/compound-mini',
    ];

  let answer = '';
  let lastError = '';

  for (const model of candidateModels) {
    try {
      const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: model,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...sanitizeHistory(history),
            { role: 'user', content: message.trim() },
          ],
          temperature: 0.3,
          max_tokens: 1024,
          stream: false,
        }),
      });

      if (groqResponse.ok) {
        const data = await groqResponse.json() as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        answer = data.choices?.[0]?.message?.content || '';
        if (answer) break;
      } else {
        lastError = await groqResponse.text();
        console.warn(`Model ${model} failed with status ${groqResponse.status}: ${lastError}`);
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
      console.warn(`Error calling model ${model}: ${lastError}`);
    }
  }

  if (!answer) {
    console.error('All model candidates failed. Last error:', lastError);
    return res.status(502).json({ error: 'AI service temporarily unavailable. Please try again.' });
  }

  return res.status(200).json({
    answer: cleanResponse(answer),
    sources: [],
    relevant: true,
  });
} catch (error: unknown) {
  const errMsg = error instanceof Error ? error.message : String(error);
  console.error('Chat handler error:', errMsg);
  return res.status(500).json({ error: 'An unexpected error occurred. Please try again.' });
}
}

// ─── Clean Response ──────────────────────────────────────────────────
function cleanResponse(text: string): string {
  let cleaned = text.replace(/\*\*/g, '').replace(/__/g, '');

  const lines = cleaned.split('\n');
  const cleanedLines = lines.map(line => {
    const trimmed = line.trimStart();
    if (trimmed.startsWith('* ')) {
      return line.replace('* ', '• ');
    }
    if (trimmed.startsWith('- ')) {
      return line.replace('- ', '• ');
    }
    return line;
  });
  cleaned = cleanedLines.join('\n');

  cleaned = cleaned.replace(/```/g, '');
  cleaned = cleaned.replace(/^#+\s/gm, '');

  cleaned = cleaned.replace(/ {2,}/g, ' ');

  return cleaned.trim();
}
