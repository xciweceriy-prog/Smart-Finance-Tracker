/* =========================================================
   config.js
   Central place for app-wide settings.
   Edit GOOGLE_SCRIPT_URL / SYNC_ENABLED below if you want the
   optional Google Sheets database sync (see google-apps-script/
   Code.gs + README.md). Discord notifications are configured
   by the user at runtime via the Settings panel in the app.
   ========================================================= */

const CONFIG = {
  // Optional Google Apps Script Web App URL for the Google Sheets
  // database sync. Leave empty to run in pure offline / Local
  // Storage mode.
  GOOGLE_SCRIPT_URL: "",
  SYNC_ENABLED: false,

  APP_NAME: "Smart Finance Tracker",

  CURRENCY: {
    code: "USD",
    symbol: "$",
    locale: "en-US",
  },

  THEME: {
    default: "dark", // "dark" | "light"
    storageKey: "sft_theme",
  },

  STORAGE_KEYS: {
    transactions: "sft_transactions",
    lastSync: "sft_last_sync",
    discordWebhookUrl: "sft_discord_webhook_url",
    discordNotifyEnabled: "sft_discord_notify_enabled",
    googleScriptUrl: "sft_google_script_url",
    sheetsSyncEnabled: "sft_sheets_sync_enabled",
  },

  CATEGORIES: {
    Income: ["Salary", "Bonus", "Freelance", "Investment", "Other"],
    Expense: [
      "Food",
      "Transport",
      "Shopping",
      "Entertainment",
      "Education",
      "Bills",
      "Other",
    ],
  },
};

// Freeze so the rest of the app can't accidentally mutate settings.
Object.freeze(CONFIG.CURRENCY);
Object.freeze(CONFIG.THEME);
Object.freeze(CONFIG.STORAGE_KEYS);
Object.freeze(CONFIG.CATEGORIES);
Object.freeze(CONFIG);
