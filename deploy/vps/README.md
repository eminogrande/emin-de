# VPS hosting (production since 2026-12-16)

Production moved off Cloudflare Workers to a self-hosted VPS running Caddy + a systemd Node origin.
Cloudflare Workers/Pages/R2 for this account were deleted on 2026-12-16; the Cloudflare deploy workflow
is disabled (see `.github/workflows/deploy.yml`). GitHub remains the source of truth.

## Layout on the VPS

- Repo checkout: `/srv/emin-de` (built `dist/` is the docroot).
- Origin: `node server.mjs` on `127.0.0.1:4321` (in-memory rate limit, markdown negotiation, Link headers).
- TLS + reverse proxy: Caddy, site block in `Caddyfile.snippet`.
- Service: `emin-de.service` installed at `/etc/systemd/system/emin-de.service`.

## Deploy / update

```sh
cd /srv/emin-de
git pull --ff-only
npm ci --no-audit --no-fund
npm run build          # Astro + sharp; ~5 min CPU on a 4-vCPU box
sudo systemctl restart emin-de
```

## First-time install

```sh
sudo cp deploy/vps/emin-de.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now emin-de
# Append deploy/vps/Caddyfile.snippet to /etc/caddy/Caddyfile, then:
sudo caddy validate --config /etc/caddy/Caddyfile && sudo systemctl reload caddy
# Open the firewall so Caddy can complete ACME http-01 / tls-alpn-01:
sudo ufw allow 80/tcp && sudo ufw allow 443/tcp
```

DNS: `emin.de` and `www` are A records to the VPS, **DNS only** (grey cloud) so Caddy issues certificates.
MX/SPF stay at the registrar (Porkbun forwarding). Use Caddy >= 2.8; older distro builds hit ZeroSSL
`caddy_legacy_user_removed` EAB errors. Let's Encrypt rate-limits after 5 failed authorizations/hour and
Caddy retries automatically.

## Verify

```sh
curl -sI https://emin.de/ | head -1                 # HTTP/2 200
curl -s -H 'Accept: text/markdown' https://emin.de/ | head -3
node scripts/verify-all.mjs                          # 37 agent-readiness checks
```
