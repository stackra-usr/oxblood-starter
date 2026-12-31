import { useEffect } from "react";
import { liveQuery } from "@oxblood/clients";
import { useLiveQuery } from "@oxblood/clients/react";
import { connectEvents } from "@oxblood/clients/web";
import { parsePolicy, policyQuery } from "@oxblood/commerce/policy";

const policy = liveQuery({
  ...policyQuery,
  async read(signal) {
    const result = await fetch(policyQuery.path, { signal, cache: "no-store" });
    if (!result.ok) throw new Error("Shipping policy unavailable");
    return parsePolicy(await result.json());
  },
});

/** The stream contains only invalidations. Re-read the public policy on reconnection. */
export function usePolicy() {
  const snapshot = useLiveQuery(policy);
  useEffect(() => {
    if (import.meta.env.DEV) return connectEvents(policy, "/api/events");
    return undefined;
  }, []);
  return import.meta.env.DEV ? snapshot : undefined;
}
