#!/usr/bin/env bash
# Uploads dist/ to the domain folder on All-Inkl over encrypted FTP. Never deletes anything on the server.
# The user comes from FTP_USER, the password from LFTP_PASSWORD (both GitHub secrets).
set -euo pipefail
USER_NAME="${FTP_USER:?FTP_USER is missing, for example w0123456}"
HOST="${FTP_HOST:-$USER_NAME.kasserver.com}"
DIR="${FTP_DIR:-/celebrity-reputation-management.com}"
[ "${FTP_INSECURE_TEST:-}" = 1 ] && TLS="set ftp:ssl-allow no" || TLS="set ftp:ssl-force yes; set ftp:ssl-protect-data yes; set ssl:verify-certificate yes"
# Files first, pages after them, so a page never points to a file that is not there yet.
lftp --env-password -u "$USER_NAME" "$HOST" -e "
set cmd:fail-exit yes; set net:timeout 25; set net:max-retries 3; $TLS
cd $DIR
mirror -R --no-perms --parallel=4 dist/assets assets
mirror -R --no-perms --parallel=4 dist/images images
mirror -R --no-perms --parallel=4 --exclude '^assets/' --exclude '^images/' dist .
bye"
echo "Upload finished"
