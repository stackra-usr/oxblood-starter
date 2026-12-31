import { AppLayout } from "./layouts/app-layout.tsx";
import { QuotePage } from "./pages/quote-page.tsx";

/** Compose the current page inside the shared application layout. */
export function App() {
  return (
    <AppLayout>
      <QuotePage />
    </AppLayout>
  );
}
