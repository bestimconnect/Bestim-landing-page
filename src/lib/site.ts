// The live database only for the real site (set in next.config.ts); local runs and previews use the test one.
const live = process.env.NEXT_PUBLIC_LIVE_DB === "1";

// The one place for addresses and links. Change here, the whole site follows.
export const site = {
  url: "https://bestim-eg.com",
  connectUrl: "https://bestim-connect.com",
  email: "info@bestim-eg.com",
  // Public by design (Row-Level Security decides what they can do); the same values as the app and bestim-connect.
  supabaseUrl: live ? "https://wlepubflnjcguosicuak.supabase.co" : "https://btfjrrimrqksylznkglc.supabase.co",
  supabaseKey: live
    ? "sb_publishable_s_xwZlnjDKNFuIz6zdwbXQ_xnd7BYAw"
    : "sb_publishable_nveecVw9fH3_E_7MWrHBlg_QGJLM0pv",
};
