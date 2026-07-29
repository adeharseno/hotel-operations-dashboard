# Hotel Operations Dashboard

A frontend application for hotel staff to monitor daily operations and manage guest service requests. The project focuses on the core workflow required for the assignment, including operational metrics, searchable and filterable orders, SLA monitoring, payment issues, order details, and controlled status updates.

## Tech Stack

* Bun for package management
* React 19 + TypeScript
* Vite
* Tailwind CSS v4
* React Router v7
* Radix Dialog for the order details drawer
* Sonner for toast notifications
* Vitest, Testing Library, ESLint, and Prettier

## Getting Started

```bash
bun install
bun run dev
```

The application runs at `http://localhost:3000`.

## Tests and Quality Checks

```bash
bun run test
bun run check
```

The `check` command runs formatting, linting, TypeScript type checking, unit tests, and a production build.

## Features

* Dashboard with daily metrics, average order value, top-selling services, and recent orders
* Search by guest name, room number, or order ID
* Combined search and filtering by order status and service
* Sort orders by newest or oldest
* Responsive order details drawer
* Controlled order lifecycle (New → Acknowledged → In Progress → Completed)
* Cancel any non-final order with confirmation
* SLA warning for orders that stay in **New** for more than 15 minutes
* Failed payments highlighted for easier prioritization
* Loading, empty, error, retry, and success states
* Async status updates with pending, success, and error feedback
* Responsive layout for desktop and mobile

## Project Structure

```text
src/
  app/          Router setup
  components/   Shared UI and layout
  features/     Dashboard and Orders features
  hooks/        Reusable data loading hooks
  mocks/        Mock API and sample data
  types/        Shared TypeScript types
  utils/        Utility functions
```

I kept the project structure fairly simple. Business logic such as order lifecycle, filtering, and SLA calculation lives close to the feature that uses it. Shared components are only extracted when they're reused across multiple screens or help keep a page easier to maintain.

## Technical Decisions

### State Management

I kept search, filters, sorting, selected order, and pending action state inside the Orders page because no other part of the application needs to access them.

Instead of introducing a global state library, I used React state since it keeps the data flow straightforward for this size of application.

Loading, error, retry, and data fetching logic are handled by a small reusable hook to avoid repeating the same async state management across pages.

### Data and API

The project uses a mock API that returns promises with a short delay to simulate real backend requests. This allows the UI to behave the same way it would with an actual API, including loading and error states.

Pages communicate with API functions rather than importing mock data directly, making it easier to replace the mock implementation with real HTTP requests later.

For status updates, I wait for the API response before updating the UI. This avoids showing a successful status change if the request eventually fails.

### Loading and Error Handling

Both Dashboard and Orders display loading skeletons while data is being fetched.

If a request fails, the page shows a dedicated error state with a retry button. Status actions are disabled while a request is in progress, and failed updates keep the previous order state while displaying an error toast.

The following URLs can be used to simulate different failure scenarios:

* `/?error=dashboard`
* `/orders?error=orders`
* `/orders?error=update`

For page-level failures, clicking **Try Again** removes the error flag and fetches the data again.

### Business Rules

Order lifecycle rules are separated from the UI and covered by unit tests.

Orders can only move forward one step at a time:

```
New
↓
Acknowledged
↓
In Progress
↓
Completed
```

Completed and Cancelled are final states. Any order that hasn't reached a final state can still be cancelled.

An SLA breach occurs when an order stays in the **New** status for more than 15 minutes. Once the order moves to another status, it is no longer considered overdue, regardless of its original creation time.

## Assumptions

* A single staff member is managing one hotel.
* All prices use the same currency.
* Amount represents the total order value.
* Revenue today is based on completed and paid orders from the dashboard data.
* Average order value excludes cancelled orders.
* Mock timestamps represent the current hotel business day.
* Authentication, permissions, refunds, taxes, and inventory management are outside the scope of this assignment.
* Status changes are stored only in memory and reset after refreshing the page.

## Trade-offs

* Dashboard metrics are returned by the mock API instead of being recalculated after each local order update. In a production system, these values would come from the backend.
* Since the dataset is small, client-side filtering and sorting are sufficient. If the number of orders grows significantly, I would switch to server-side filtering or virtualization.
* The table uses horizontal scrolling on smaller screens instead of maintaining a separate mobile card layout.
* Order cancellation uses the native browser confirmation dialog. It keeps the implementation simple, although a custom dialog would provide a more consistent user experience.
* Libraries such as TanStack Query, React Hook Form, and Zod were intentionally left out because the project doesn't yet need advanced caching or complex form validation. I'd consider adding them once the application grows.

## If I Had One More Day

* Replace the mock API with a typed backend client.
* Add request cancellation using `AbortController`.
* Add integration tests covering loading, retry, status updates, and cancellation.
* Keep dashboard metrics synchronized after order updates.
* Persist search, filters, and sorting in the URL.
* Add pagination or table virtualization for larger datasets.
* Replace the native confirmation dialog with a custom accessible dialog.
* Run a full accessibility audit and improve keyboard navigation.
* Add authentication and tenant-based data isolation.
