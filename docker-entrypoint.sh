#!/bin/sh
set -e

# Use the API_BASE_URL env var if provided, otherwise fall back to the default.
API_BASE_URL="${API_BASE_URL:-http://localhost:8001}"

echo "Writing runtime config: API_BASE_URL=${API_BASE_URL}"

cat > /usr/share/nginx/html/config.js <<EOF
window.__APP_CONFIG__ = {
  API_BASE_URL: '${API_BASE_URL}',
};
EOF

# Hand off to the CMD (nginx)
exec "$@"

