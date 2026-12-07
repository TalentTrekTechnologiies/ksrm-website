#!/usr/bin/env bash
# Starts the results TEST site on this server, or upgrades it. The live website is not touched.
#
#   bash up.sh            (as root, from the unzipped bundle)
#
# Safe to run again. What testers uploaded stays. Remove everything with: bash /opt/resultstest/down.sh
set -Eeuo pipefail

die() { printf '\nERROR: %s\n' "$*" >&2; exit 1; }
log() { printf '\n==> %s\n' "$*"; }
trap 'die "Stopped at line $LINENO. The live website was not touched."' ERR

TARGET=/opt/resultstest
SITE=/etc/nginx/conf.d/resultstest.conf
[[ $EUID -eq 0 ]] || die "Run as root."
cd "$(dirname "$0")"
FROM="$(pwd -P)"
HOST="$(tr -d '[:space:]' < HOST)"
[[ "$HOST" =~ ^[a-z0-9.-]+$ && "$HOST" != *ksrmce.ac.in ]] || die "HOST must hold the test site's own address."

# --- Checks first: nothing is changed if any of these fail ---
docker compose version >/dev/null 2>&1 || die "Docker with the compose plugin is not installed."
for tool in nginx openssl curl; do command -v "$tool" >/dev/null || die "$tool is not installed."; done
[[ -f app/dist/main.js && -f web/examinations/results/index.html ]] || die "Run this from the unzipped bundle."
if [[ -z "$(docker ps -q --filter label=com.docker.compose.project=resultstest)" ]]; then
    free_mb=$(awk '/MemAvailable/ {print int($2 / 1024)}' /proc/meminfo)
    (( free_mb >= 1200 )) || die "Only ${free_mb} MB of memory is free; 1200 MB is needed. Nothing was started."
    ! ss -ltn | grep -q ':18400 ' || die "Port 18400 is already in use. Nothing was started."
fi

# --- Files ---
if [[ "$FROM" != "$TARGET" ]]; then
    log "Copying the files to $TARGET"
    mkdir -p "$TARGET"
    for part in app web; do
        rm -rf "${TARGET:?}/$part.new"
        cp -r "$part" "$TARGET/$part.new"
    done
    for part in app web; do
        rm -rf "${TARGET:?}/$part.prev"
        [[ ! -d "$TARGET/$part" ]] || mv "$TARGET/$part" "$TARGET/$part.prev"
        mv "$TARGET/$part.new" "$TARGET/$part"
    done
    cp docker-compose.yml nginx.conf.template up.sh down.sh HOST VERSION "$TARGET/"
fi
cd "$TARGET"
rm -f .env.new accounts.new
mkdir -p app/storage
# Unzipping loses the "may run" mark on Prisma's migration tool.
chmod -R a+rX app web
chmod a+x app/node_modules/@prisma/engines/schema-engine-*

if [[ ! -f .env ]]; then
    log "Making the test site's own passwords and keys"
    # The mode is set before anything is written: umask is ignored on folders with default ACLs.
    install -m 600 /dev/null .env.new
    {
        echo "TEST_HOST=$HOST"
        echo "DB_PASSWORD=$(openssl rand -hex 24)"
        echo "JWT_SECRET=$(openssl rand -hex 32)"
        echo "RESULTS_DOB_KEY=$(openssl rand -hex 32)"
    } > .env.new
    mv .env.new .env
fi

# --- Start ---
log "Starting the test database (the first time, images are downloaded)"
docker compose up -d --wait db
log "Bringing the test database up to date"
docker compose run --rm -T api node node_modules/prisma/build/index.js migrate deploy | tail -3
if [[ ! -s accounts.txt ]]; then
    log "Making the testers' accounts"
    install -m 600 /dev/null accounts.new
    docker compose run --rm -T api node test-accounts.mjs > accounts.new
    mv accounts.new accounts.txt
fi
log "Starting the test backend"
docker compose up -d --force-recreate api
for _ in $(seq 1 45); do
    curl -fsS -o /dev/null http://127.0.0.1:18400/api/exam-results 2>/dev/null && break
    sleep 2
done
curl -fsS -o /dev/null http://127.0.0.1:18400/api/exam-results \
    || die "The test backend did not start. See: cd $TARGET && docker compose logs --tail 40 api"

# --- Nginx ---
if [[ ! -f "$SITE" ]]; then
    log "Adding the Nginx site for $HOST (the other sites are not changed)"
    sed -e "s|__HOST__|$HOST|g" -e "s|__WEB__|$TARGET/web|g" nginx.conf.template > "$SITE"
    if ! nginx -t; then
        rm -f "$SITE"
        die "Nginx did not accept the test site, so it was taken out again and Nginx was not reloaded."
    fi
    systemctl reload nginx
    # A reload returns before the new settings are in use.
    page=000
    for _ in $(seq 1 20); do
        page=$(curl -s -o /dev/null -w '%{http_code}' -H "Host: $HOST" http://127.0.0.1/examinations/results/ || true)
        [[ "$page" != 200 ]] || break
        sleep 1
    done
    [[ "$page" == 200 ]] || die "The test site's page answers $page instead of 200. Send this to the developer."
fi
if [[ -z "${SKIP_HTTPS:-}" ]] && ! grep -q 'listen 443' "$SITE"; then
    log "Adding HTTPS"
    certbot --nginx -d "$HOST" --redirect --non-interactive \
        || die "HTTPS was not added, so nobody should sign in yet. Send the lines above to the developer."
fi

log "Done. Version $(cat VERSION)"
echo "Students:   https://$HOST/examinations/results/"
echo "Exam cell:  https://$HOST/admin/login/"
echo "The testers' accounts are in $TARGET/accounts.txt (only root can read it)."
