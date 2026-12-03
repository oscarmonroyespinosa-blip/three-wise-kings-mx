/* Public configuration. Nothing here is a secret:
   - the Supabase publishable key is designed to be exposed in a web page and can only do what the database rules allow;
   - the webhook URL can only create a row in the private intake table (rows without a matching claim are discarded). */
window.__CONFIG = {
  supabaseUrl: "https://xkwwwmvdwfndowrlxdey.supabase.co",
  supabaseKey: "sb_publishable_aZ0nFEVARG4_H43G3yrheQ_6hFTGxYO",
  hookPrivate: "https://hooks.airtable.com/workflows/v1/genericWebhook/applM8j2fu7vZ8GWo/wflDY9a4Fq1SVGHsf/wtrJZgOoZxdm93GxV"
};
