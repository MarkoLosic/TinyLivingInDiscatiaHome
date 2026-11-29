import crypto from "node:crypto";

export default function handler(req, res) {
  const clientId = process.env.OAUTH_CLIENT_ID;
  if (!clientId) {
    res.status(500).send("Missing OAUTH_CLIENT_ID environment variable in Vercel.");
    return;
  }

  const state = crypto.randomBytes(16).toString("hex");
  const proto = req.headers["x-forwarded-proto"] || "https";
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const redirectUri = `${proto}://${host}/api/callback`;

  res.setHeader(
    "Set-Cookie",
    `cms_oauth_state=${state}; Path=/api/callback; HttpOnly; SameSite=Lax; Secure; Max-Age=600`,
  );

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: "repo,user",
    state,
  });

  res.redirect(302, `https://github.com/login/oauth/authorize?${params.toString()}`);
}
