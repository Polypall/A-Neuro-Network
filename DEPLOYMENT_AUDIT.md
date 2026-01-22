
# A-Neuro-Network Deployment & Security Audit

## I. Deployment Engineering Analysis (Vercel vs. Render)

1. **Vercel Serverless Safety**: Yes, the frontend can run on Vercel safely. However, if using real-time features beyond polling (like raw WebSockets), a persistent server is better.
2. **Why**: Vercel functions are stateless and have short execution limits. Real-time chat usually benefits from long-lived connections (WebSockets).
3. **What will break**: If you implement a custom Node.js WebSocket server within the Vercel project, it will fail because Vercel doesn't support persistent socket connections in serverless functions.
4. **Best Architecture**: 
   - **Frontend**: Vercel (static React hosting).
   - **Backend/Database**: Supabase (PostgreSQL + Realtime). This removes the need for a custom Render backend entirely as Supabase handles the persistence and sockets.
5. **Min Expectations**: 512MB RAM / 0.5 vCPU for the frontend. Supabase handles the heavy lifting.
6. **Workers**: None used in the current scope.

## II. Supabase Audit

- **Pattern**: Use `createClient` with `process.env.SUPABASE_URL` and `process.env.SUPABASE_ANON_KEY`.
- **Checklist**: 
  1. Enable RLS on all tables.
  2. Create Policies for "Users can only edit their own profile".
  3. Set up Storage Buckets for profile pictures with restricted file types (JPEG/JPG).
- **Env Variables**: `SUPABASE_URL`, `SUPABASE_ANON_KEY`.

## III. Production Startup (Render)

- **Start Command**: `npm run start` or `serve -s build`.
- **Entry Point**: `index.html` (served via static provider).
- **Port**: 80 or 443 (standard HTTPS).
- **Misconfiguration**: Forgetting to set up "Rewrite all requests to index.html" (Single Page App routing).

## IV. Security Engineering Report

1. **Secrets identified**: Supabase API Keys, Gemini API Key (if used for moderation).
2. **Classification**: `SUPABASE_ANON_KEY` is safe for client. `SUPABASE_SERVICE_ROLE` is SERVER-ONLY.
3. **Hardened Architecture**: Use a backend proxy (Vercel Edge Functions) for sensitive API calls (like Gemini moderation) to hide the API Key.
4. **Data Encryption**: Encrypt user email addresses at rest in the DB. Use standard TLS 1.3 for data in transit.
5. **Top 10 Security Fixes**:
   1. Implement strict RLS (Row Level Security).
   2. Sanitize all user-uploaded text to prevent XSS.
   3. Validate Image MIME types server-side.
   4. Use Rate Limiting on the report button.
   5. Never store passwords in plain text (Supabase Auth handles this).
   6. Remove all console.logs in production.
   7. Set Content Security Policy (CSP) headers.
   8. Use UUIDs instead of sequential IDs for posts.
   9. Validate JWT tokens on every sensitive request.
   10. Prevent "lurking" by requiring Auth to view any group content.

## V. Final Classification

**A) Static / Serverless Safe (Vercel Only)**
*Justification*: By utilizing Supabase as the BaaS (Backend as a Service), the application logic remains client-side or within edge functions, eliminating the need for a managed persistent Node.js server. This provides the best latency and cost-efficiency.
