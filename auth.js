/**
 * Small Supabase Auth adapter for the static CodeQuest frontend.
 *
 * This uses Supabase's documented Auth REST endpoints so the app stays
 * dependency-free. The anon key can be exposed in a browser; authorization
 * must be enforced by Supabase RLS and never by this client code.
 */
(function setupCodeQuestAuth() {
  const config = window.CODEQUEST_SUPABASE_CONFIG || {};
  const publicKey = config.publishableKey || config.anonKey;
  const isConfigured = config.url && publicKey
    && !config.url.includes("YOUR_PROJECT_REF")
    && !publicKey.includes("YOUR_SUPABASE_");
  const sessionKey = "codequest-auth-session";
  const modal = document.querySelector("#auth-modal");
  const authButton = document.querySelector("#auth-button");
  const closeButton = document.querySelector("#auth-close");
  const googleButton = document.querySelector("#auth-google");
  const microsoftButton = document.querySelector("#auth-microsoft");
  const title = document.querySelector("#auth-title");
  const message = document.querySelector("#auth-message");

  if (!modal || !authButton) return;

  function getSession() {
    try {
      return JSON.parse(sessionStorage.getItem(sessionKey) || "null");
    } catch {
      return null;
    }
  }

  function setSession(session) {
    if (session) sessionStorage.setItem(sessionKey, JSON.stringify(session));
    else sessionStorage.removeItem(sessionKey);
    updateAuthButton();
  }

  function showMessage(text, kind = "") {
    message.textContent = text;
    message.className = `auth-message ${kind}`.trim();
  }

  function openModal() {
    modal.hidden = false;
    document.body.classList.add("modal-open");
    title.textContent = "Continue with an account";
    showMessage(isConfigured ? "" : "Add your Supabase URL and publishable key in supabase-config.js first.", isConfigured ? "" : "warning");
    googleButton.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    showMessage("");
  }

  function updateAuthButton() {
    const session = getSession();
    authButton.textContent = session?.user?.email ? "Log out" : "Sign up / Log in";
    authButton.dataset.authenticated = session?.user?.email ? "true" : "false";
  }

  async function requestAuth(path, body, accessToken = "") {
    const response = await fetch(`${config.url}/auth/v1/${path}`, {
      method: "POST",
      headers: {
        apikey: publicKey,
        "Content-Type": "application/json",
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
      body: JSON.stringify(body),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.msg || data.error_description || data.message || "Authentication failed.");
    return data;
  }

  async function getUser(accessToken) {
    const response = await fetch(`${config.url}/auth/v1/user`, {
      headers: { apikey: publicKey, Authorization: `Bearer ${accessToken}` },
    });
    if (!response.ok) return null;
    return response.json();
  }

  async function restoreOAuthSession() {
    // Supabase's browser OAuth flow returns tokens in the URL fragment. Read
    // them once, then immediately remove them from the address bar.
    if (!window.location.hash.includes("access_token=")) return false;
    const values = new URLSearchParams(window.location.hash.slice(1));
    const accessToken = values.get("access_token");
    const refreshToken = values.get("refresh_token");
    if (!accessToken || !refreshToken) return false;

    const session = {
      access_token: accessToken,
      refresh_token: refreshToken,
      expires_in: Number(values.get("expires_in") || 3600),
      token_type: values.get("token_type") || "bearer",
      user: await getUser(accessToken),
    };
    setSession(session);
    window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
    return true;
  }

  function startOAuth(provider) {
    if (!isConfigured) {
      openModal();
      showMessage("Supabase is not configured yet.", "error");
      return;
    }
    const redirectTo = `${window.location.origin}${window.location.pathname}`;
    const params = new URLSearchParams({
      provider,
      redirect_to: redirectTo,
      apikey: publicKey,
    });
    if (provider === "azure") params.set("scopes", "email");
    window.location.assign(`${config.url}/auth/v1/authorize?${params.toString()}`);
  }

  async function signOut() {
    const session = getSession();
    if (session?.access_token && isConfigured) {
      await requestAuth("logout", {}, session.access_token).catch(() => {});
    }
    setSession(null);
  }

  async function refreshSession() {
    const session = getSession();
    if (!session?.refresh_token || !isConfigured) return;
    try {
      const refreshed = await requestAuth("token?grant_type=refresh_token", { refresh_token: session.refresh_token });
      setSession(refreshed);
    } catch {
      // An expired/revoked refresh token should quietly sign the user out.
      setSession(null);
    }
  }

  authButton.addEventListener("click", () => (getSession() ? signOut() : openModal()));
  googleButton.addEventListener("click", () => startOAuth("google"));
  microsoftButton.addEventListener("click", () => startOAuth("azure"));
  closeButton.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && !modal.hidden) closeModal(); });
  restoreOAuthSession().finally(() => refreshSession().finally(updateAuthButton));
})();
