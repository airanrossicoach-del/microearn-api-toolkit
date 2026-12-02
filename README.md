
# MicroEarn API Toolkit

Pay-per-use APIs for developers, AI agents and automated workflows.

MicroEarn provides lightweight cloud-based tools for document extraction, data cleaning, image processing and audio conversion.

No external AI API required.

## Available APIs

| API | Features | Pricing |
|---|---|---|
| [PDF Text & Table Extractor](https://apify.com/microearn/microearn-pdf-intelligence) | Text, tables, links and metadata extraction | $5 / 1,000 pages |
| [CSV & JSON Data Cleaner](https://apify.com/microearn/microearn-data-cleaner) | Deduplication, normalization and conversion | $0.50 / 1,000 rows |
| [Image Converter & Compressor](https://apify.com/microearn/microearn-image-factory) | JPEG, PNG and WebP processing | $2 / 1,000 images |
| [Audio Converter](https://apify.com/microearn/microearn-audio-factory) | MP3, WAV, FLAC and OGG Opus conversion | $3 / 1,000 started minutes |

An additional $0.001 startup fee applies per run at the standard memory configuration. Check individual Actor pricing pages for current rates.

## Features

- Pay-per-use pricing
- Structured JSON output
- Budget-aware processing
- REST API access
- Cloud-based execution
- No external AI dependencies
- AI agent and workflow integration

## Quick Start

Create an Apify account and store your API token securely as the APIFY_TOKEN environment variable.

Never publish your API token.

### Python integration

Install the dependency:

```bash
pip install requests
```

Run the CSV & JSON Data Cleaner:

```python
import os
import requests

base = "https://api.apify.com/v2"
actor = "microearn~microearn-data-cleaner"

headers = {
    "Authorization": f"Bearer {os.environ['APIFY_TOKEN']}"
}

payload = {
    "content": "Name,City\nMario,Roma\nMario,Roma\nAnna,Milano\n,\n",
    "inputFormat": "csv",
    "outputFormat": "json"
}

response = requests.post(
    f"{base}/acts/{actor}/runs",
    headers=headers,
    params={
        "waitForFinish": 60,
        "maxTotalChargeUsd": 0.05,
        "memory": 512,
        "timeout": 120
    },
    json=payload,
    timeout=90
)

response.raise_for_status()
run = response.json()["data"]

if run["status"] != "SUCCEEDED":
    raise RuntimeError(f"Run status: {run['status']}")

store = run["defaultKeyValueStoreId"]

response = requests.get(
    f"{base}/key-value-stores/{store}/records/OUTPUT",
    headers=headers,
    timeout=30
)

response.raise_for_status()
result = response.json()

if result.get("status") != "ok":
    raise RuntimeError(result)

print(result)
```

### Verified API response

The REST workflow was successfully tested on December 2, 2026, using the authenticated Apify CLI.

```json
{
  "status": "ok",
  "rows_processed": 4,
  "rows_output": 2,
  "duplicates_removed": 1,
  "empty_rows_removed": 1,
  "data": [
    {"name": "Mario", "city": "Roma"},
    {"name": "Anna", "city": "Milano"}
  ],
  "output_format": "json",
  "rows_charged": 4
}
```

The Python example implements the same REST workflow. Runs that exceed the synchronous waiting period require status polling before retrieving the output.

### Apify CLI integration

```bash
npx --yes apify-cli login
```

```bash
npx --yes apify-cli api POST \
  acts/microearn~microearn-data-cleaner/runs \
  -p '{"waitForFinish":60,"maxTotalChargeUsd":0.05,"memory":512,"timeout":120}' \
  -d '{"content":"Name,City\nMario,Roma\nMario,Roma\nAnna,Milano\n,\n","inputFormat":"csv","outputFormat":"json"}'
```

Retrieve the defaultKeyValueStoreId from the run response, then request the output:

```bash
npx --yes apify-cli api GET \
  key-value-stores/YOUR_STORE_ID/records/OUTPUT
```

## AI Agent Integration

MicroEarn Actors can be accessed through Apify's API and compatible MCP integrations.

Apify MCP server:

https://mcp.apify.com/

Actor identifiers:

- microearn/microearn-pdf-intelligence
- microearn/microearn-data-cleaner
- microearn/microearn-image-factory
- microearn/microearn-audio-factory

## Workflow Automation

Potential integration platforms:

- n8n
- Make
- Zapier
- Python
- JavaScript
- MCP-compatible AI agents

## Use Cases

- PDF document extraction
- RAG data preparation
- CSV and JSON preprocessing
- E-commerce image optimization
- Audio conversion
- Automated data pipelines
- AI agent toolchains

## Limitations

- PDF extraction: text-based PDFs, no OCR, maximum 200 pages and 20 MB.
- Image processing: JPEG, PNG and WebP.
- Audio processing: maximum 10 MB and 120 seconds.
- Image, audio and PDF files are supplied as Base64 input.
- Lossy media conversion may reduce quality.
- Review Apify's storage and retention policies before submitting sensitive information.

## Documentation

Visit the individual Actor pages for input schemas, pricing, documentation and support.

Official Apify API documentation:

https://docs.apify.com/api/v2

## License

Integration examples in this repository are provided under the MIT License.

The underlying MicroEarn processing engines are proprietary and are not included in this repository.

---

**MicroEarn — Small tools for automated workflows.**
