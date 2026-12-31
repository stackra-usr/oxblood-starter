import { policyQuery } from "@oxblood/commerce/policy";
import { quoteReceipt } from "@oxblood/commerce/quote";

/**
 * Stateless Fetch adapter. Price policy stays on the server. Reject extra
 * inputs such as client totals and never treat a quote as a payment.
 */
export function handleQuote(request: Request, policy = {threshold: 5000, fee: 600}): Response {
  const url = new URL(request.url);
  const headers = new Headers({ "cache-control": "no-store", "x-content-type-options": "nosniff" });
  const error = (status: number, message: string) => Response.json({ error: message }, { status, headers });
  if (url.pathname !== "/api/quote" && url.pathname !== policyQuery.path) return error(404, "Unknown route");
  if (request.method !== "GET") {
    headers.set("Allow","GET");
    return error(405,"Use GET");
  }
  if (url.pathname === policyQuery.path) return Response.json({threshold: policy.threshold, fee: policy.fee}, {headers});
  const params = url.searchParams;
  for (const key of params.keys()) {
    if (!["quantity","voucherCents"].includes(key) || params.getAll(key).length !== 1) return error(400, "Unexpected or duplicate field");
  }
  const quantity = params.get("quantity") ?? "";
  const voucher = params.get("voucherCents") ?? "0";
  if (![quantity,voucher].every(value => /^\d{1,9}$/.test(value))) return error(400, "Use integer quantity and voucherCents");
  const receipt = quoteReceipt(Number(quantity), Number(voucher), policy.threshold, policy.fee);
  return Response.json(receipt,{status: receipt.ok ? 200 : 422,headers});
}
