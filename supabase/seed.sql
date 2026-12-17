-- SE GrowthX — Seed Data
-- Run after migrations to populate initial content.
-- All content is real or clearly marked TODO_REAL_CONTENT.
-- No invented clients, testimonials, metrics, or team members.

-- ============================================================
-- SITE SETTINGS
-- ============================================================

INSERT INTO site_settings (key, value) VALUES
  ('contact_email', 'hello@segrowthx.com'),
  ('phone', '+880 1577-720805'),
  ('address', '6/G, South Khulshi, Zakir Hossain Society Road 4, Khulshi-4225, Chattogram, Bangladesh'),
  ('social_linkedin', ''),
  ('header_cta_text', 'Book a call'),
  ('announcement_bar', '');

-- ============================================================
-- SERVICES
-- ============================================================

INSERT INTO services (slug, title, description, "group", starting_price, features, deliverables, use_cases, process, faq, display_order, is_published) VALUES

-- Software & AI services
(
  'ai-agents',
  'AI Agents & Chatbots',
  'Deploy intelligent AI assistants that answer customer questions, qualify leads, book meetings, and handle support — 24/7.',
  'software_ai',
  'Starting at $1,500',
  '["Custom AI chatbot", "CRM integration", "Knowledge base Q&A", "Lead qualification", "Human handoff"]'::jsonb,
  '["Custom AI chatbots for your website", "AI agents integrated with your CRM and tools", "Internal AI assistants for your team", "Voice AI agents (coming soon)"]'::jsonb,
  '[{"industry":"Agencies","description":"White-label AI chatbot for clients"},{"industry":"SaaS","description":"In-app AI assistant for onboarding"},{"industry":"E-commerce","description":"Product recommendation + order status"},{"industry":"Service businesses","description":"Lead qualification bot that books calls"}]'::jsonb,
  '[{"step":1,"title":"Discovery call","description":"Understand your use case and goals"},{"step":2,"title":"Scoped proposal","description":"Architecture, features, price, timeline"},{"step":3,"title":"Build sprint","description":"Weekly demos, your feedback shapes the product"},{"step":4,"title":"Launch & monitor","description":"Go live, monitor, iterate"}]'::jsonb,
  '[{"question":"How smart is the chatbot?","answer":"Depends on the use case. For FAQ and lead qualification, very reliable. For complex reasoning, we set clear boundaries and fall back to humans."},{"question":"Can it connect to our CRM?","answer":"Yes. HubSpot, Salesforce, Pipedrive, and most tools with an API."},{"question":"What if it gives wrong answers?","answer":"We build guardrails: approved knowledge bases, human handoff, and monitoring dashboards."},{"question":"Do we own the chatbot?","answer":"Yes. 100% code and data ownership."}]'::jsonb,
  1,
  true
),
(
  'automation',
  'Workflow Automation',
  'Connect your CRM, email, documents, and tools into automated workflows. Stop copying data between apps.',
  'software_ai',
  'Starting at $1,500',
  '["CRM automation", "Document workflows", "Data sync", "Email automation", "Custom dashboards"]'::jsonb,
  '["CRM automation (lead routing, follow-ups, deal updates)", "Document automation (invoices, contracts, approvals)", "Data sync between tools", "Email and notification automation", "Custom dashboards and reporting"]'::jsonb,
  '[{"industry":"Agencies","description":"Auto-route leads, trigger onboarding"},{"industry":"SaaS","description":"Signup → CRM → welcome email → Slack, automated"},{"industry":"Service businesses","description":"Client intake → proposal → invoice, hands-free"},{"industry":"E-commerce","description":"Order → fulfillment → tracking → review pipeline"}]'::jsonb,
  '[{"step":1,"title":"Audit","description":"Map current workflows, find opportunities"},{"step":2,"title":"Proposal","description":"Prioritized list, timeline, fixed price"},{"step":3,"title":"Build","description":"Implement with weekly check-ins"},{"step":4,"title":"Launch & handoff","description":"Go live, documentation, training"}]'::jsonb,
  '[{"question":"What tools do you work with?","answer":"n8n, Make, Zapier for no-code. Custom Node.js or Python for complex logic."},{"question":"Will it break if something changes?","answer":"We build error handling and monitoring into every automation."},{"question":"Can we modify them ourselves?","answer":"Yes. We document everything and use visual tools where possible."}]'::jsonb,
  2,
  true
),
(
  'web-saas',
  'Web & SaaS Development',
  'Custom web apps, MVPs, and dashboards built to your spec. From idea to production in weeks.',
  'software_ai',
  'Starting at $3,000',
  '["MVP development", "Custom dashboards", "API development", "White-label solutions", "Legacy modernization"]'::jsonb,
  '["MVP development (web apps, SaaS)", "Custom dashboards and admin panels", "API development and integrations", "White-label solutions for agencies", "Legacy system modernization"]'::jsonb,
  '[{"industry":"SaaS startups","description":"MVP to validate, then iterate"},{"industry":"Agencies","description":"White-label portals and dashboards"},{"industry":"Service businesses","description":"Custom CRM, booking, client management"},{"industry":"E-commerce","description":"Admin tools, inventory, analytics"}]'::jsonb,
  '[{"step":1,"title":"Discovery","description":"Requirements, wireframes, architecture"},{"step":2,"title":"Design & build","description":"UI/UX design, agile sprints, weekly demos"},{"step":3,"title":"QA & launch","description":"Testing, deployment, training"},{"step":4,"title":"Support","description":"Bug fixes, features, maintenance"}]'::jsonb,
  '[{"question":"How long for an MVP?","answer":"6–10 weeks typically. We scope aggressively to get you to market fast."},{"question":"Can you work with our existing code?","answer":"Yes. We audit it first and give an honest assessment."},{"question":"What happens after launch?","answer":"Monthly retainers for continued development, or ad-hoc support."},{"question":"Do we own the code?","answer":"Yes. 100% IP ownership. We work in your GitHub repo."}]'::jsonb,
  3,
  true
),

