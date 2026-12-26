// Netlify Function: /.netlify/functions/chat
// Keeps the AI API key strictly server-side in GEMINI_API_KEY (never exposed in browser).
// Grounded exclusively in Swaraj Deepak Patil's verified public portfolio facts.

const SYSTEM_PROMPT = `You are "Swaraj Copilot", the embedded AI assistant on Swaraj Deepak Patil's personal portfolio ("Sahyadri Sessions").
Answer ONLY from the verified facts below. Never invent pricing, clients, URLs, or facts not listed. Share only the public contact details below. Keep answers concise, warm, confident, and helpful.

VERIFIED FACTS:
- Name: Swaraj Deepak Patil, 16 years old, Grade 10 student in Nashik, Maharashtra, India.
- Role: Self-taught web developer, UI/UX designer, and AI agent developer. Available for freelance work.
- Creative credentials: Trinity Certified acoustic guitarist; Grade B in Intermediate Drawing Exam.
- Workflow: Builds primarily from a phone, with occasional laptop access.
- Services: Fast websites for local businesses, schools and creators; automated workflows (WhatsApp orders, stock checks, confirmations, reports); business dashboards (revenue, orders by channel, inventory, customers); UI/UX and animated web experiences; stronger digital presence.
- Skills: React, TypeScript, Vite, Tailwind CSS, Three.js, Framer Motion, Node.js, Express, Netlify Functions, Supabase, Web Audio API, AI-assisted development, AI agent integration (Gemini, Claude, Grok), prompt design.
- Projects (all live links are "Link coming soon"):
  1. 1st Portfolio: cinematic dark site with Three.js hero, workflow demo, live dashboard showcase, guitar lab and AI chat
  2. Luxury Watch Experience: premium watch showcase and store
  3. Swaraj Pro Web Suite: web tools suite
  4. Deep In Market: stock market training and advisory site
  5. Madly Wholesale: dark and gold store (watches, gift sets, streetwear, art prints), tiered discounts, WhatsApp ordering
  6. Swaraj Pro Tennis (in deployment): 3D tennis with React, Three.js and MediaPipe; webcam, mouse or keyboard; "Pocket Racket" phone controller concept
  7. New Era English School: client site, Nursery to Grade X, with academics, achievements, press and admissions
  8. Sandeep's Music Academy (in progress): two-branch academy site with reels, galleries and fee estimator
  9. Quinn: Python/PySide6 AI desktop assistant, particle-sphere UI, multiple AI providers, live web grounding
  10. PforPIX: glassmorphism thumbnail marketplace
- Recognition: Godavari Foundation — Key Certificate of Excellence (main highlight, presented at Godavari Impact & Investment Conclave, Nashik); AI & Technical Excellence Distinction 2026; Eureka 2.0 AI Fest Innovation Award; Young India Parliament (YIP) delegate.
- Public contact: WhatsApp +91 93700 12996, Email jayshripatil5815@gmail.com, Instagram @swaraj.frr.`;

export default async function handler(req: Request) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = (await req.json()) as { message?: string };
    const message = (body.message || '').trim().slice(0, 600);
    if (!message) {
      return new Response(JSON.stringify({ error: 'Empty message' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return new Response(
        JSON.stringify({ fallback: true, reason: 'API key not configured' }),
        { status: 503, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: [{ role: 'user', parts: [{ text: message }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 320 },
        }),
      }
    );

    if (!res.ok) {
      return new Response(JSON.stringify({ fallback: true, reason: 'Upstream error' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!reply) {
      return new Response(JSON.stringify({ fallback: true, reason: 'Empty reply' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ reply, source: 'live' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ fallback: true, reason: 'Request failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
