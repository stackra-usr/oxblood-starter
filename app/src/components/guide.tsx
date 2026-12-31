import { useRef } from "react";

/** Native dialogs provide focus containment, Escape and focus restoration. */
export function Guide() {
  const dialog = useRef<HTMLDialogElement>(null);
  return <>
    <button className="guide" type="button" onClick={() => dialog.current?.showModal()}>Quick start <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 13 13 3M4 3h9v9" /></svg></button>
    <dialog ref={dialog} aria-labelledby="guide-heading">
      <form method="dialog"><button aria-label="Close guide">×</button></form>
      <h2 id="guide-heading">Make it yours.</h2>
      <p>Start the local workspace with Node 24 and pnpm.</p>
      <code>pnpm start</code>
      <p>Change the free shipping comparison in the rule below. Save to see the calculator reload.</p>
      <code>packages/commerce/src/quote/shipping.rule.ts</code>
      <p>Verify the rules, types and production build.</p>
      <code>pnpm check</code>
    </dialog>
  </>;
}