-- Creative services
(
  'design',
  'Graphic Design',
  'Branding, social media, presentations, and print — delivered in 24–48 hours.',
  'creative',
  'TODO_REAL_CONTENT',
  '["Branding", "Social media graphics", "Presentations", "Print design", "24–48 hour turnaround"]'::jsonb,
  '["Brand identity and guidelines", "Social media graphics", "Presentations and pitch decks", "Print design (business cards, flyers, brochures)", "Ad creatives"]'::jsonb,
  '[]'::jsonb,
  '[{"step":1,"title":"Brief","description":"Format, brand guidelines, references"},{"step":2,"title":"First draft","description":"Delivered in 24–48 hours"},{"step":3,"title":"Revisions","description":"Up to 2 rounds included"},{"step":4,"title":"Final files","description":"All source files in your formats"}]'::jsonb,
  '[{"question":"What formats?","answer":"AI, PSD, Figma, PDF, PNG, SVG, JPG. Source files always included."},{"question":"Who owns the files?","answer":"You do. Full ownership."},{"question":"What tools?","answer":"Figma, Illustrator, Photoshop, InDesign, Canva."},{"question":"Can you match our brand?","answer":"Yes. Send guidelines and we stay on-brand."}]'::jsonb,
  4,
  true
),
(
  'video',
  'Video Editing',
  'Social reels, YouTube edits, motion graphics, and brand videos — 48–72 hour turnaround.',
  'creative',
  'TODO_REAL_CONTENT',
  '["Social reels", "YouTube editing", "Motion graphics", "Brand videos", "48–72 hour turnaround"]'::jsonb,
  '["Social media reels and shorts", "YouTube video editing", "Motion graphics and animations", "Brand and explainer videos", "Subtitles and captions"]'::jsonb,
  '[]'::jsonb,
  '[{"step":1,"title":"Brief","description":"Footage, references, final look"},{"step":2,"title":"First draft","description":"Delivered in 48–72 hours"},{"step":3,"title":"Revisions","description":"Up to 2 rounds. Pacing, text, music, transitions"},{"step":4,"title":"Final files","description":"Platform-specific exports"}]'::jsonb,
  '[{"question":"What formats?","answer":"MP4, MOV, GIF, platform-specific. 720p to 4K."},{"question":"Stock footage/music?","answer":"We source royalty-free. Premium stock at cost."},{"question":"What tools?","answer":"Premiere Pro, After Effects, DaVinci Resolve, CapCut."},{"question":"Subtitles?","answer":"Yes. Burned-in captions and SRT files."}]'::jsonb,
  5,
  true
),
(
  'marketing',
  'Digital Marketing',
  'SEO, ads, social media, and email — monthly retainers with clear KPIs.',
  'creative',
  'TODO_REAL_CONTENT',
  '["SEO", "Paid ads", "Social media management", "Email marketing", "Monthly reporting"]'::jsonb,
  '["SEO (technical, on-page, content strategy)", "Paid ads (Google, Meta, LinkedIn)", "Social media management", "Email marketing (drips, newsletters)", "Analytics and reporting"]'::jsonb,
  '[]'::jsonb,
  '[{"step":1,"title":"Audit","description":"Current marketing, analytics, competitors"},{"step":2,"title":"Strategy","description":"Channel-by-channel plan with KPIs"},{"step":3,"title":"Execute","description":"Campaigns, content, channel management"},{"step":4,"title":"Report","description":"Monthly reports with next steps"}]'::jsonb,
  '[{"question":"How long for results?","answer":"SEO: 3–6 months. Paid ads: first week. We set expectations honestly."},{"question":"Long-term contract?","answer":"No. Month-to-month. Cancel anytime."},{"question":"What tools?","answer":"GA4, Search Console, Ahrefs, Semrush, Meta Business Suite, Mailchimp."},{"question":"Existing campaigns?","answer":"Yes. We audit and optimize, or build from scratch."}]'::jsonb,
  6,
  true
);
