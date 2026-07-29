import { isRouteErrorResponse, useRouteError } from "react-router";

export function RouteError() {
  const error = useRouteError();
  const description = isRouteErrorResponse(error)
    ? `${String(error.status)} ${error.statusText}`
    : "An unexpected application error occurred.";

  return (
    <main className="grid min-h-screen place-items-center p-6">
      <div className="w-full max-w-lg rounded-xl border p-8 text-center">
        <h1 className="text-lg font-semibold">Something went wrong</h1>
        <p className="text-muted-foreground mt-2 text-sm">{description}</p>
        <a
          href="/"
          className="bg-primary text-primary-foreground mt-5 inline-flex h-9 items-center rounded-md px-4 text-sm font-medium"
        >
          Return to dashboard
        </a>
      </div>
    </main>
  );
}
