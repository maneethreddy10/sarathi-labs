# Sarathi Device Health Dashboard

A production-quality, frontend-only SaaS dashboard for monitoring IoT device health, managing machine complaints, and viewing analytics — built as a take-home assignment for the Software Development Internship at **Sarathi Labs**.

> **Live Demo**: Run locally with `npm run dev`

---

## Tech Stack

| Layer          | Technology                     |
| -------------- | ------------------------------ |
| Framework      | React 18                       |
| Build Tool     | Vite                           |
| Language       | TypeScript (strict mode)       |
| Styling        | Tailwind CSS v4                |
| UI Components  | Custom shadcn-inspired library |
| Icons          | Lucide React                   |
| Forms          | React Hook Form + Zod          |
| Notifications  | Sonner Toasts                  |
| Routing        | React Router DOM v7            |
| Date Utilities | date-fns                       |
| Persistence    | Browser LocalStorage           |

---

## Features

### Device Health Dashboard
- Real-time overview of 8 IoT machines with status, temperature, battery, and sync info
- Summary cards: Total Machines, Online, Offline, Needs Attention
- Color-coded status badges (green/red/orange)
- Battery level progress bars with threshold coloring
- Temperature warnings when above 8°C
- Human-readable last sync timestamps with tooltips
- Filter by status (All / Online / Offline / Needs Attention)
- Search by machine ID or name

### Complaint Tracker
- Full CRUD operations: Add, Edit, Resolve, Delete complaints
- Modal dialog forms with React Hook Form + Zod validation
- Priority levels: Low, Medium, High, Critical
- Status tracking: Open, In Progress, Resolved
- Six issue types: Machine Offline, Payment Issue, Product Stuck, Cooling Issue, Refill Required, Other
- Search, filter by status, sort by date
- Pagination (5 per page)
- Export complaints to CSV
- Confirmation dialog before delete

### Reports & Analytics
- Fleet uptime percentage
- Machine status breakdown with visual bars
- Complaints by priority distribution
- Issue type distribution cards
- Resolution rate metric

### UX Enhancements
- 🌙 Dark mode toggle (persisted to localStorage)
- 💀 Loading skeletons
- 📭 Empty state UI with contextual messaging
- 📱 Responsive layout design
- ✨ Hover animations and smooth transitions
- 🔔 Notification bell with ping animation
- 💡 Tooltips on interactive elements
- 📄 Pagination with ellipsis
- ↔️ Collapsible sidebar with padding adjustment

---

## Folder Structure

```
src/
├── components/
│   ├── complaints/
│   │   ├── complaint-form.tsx      # React Hook Form + Zod complaint form
│   │   └── complaint-table.tsx     # Complaint data table with actions
│   ├── dashboard/
│   │   ├── filter-tabs.tsx         # Segmented filter control
│   │   ├── machine-table.tsx       # Machine data table
│   │   └── stats-card.tsx          # Animated stats card
│   ├── layout/
│   │   ├── app-layout.tsx          # Shell layout (sidebar + topbar + outlet)
│   │   ├── sidebar.tsx             # Collapsible navigation sidebar
│   │   └── topbar.tsx              # Top bar with search, theme toggle, avatar
│   └── ui/
│       ├── badge.tsx               # Colored badge variants
│       ├── button.tsx              # Button with CVA variants
│       ├── card.tsx                # Card compound component
│       ├── dialog.tsx              # Dialog + Confirm dialog
│       ├── empty-state.tsx         # Empty state placeholder
│       ├── input.tsx               # Input + SearchInput
│       ├── pagination.tsx          # Page navigation
│       ├── progress-bar.tsx        # Auto-coloring progress bar
│       ├── select.tsx              # Styled native select
│       ├── skeleton.tsx            # Loading skeletons
│       ├── textarea.tsx            # Styled textarea
│       └── tooltip.tsx             # Hover tooltip
├── data/
│   └── index.ts                    # Hardcoded machines + initial complaints
├── hooks/
│   ├── index.ts                    # Barrel exports
│   ├── use-complaints.ts           # Complaint CRUD, filtering, pagination
│   ├── use-local-storage.ts        # Typed localStorage with cross-tab sync
│   └── use-theme.ts                # Dark mode management
├── lib/
│   └── utils.ts                    # cn() utility (clsx + tailwind-merge)
├── pages/
│   ├── complaints.tsx              # Complaint tracker page
│   ├── dashboard.tsx               # Device health dashboard page
│   ├── machines.tsx                # Machines inventory page
│   └── reports.tsx                 # Reports & analytics page
├── types/
│   └── index.ts                    # TypeScript interfaces and types
├── utils/
│   └── index.ts                    # Stats, formatting, CSV export utilities
├── App.tsx                         # Router + toast provider
├── index.css                       # Tailwind v4 + custom animations
├── main.tsx                        # React entry point
└── vite-env.d.ts                   # Vite type declarations
```

---

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd sarathi-labs

# Install dependencies
npm install
```

## How to Run

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173/`

---

## Assumptions

1. **Frontend-only**: No backend, no authentication, no database.
2. **LocalStorage persistence**: Complaints are persisted in browser localStorage. Clearing browser data will reset complaints to the initial seed data.
3. **Sample data**: 8 machines with realistic values are hardcoded. Machine data is read-only.
4. **Temperature threshold**: Temperatures above 8°C are flagged as high (red).
5. **Battery thresholds**: >60% = green, 30-60% = amber, <30% = red.
6. **Time references**: `lastSync` timestamps are generated relative to "now" for realistic display.
7. **Single user**: No multi-user or role-based access considerations.

---

## Future Improvements

- [ ] Real-time WebSocket integration for live machine telemetry
- [ ] Backend API with proper database (PostgreSQL/MongoDB)
- [ ] Authentication & RBAC (role-based access control)
- [ ] Machine detail drill-down page with historical charts
- [ ] Push notifications for critical alerts
- [ ] Bulk operations on complaints
- [ ] Advanced reporting with date range filters and chart.js/recharts
- [ ] Unit tests with Vitest + React Testing Library
- [ ] E2E tests with Playwright
- [ ] PWA support for offline access
- [ ] Internationalization (i18n)

---

## AI Usage Note

This project was developed with assistance from AI tools (Google Gemini / Claude) for:
- Initial project scaffolding and architecture
- Component structure and design patterns
- Code generation for boilerplate UI components
- TypeScript type definitions
- README and documentation generation

All generated code was reviewed, tested, and customized to meet the specific requirements of this assignment. The architectural decisions, design system choices, and overall application flow reflect intentional engineering judgment.

---

## License

This project is submitted as part of a take-home assignment for Sarathi Labs. All rights reserved.
