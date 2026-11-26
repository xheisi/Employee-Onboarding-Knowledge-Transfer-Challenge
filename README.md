<!-- Project overview + quick start. Replace the TODO sections before the Day 1 cutoff (Git handover). -->
# Onboarding Control Center

Hackathon prototype: one Next.js app with six stakeholder views (PMO, Technical Lead, Line Manager, HR, Employee, Management) over fictional onboarding data.

## Quick start
1. Install Node.js LTS from https://nodejs.org
2. `npm install`
3. Copy `.env.example` to `.env.local` (optional: the app runs on mock data without it)
4. `npm run dev` then open http://localhost:3000

## Supabase (Person 1)
Run `database/schema.sql` then `database/seed.sql` in the Supabase SQL Editor and put the URL and anon key in `.env.local`.

## TODO before handover
- Architecture summary
- What is real vs simulated
- Limitations and next improvement
- Link to docs/AGENT_SPEC.md
