# HomeApi

For init//..

podman run --rm -v "$PWD":/work:Z -w /work node:22-alpine \
  sh -c "npm init -y && npm install express dotenv --package-lock-only"

podman-compose up --build
