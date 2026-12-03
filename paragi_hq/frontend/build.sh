#!/bin/sh
# Rebuilds paragi_hq/static/hq.js from paragi_hq/frontend/*.js (three.js bundled in, no CDN: the site CSP is 'self' only).
# Needs: npm i three@0.170.0 esbuild (in paragi_hq/frontend or any parent node_modules).
set -e
cd "$(dirname "$0")"
npx esbuild main.js --bundle --format=esm --minify --target=es2020 --legal-comments=eof --outfile=../static/hq.js
npx esbuild palace.js --bundle --format=esm --minify --target=es2020 --legal-comments=eof --outfile=../static/palace/palace.js
