/**
 * Portfolio projects: list + detail copy. Add new entries by extending this array.
 * `id` becomes the URL segment: /projects/<id>
 */
export const projects = [
  {
    id: 'atlas-dashboard',
    title: 'Atlas Dashboard',
    summary:
      'A real-time analytics dashboard for small teams. Built with responsive charts, role-based views, and export to CSV.',
    stack: ['React', 'Vite', 'D3.js'],
    detail: {
      tagline: 'Analytics that stay fast as your data grows.',
      role: 'Lead frontend engineer',
      timeline: '6 months · 2024',
      overview:
        'Atlas helps small teams see product and usage metrics without wiring up a full BI stack. The app loads chart definitions from configuration so PMs can adjust dashboards without deploys.',
      problem:
        'Stakeholders were exporting spreadsheets from three tools and reconciling by hand each week. We needed one place with live data and permissions that matched our org structure.',
      solution:
        'We built a React SPA on top of a GraphQL API, with D3 for custom visuals and a lightweight role layer keyed off SSO groups. CSV export runs in the browser for saved views.',
      highlights: [
        'Cut time-to-insight for weekly reviews from hours to minutes.',
        'Dashboard configs versioned in Git for review and rollback.',
        'Accessibility pass on charts (text alternatives, keyboard focus).',
      ],
      links: {
        live: 'https://example.com',
        repo: 'https://github.com',
      },
    },
  },
  {
    id: 'northwind-api',
    title: 'Northwind API',
    summary:
      'RESTful service with authentication, pagination, and OpenAPI docs. Deployed with CI and integration tests.',
    stack: ['Node.js', 'PostgreSQL', 'Docker'],
    detail: {
      tagline: 'A dependable API surface for internal tools.',
      role: 'Backend engineer',
      timeline: '4 months · 2023',
      overview:
        'Northwind exposes catalog and order data to internal apps through a consistent JSON API. OpenAPI specs are generated from route definitions so client code stays in sync.',
      problem:
        'Several services talked directly to legacy databases with duplicated query logic and no shared contract. Errors were hard to trace and pagination behavior differed per consumer.',
      solution:
        'We introduced a Node service with a repository layer, cursor-based pagination, and JWT auth. Docker Compose mirrors production for local dev; CI runs migrations and API tests on every PR.',
      highlights: [
        'Single source of truth for business rules around orders.',
        'Integration tests against a disposable Postgres instance in CI.',
        'Reduced duplicate SQL across teams by centralizing queries.',
      ],
      links: {
        repo: 'https://github.com',
      },
    },
  },
  {
    id: 'lumen-mobile',
    title: 'Lumen Mobile',
    summary:
      'Cross-platform companion app for habit tracking with offline sync and push reminders.',
    stack: ['React Native', 'TypeScript'],
    detail: {
      tagline: 'Habits that work when the network does not.',
      role: 'Mobile engineer',
      timeline: '8 months · 2022–2023',
      overview:
        'Lumen is a React Native app for tracking daily habits with streaks, reminders, and a simple offline queue that syncs when connectivity returns.',
      problem:
        'Users wanted to check in on commutes and flights where connectivity is spotty. Losing progress after a failed sync was the top complaint in store reviews.',
      solution:
        'We persisted actions locally first, then reconciled with the server using timestamps and conflict rules. Push notifications use platform channels with quiet hours respected.',
      highlights: [
        'Offline-first UX with explicit sync status in the UI.',
        'Shared TypeScript types between app and API clients.',
        'Beta program with TestFlight and Play internal testing.',
      ],
      links: {
        live: 'https://example.com',
      },
    },
  },
]

export function getProjectById(id) {
  return projects.find((p) => p.id === id) ?? null
}
