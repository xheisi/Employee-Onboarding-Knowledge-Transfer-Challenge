// Single Supabase client (OWNER: Person 1). Everyone imports from here, nobody creates their own.
// Returns null when env vars are missing so the app still runs on mock data.
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const supabase = url && publishableKey
  ? createClient(url, publishableKey)
  : null;
