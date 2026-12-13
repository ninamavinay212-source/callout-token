// Token server: app ko LiveKit room join karne ka token deta hai.
// API secret kabhi app ke andar mat daalna, sirf yahan (server pe).
const express = require("express");
const { AccessToken } = require("livekit-server-sdk");

const app = express();
const API_KEY = process.env.LIVEKIT_API_KEY;
const API_SECRET = process.env.LIVEKIT_API_SECRET;

app.get("/", (_req, res) => res.send("CallOut token server OK"));

app.get("/token", async (req, res) => {
  const room = String(req.query.room || "");
  const name = String(req.query.name || "Player").slice(0, 16);

  if (!/^\d{4}$/.test(room)) return res.status(400).send("room must be 4 digits");

  const at = new AccessToken(API_KEY, API_SECRET, {
    identity: `${name}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    ttl: "2h",
  });
  at.addGrant({
    roomJoin: true,
    room: `squad-${room}`,
    canPublish: true,
    canSubscribe: true,
  });
  res.send(await at.toJwt());
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Token server on :${port}`));
