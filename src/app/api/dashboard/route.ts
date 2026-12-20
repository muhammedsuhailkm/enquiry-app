import { query, route } from "@/lib/api";
import { dashboard, pipeline } from "@/lib/analytics";
import { isAdmin } from "@/lib/authz";
import { dateRangeQuery } from "@/lib/validators";

/**
 * Admin: whole company (optionally ?salespersonId=). Employee: always their own numbers.
 * `pipeline` = the "Quotes pending" and "Projects in progress" tables (same scope + filters).
 */
export const GET = route(async ({ req, user }) => {
  const q = query(req, dateRangeQuery);
  const salespersonId = isAdmin(user) ? q.salespersonId : user.id;
  const f = { ...q, salespersonId };
  const [d, p] = await Promise.all([dashboard(f), pipeline(f)]);
  return { scope: salespersonId ? "salesperson" : "all", salespersonId, ...d, pipeline: p };
});
