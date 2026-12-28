# Stash & Grow — Product Roadmap

## Foundation delivered
- Standalone Next.js App Router application.
- Public website and promotional savings schedule.
- Supabase browser authentication for registration and login.
- Member landing area with verified-data-first presentation.
- Admin route with role lookup against `admin_members`.
- Supabase schema and row-level security provisioned in the connected project.

## Before accepting real money
- Confirm the club's legal form and regulatory status in Nigeria; obtain qualified Nigerian legal/compliance advice on any CBN, cooperative or other approvals that may apply.
- Publish signed member terms covering fees, contribution calendar, missed payments, maturity calculation, payout source, emergency withdrawal calculation, complaints and dispute handling.
- Independently reconcile advertised cashout figures against actual contributions and a documented, sustainable payout source. Do not represent a figure as guaranteed until substantiated.
- Approve a payment provider and settlement account in the club's legal name.
- Implement server-side payment initiation and signed webhook verification. Never accept client-submitted payment status or screenshots as proof of settlement.
- Implement a double-entry ledger, idempotent payment processing, reconciliation and immutable audit trail.
- Require maker-checker approval for refunds and payouts; one administrator must not both initiate and approve the same payout.
- Add privacy notice, consent, retention rules, access controls, incident response and backups.

## Engineering milestones
1. Server-side Supabase client, session refresh and protected route handling.
2. Member profile, membership status and plan-enrolment workflow.
3. Ledger-backed contribution schedule and payment provider integration.
4. Admin member operations, payment verification and reports.
5. Withdrawal request workflow with dual approval and reconciliation.
6. Automated tests, security review and production deployment.
