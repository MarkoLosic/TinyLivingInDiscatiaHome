function parseCookies(header = "") {
  return Object.fromEntries(
    header
      .split(";")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const idx = part.indexOf("=");
        return idx === -1 ? [part, ""] : [part.slice(0, idx), decodeURIComponent(part.slice(idx + 1))];
      }),
  );
}

function renderPopup(status, payload) {
  const message = `authorization:github:${status}:${JSON.stringify(payload)}`;
  return `<!doctype html>
<html>
  <head><meta charset="utf-8" /><title>Prijava</title></head>
  <body>
    <script>
      (function () {
        function receiveMessage(e) {
          window.opener.postMessage(${JSON.stringify(message)}, e.origin);
          window.removeEventListener("message", receiveMessage, false);
          window.close();
        }
        window.addEventListener("message", receiveMessage, false);
        window.opener.postMessage("authorizing:github", "*");
      })();
    </script>
  </body>
</html>`;
}

export default async function handler(req, res) {
  const clientId = process.env.OAUTH_CLIENT_ID;
  const clientSecret = process.env.OAUTH_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    res.status(500).send("Missing OAUTH_CLIENT_ID or OAUTH_CLIENT_SECRET environment variable in Vercel.");
    return;
  }

  const { code, state } = req.query || {};
  const cookies = parseCookies(req.headers.cookie);

  if (!code || !state || cookies.cms_oauth_state !== state) {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.status(400).send(renderPopup("error", { error: "Invalid OAuth state or missing code." }));
    return;
  }

  try {
    const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
      }),
    });

    const data = await tokenResponse.json();
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Set-Cookie", "cms_oauth_state=; Path=/api/callback; HttpOnly; SameSite=Lax; Secure; Max-Age=0");

    if (data.error || !data.access_token) {
      res.status(401).send(renderPopup("error", { error: data.error_description || data.error || "OAuth failed" }));
      return;
    }

    res.status(200).send(renderPopup("success", { token: data.access_token, provider: "github" }));
  } catch (err) {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.status(500).send(renderPopup("error", { error: String(err) }));
  }
}
