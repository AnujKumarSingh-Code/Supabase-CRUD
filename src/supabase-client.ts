import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://nnonhfxpkvprhbidcmzs.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ub25oZnhwa3ZwcmhiaWRjbXpzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk2Nzk5NDgsImV4cCI6MjA3NTI1NTk0OH0.Xkn50xs3N0r0kbODDxp1b57xKH9PhoEm_mITPMqhSaA"
);
