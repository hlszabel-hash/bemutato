/* Közös Supabase beállítás minden demó oldalhoz.
   Az anon kulcs nyilvános; a jogosultságokat az adatbázis RLS szabályai védik
   (site_admins = minden oldalt szerkeszthet, site_editors = csak a saját oldalát). */
window.SE_CONFIG = {
  supabaseUrl: "https://wtqktrowoygixclddvff.supabase.co",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind0cWt0cm93b3lnaXhjbGRkdmZmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3OTg2MTAsImV4cCI6MjExMTM3NDYxMH0.21YAwBvrBO8a90nQB41kff63dE6PQKNzfNYB_FQ2RE4",
  table: "site_content",
  messages: "site_messages",
  bucket: "sites"
};
