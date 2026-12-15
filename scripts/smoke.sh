set -euo pipefail

cd "${1:?Expected an isolated application directory}"
test -f dist/server.js
test ! -e node_modules
npm ci --ignore-scripts --omit=dev
port=${SMOKE_PORT:-48962}
PORT="$port" DATABASE_PATH=:memory: node dist/server.js &
server_pid=$!
trap 'kill "$server_pid" 2>/dev/null || true; wait "$server_pid" || true' EXIT
health=$(curl --fail --silent --retry 4 --retry-delay 1 --retry-connrefused \
  --max-time 3 "http://127.0.0.1:$port/health") || {
  echo 'Compiled application did not become healthy' >&2
  exit 1
}
kill -0 "$server_pid"
test "$health" = '{"status":"ok"}'
