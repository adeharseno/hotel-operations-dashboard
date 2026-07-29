import { Toaster } from "sonner";
import { AppRouter } from "@/app/router";

export function App() {
  return (
    <>
      <AppRouter />
      <Toaster closeButton richColors position="top-right" />
    </>
  );
}
