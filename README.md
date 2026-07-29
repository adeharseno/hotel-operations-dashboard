# Hotel Operations Dashboard

A focused frontend for hotel staff to monitor daily operations and process guest
service requests. It covers the assignment's core workflow: operational metrics,
searchable and filterable orders, SLA visibility, payment issues, order details, and
controlled status updates.

## Tech stack

- Bun for package management and project scripts
- React 19 and TypeScript
- Vite
- Tailwind CSS v4
- React Router v7
- Radix Dialog for the order drawer
- Sonner for action feedback
- Vitest, Testing Library, ESLint, and Prettier

## Getting started

```bash
bun install
bun run dev
```

The application is available at `http://localhost:3000`.

## Tests and quality checks

```bash
bun run test
bun run check
```

`check` runs formatting, linting, TypeScript, unit tests, and a production build.

## Features

- Dashboard metrics, average order value, top-selling services, and recent orders
- Search by guest name, room number, or order ID
- Status and service filters that work together with search
- Newest and oldest sorting
- Full order details in a responsive drawer
- Enforced lifecycle: New → Acknowledged → In Progress → Completed
- Cancellation from any non-final state with confirmation
- SLA highlighting for orders that remain New for more than 15 minutes
- Clear failed-payment prioritisation
- Loading, empty, error, retry, and success states
- Async status updates with pending, success, and failure feedback
- Responsive sidebar, filters, table, and drawer

## Project structure

```text
src/
  app/          Router setup
  components/   Shared UI and application layout
  features/     Dashboard, orders, and their business rules
  hooks/        Reusable asynchronous data state
  mocks/        Mock data and simulated API
  types/        Shared domain types
  utils/        Formatting and class-name utilities
```

The structure is intentionally shallow. Business rules such as order lifecycle,
filtering, and SLA calculation live beside the feature that uses them. Shared
components are extracted only when used by more than one screen or when they make a
larger screen easier to read.

## Technical decisions

### State management

Search, filters, sorting, the selected order, and pending action state are local to the
Orders page because no unrelated screen needs to mutate them. Async loading, error,
data, and retry behaviour is handled by one small reusable hook.

A global state library was intentionally avoided. The current state has a single clear
owner, and adding global state would introduce more indirection than value for this
scope.

### Data and API approach

The mock API returns promises with a short delay so the UI behaves like it is talking
to a backend. Pages depend on API functions rather than importing JSON directly. This
keeps the mock replaceable by real HTTP requests without restructuring the UI.

Status updates wait for the simulated API response before changing local data. This is
a deliberate non-optimistic approach: hotel staff should not see an order transition
as complete when the server has rejected it.

### Loading and error handling

Dashboard and Orders display loading skeletons during retrieval. A failed request
shows a dedicated error state and retry action. Status actions disable their controls
while pending; failures preserve the previous order and show an error toast.

The following URLs make failure states deterministic and easy to review:

- `/?error=dashboard`
- `/orders?error=orders`
- `/orders?error=update`

For page-level failures, **Try again** removes the error flag and reloads the data.

### Business rules

Order lifecycle transitions are defined separately from the UI and tested. Users can
only advance one stage at a time. Completed and Cancelled are final states, while
cancellation is available from any non-final state.

An SLA breach means an order has remained New for more than 15 minutes. Acknowledged,
In Progress, Completed, and Cancelled orders are not marked as breached, even if their
original order time is older.

## Assumptions

- One staff user is viewing one hotel and one currency.
- Amount represents the total order amount, not a per-item price.
- Revenue today includes completed, paid orders in the supplied dashboard data.
- Average order value excludes cancelled orders.
- Mock timestamps represent the hotel's current operating day.
- Authentication, permissions, taxes, refunds, and inventory are outside this
  assignment's scope.
- Status changes made in the browser do not persist after a page refresh because there
  is no backend.

## Trade-offs

- The dashboard summary is supplied as mock API data instead of recalculated after
  every local order update. In production, the backend would be the source of truth
  for operational metrics.
- The dataset is small, so client-side filtering and sorting are appropriate.
  Server-side queries or table virtualisation would be premature here.
- The table uses horizontal scrolling on narrow screens instead of maintaining a
  second mobile-only card layout.
- A native confirmation prompt is used for cancellation. It is accessible and
  sufficient for the timebox, though a product-specific dialog would offer better
  visual consistency.
- TanStack Query, React Hook Form, and Zod were not added because this implementation
  has a small read surface and no complex form. They would be reconsidered when real
  API caching and validation requirements exist.
- Bonus features such as authentication, pagination, real-time updates, and URL-based
  filters were intentionally left out to prioritise the core workflow.

## With one more day

1. Replace the mock API with a typed backend client and add request cancellation.
2. Add integration tests for loading, retry, status actions, and cancellation.
3. Reconcile dashboard metrics after order mutations or invalidate backend queries.
4. Persist search, filters, and sorting in the URL.
5. Add pagination or virtualisation for large hotel order volumes.
6. Replace the native cancellation prompt with an accessible branded dialog.
7. Run an accessibility audit and test complete keyboard workflows.
8. Add authentication and scope all requests by hotel or tenant.
