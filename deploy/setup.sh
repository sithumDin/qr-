#!/usr/bin/env bash
# One-time (re-runnable) server setup: Node, PostgreSQL, Caddy (automatic HTTPS), firewall.
# Usage: sudo bash deploy/setup.sh your-domain.com
set -euo pipefail

DOMAIN="${1:?Usage: sudo bash setup.sh your-domain.com}"
[[ $EUID -eq 0 ]] || { echo "Run this with sudo."; exit 1; }
[[ $DOMAIN =~ ^[A-Za-z0-9.-]+\.[A-Za-z]{2,}$ ]] || { echo "'$DOMAIN' is not a domain name."; exit 1; }

APP_USER=deploy
APP_DIR=/home/$APP_USER/qrlanka
ENV_FILE=$APP_DIR/.env

export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get install -y nodejs npm postgresql caddy rsync

install -d -o $APP_USER -g $APP_USER "$APP_DIR"

if [[ ! -f $ENV_FILE ]]; then
  DB_PASS=$(openssl rand -hex 24)
  if ! sudo -u postgres psql -tAc "select 1 from pg_roles where rolname='qrlanka'" | grep -q 1; then
    sudo -u postgres createuser qrlanka
  fi
  sudo -u postgres psql -v ON_ERROR_STOP=1 -q <<SQL
alter role qrlanka login password '$DB_PASS';
SQL
  if ! sudo -u postgres psql -tAc "select 1 from pg_database where datname='qrlanka'" | grep -q 1; then
    sudo -u postgres createdb -O qrlanka qrlanka
  fi
  (umask 077; cat > "$ENV_FILE" <<ENV
DATABASE_URL=postgres://qrlanka:$DB_PASS@127.0.0.1:5432/qrlanka
AUTH_SECRET=$(openssl rand -base64 32)
NEXT_PUBLIC_SITE_URL=https://$DOMAIN
NEXT_PUBLIC_SITE_NAME="ThingsString QR"
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_GTM_ID=GTM-532VHKQS
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
RESEND_API_KEY=
MAIL_FROM="ThingsString QR <noreply@$DOMAIN>"
INQUIRY_TO_EMAIL=
ENV
  )
  chown $APP_USER:$APP_USER "$ENV_FILE"
else
  sed -i "s|^NEXT_PUBLIC_SITE_URL=.*|NEXT_PUBLIC_SITE_URL=https://$DOMAIN|" "$ENV_FILE"
fi

[[ -f /etc/caddy/Caddyfile && ! -f /etc/caddy/Caddyfile.orig ]] && cp /etc/caddy/Caddyfile /etc/caddy/Caddyfile.orig
cat > /etc/caddy/Caddyfile <<CADDY
$DOMAIN {
	encode zstd gzip
	reverse_proxy 127.0.0.1:3000
}
CADDY
systemctl enable --now postgresql caddy
systemctl reload caddy

# Lets the app's user service run without anyone logged in.
loginctl enable-linger $APP_USER

ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable

echo
echo "Setup finished for https://$DOMAIN"
getent ahostsv4 "$DOMAIN" | head -1 || echo "WARNING: $DOMAIN does not resolve yet. Add an A record for it."
