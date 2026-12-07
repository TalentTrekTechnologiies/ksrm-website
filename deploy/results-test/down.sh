#!/usr/bin/env bash
# Removes the results TEST site completely, with its database. The live website is not touched.
#
#   bash /opt/resultstest/down.sh
set -Euo pipefail
[[ $EUID -eq 0 ]] || { echo "Run as root." >&2; exit 1; }
cd /opt/resultstest || exit 1
HOST="$(tr -d '[:space:]' < HOST)"
docker compose down -v --remove-orphans || exit 1
if [[ -f /etc/nginx/conf.d/resultstest.conf ]]; then
    rm -f /etc/nginx/conf.d/resultstest.conf
    nginx -t && systemctl reload nginx
fi
if command -v certbot >/dev/null && certbot certificates 2>/dev/null | grep -q "Certificate Name: $HOST$"; then
    certbot delete --cert-name "$HOST" --non-interactive
fi
cd / && rm -rf /opt/resultstest
echo "The results test site is gone."
