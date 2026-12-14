// Stratagem backend connection point.
// The cloud API URL will be configured here after the backend is deployed.
// Never place passwords, private tokens, or secret API keys in browser JavaScript.

window.StratagemAPI = {
  baseUrl: "",

  async healthCheck() {
    if (!this.baseUrl) {
      return { connected: false, message: "Backend not configured yet." };
    }

    try {
      const response = await fetch(`${this.baseUrl}/health`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      return { connected: false, message: error.message };
    }
  }
};
