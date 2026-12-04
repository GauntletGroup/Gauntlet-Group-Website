# Project memory

## Product intent & audience

- Project for **Gauntlet Group** (`gauntlet-group.com`) — a single-page marketing site for an AI & IT automation business serving growing/UK small businesses.
- Uses Microsoft 365, Azure, n8n; sections: services, about, process, why-us, FAQ, book-call, contact.
- Also hosts AI agent discovery infrastructure: MCP server, A2A, DNS-AID (agent DNS discovery), ARD catalog (`/.well-known/ai-catalog.json`) for external agents/services.

## Brand personality & voice

- Technical, clear, instructional documentation tone for agent-protocol content.
- User communicates informally; prefers direct, structured breakdowns (tables/status summaries) over verbose prose.

## Visual design & UX direction

- Stack: Vite + React (JSX), Tailwind CSS, Lucide React icons; no extra UI/icon packages unless requested.
- Production-quality, non-generic designs expected when UI work is requested.
- SEO setup in index.html: title + meta description, full Open Graph (`og:image` at `/og-image.png`, locale `en_GB`), Twitter `summary_large_image` card, canonical URL, three JSON-LD schemas (Organization, WebSite, LocalBusiness with UK hours/phone), `lang="en"`, no-JS fallback H1/p, font preconnect/preload, security headers (nosniff, SAMEORIGIN, Referrer-Policy).
- Logo PNG asset exists in project; favicon updated to use it (was default `/vite.svg`), so tabs now show the Gauntlet Group logo.

## Decisions, constraints & rationale

- **Auth.md heading**: must be `# Auth.md` (capital M) for scanner recognition.
- **ARD catalog** (`/.well-known/ai-catalog.json`): top-level `host` object; entries need `displayName` and `representativeQueries`; URN pattern `urn:air:gauntlet-group.com:...`. Planned entries: MCP server, Agent Skills index (`/.well-known/agent-skills/index.json`), OpenAPI (`/api/mcp-openapi.json`), status (`/api/status.json`).
- **DNS-AID**: user handles manually via registrar; needs two SVCB records — `_index._agents` (alpn="https" port=443) and `_a2a._agents` (alpn="a2a" port=443), priority 1, target `gauntlet-group.com.` Netlify DNS UI lacks SVCB support.
- **DNS plan**: move DNS to Cloudflare (free) for SVCB + DNSSEC; keep Netlify for hosting. Current nameservers `dns1–4.p02.nsone.net` (NS1 via Netlify).
- **SEO audit findings**: sitemap `lastmod` stale (2026-07-20); robots.txt good with Content-Signal AI-training opt-out; no blog/content pages (limits long-tail reach for terms like "IT automation for small businesses UK").

## Open questions & assumptions

- Assumed user has registrar access to add DS record for DNSSEC.
- Assumed no separate NS1 account (Option B likely not viable).
- Verification URL: `https://cloudflare-dns.com/dns-query?name=_index._agents.gauntlet-group.com&type=SVCB`
- Favicon change may require user hard-refresh to clear cached Vite icon.
- Whether user wants blog/content pages added (open follow-up from SEO audit).
- Full scope of agent endpoints beyond the four catalog entries not yet confirmed.