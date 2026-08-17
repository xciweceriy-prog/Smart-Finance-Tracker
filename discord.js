/* =========================================================
   discord.js
   Sends transaction notifications to a Discord channel via an
   Incoming Webhook (Server settings -> Integrations -> Webhooks
   -> New Webhook -> Copy Webhook URL). Configured by the user
   at runtime in the Settings panel; nothing is sent unless a
   URL is saved and notifications are switched on.
   ========================================================= */

const Discord = {
  isConfigured() {
    return Boolean(Storage.getDiscordNotifyEnabled() && Storage.getDiscordWebhookUrl());
  },

  async _post(url, body) {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      // Discord returns 204 No Content on success.
      if (!response.ok && response.status !== 204) {
        throw new Error(`HTTP ${response.status}`);
      }
      return { ok: true };
    } catch (err) {
      console.warn("Discord webhook request failed:", err);
      return { ok: false, error: err.message };
    }
  },

  _embedFor(action, t) {
    const isIncome = t.type === "Income";
    const titles = {
      created: `🆕 New ${t.type.toLowerCase()} added`,
      updated: `✏️ ${t.type} updated`,
      deleted: `🗑️ ${t.type} deleted`,
    };
    return {
      title: titles[action] || "Transaction changed",
      color: isIncome ? 0x22c97a : 0xfb5c6a,
      fields: [
        { name: "Title", value: t.title || "—", inline: true },
        { name: "Category", value: t.category || "—", inline: true },
        {
          name: "Amount",
          value: `${isIncome ? "+" : "−"} ${Utils.formatCurrency(t.amount)}`,
          inline: true,
        },
        { name: "Date", value: Utils.formatDate(t.date) || "—", inline: true },
      ],
      footer: { text: "Smart Finance Tracker" },
      timestamp: new Date().toISOString(),
    };
  },

  notifyCreated(t) {
    if (!this.isConfigured()) return;
    this._post(Storage.getDiscordWebhookUrl(), { embeds: [this._embedFor("created", t)] });
  },

  notifyUpdated(t) {
    if (!this.isConfigured()) return;
    this._post(Storage.getDiscordWebhookUrl(), { embeds: [this._embedFor("updated", t)] });
  },

  notifyDeleted(t) {
    if (!this.isConfigured()) return;
    this._post(Storage.getDiscordWebhookUrl(), { embeds: [this._embedFor("deleted", t)] });
  },

  /** Send a one-off test message to a given URL (used by the "Test connection" button). */
  async sendTest(url) {
    return this._post(url, {
      content: "✅ **Smart Finance Tracker** is now connected to this channel.",
    });
  },
};
