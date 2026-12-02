
#!/usr/bin/env bash

# MicroEarn Data Cleaner API integration.
# Requires curl and jq.

set -euo pipefail

: "${APIFY_TOKEN:?Set the APIFY_TOKEN environment variable.}"

BASE="https://api.apify.com/v2"
ACTOR="microearn~microearn-data-cleaner"

RUN=$(curl --fail --silent --show-error \
  --max-time 90 \
  -X POST \
  "${BASE}/acts/${ACTOR}/runs?waitForFinish=60&maxTotalChargeUsd=0.05&memory=512&timeout=120" \
  -H "Authorization: Bearer ${APIFY_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Name,City\nMario,Roma\nMario,Roma\nAnna,Milano\n,\n",
    "inputFormat": "csv",
    "outputFormat": "json"
  }')

RUN_ID=$(echo "$RUN" | jq -er '.data.id')
STATUS=$(echo "$RUN" | jq -er '.data.status')

DEADLINE=$((SECONDS + 180))

while [[ "$STATUS" =~ ^(READY|RUNNING|TIMING-OUT|ABORTING)$ ]]; do
  if (( SECONDS >= DEADLINE )); then
    echo "Run status polling timed out." >&2
    exit 1
  fi

  sleep 3

  RUN=$(curl --fail --silent --show-error \
    --max-time 30 \
    -H "Authorization: Bearer ${APIFY_TOKEN}" \
    "${BASE}/actor-runs/${RUN_ID}")

  STATUS=$(echo "$RUN" | jq -er '.data.status')
done

if [[ "$STATUS" != "SUCCEEDED" ]]; then
  echo "Run failed: ${STATUS}" >&2
  exit 1
fi

STORE=$(echo "$RUN" | jq -er '.data.defaultKeyValueStoreId')

RESULT=$(curl --fail --silent --show-error \
  --max-time 30 \
  -H "Authorization: Bearer ${APIFY_TOKEN}" \
  "${BASE}/key-value-stores/${STORE}/records/OUTPUT")

echo "$RESULT" | jq .

echo "$RESULT" | jq -e '.status == "ok"' >/dev/null
