# Customer Service Portal

## Current State
New project with empty backend and default frontend scaffold.

## Requested Changes (Diff)

### Add
- Landing page with hero section, service icons, nav, and footer
- Complaint submission form with auto-generated ticket ID
- Priority logic: Internet → High (few hours), Call → Medium (1-2 days), Billing/Other → Low (2-3 days)
- Status tracking page: user enters ticket ID to see status
- Admin dashboard: view all complaints, filter by priority/status, update status
- Role-based access: admin vs. regular user (via authorization component)

### Modify
- Backend main.mo: add complaint management actors

### Remove
- Default placeholder content

## Implementation Plan
1. Backend: Complaint actor with CRUD, ticket ID generation, priority/resolution logic, admin role check
2. Frontend: Landing page, complaint form, track status page, admin dashboard
3. Wire authorization for admin panel access control
