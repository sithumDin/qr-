#!/usr/bin/env bash
# Build and (re)start the app. Run as the deploy user, no sudo, after setup.sh and after every code upload.
set -euo pipefail
cd "$(dirname "$0")/.."
[[ -f .env ]] || { echo "No .env here. Run deploy/setup.sh first."; exit 1; }

npm ci --no-audit --no-fund
npm run db:push
npm run build

mkdir -p ~/.config/systemd/user
cat > ~/.config/systemd/user/qrlanka.service <<UNIT
[Unit]
Description=ThingsString QR

[Service]
WorkingDirectory=$PWD
Environment=NODE_ENV=production
ExecStart=$(command -v node) node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3000
Restart=always
RestartSec=5

[Install]
WantedBy=default.target
UNIT

export XDG_RUNTIME_DIR="/run/user/$(id -u)"
systemctl --user daemon-reload
systemctl --user enable qrlanka
systemctl --user restart qrlanka
sleep 5
curl -fsS -o /dev/null -w 'App is up: HTTP %{http_code}\n' http://127.0.0.1:3000/ || { journalctl --user -u qrlanka -n 30 --no-pager; exit 1; }
