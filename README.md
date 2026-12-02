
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

## Ready-to-use n8n Workflow

Clean, deduplicate and normalize CSV and JSON data directly from n8n using the MicroEarn Data Cleaner API.

[Download the n8n workflow](./microearn-data-cleaner-n8n.json)

### Workflow architecture

```text
Manual Trigger
    |
Run Data Cleaner
    |
Validate Run
    |
Retrieve Cleaned Data
    |
Validate Output
```

### Setup instructions

1. Download the JSON workflow from this repository.
2. Open n8n and import the JSON file.
3. Create an Apify API token with the required permissions.
4. Create a Header Auth credential in n8n:
   - Name: Authorization
   - Value: Bearer YOUR_APIFY_TOKEN
   - Allowed domain: api.apify.com
5. Assign the credential to both HTTP Request nodes:
   - Run Data Cleaner
   - Retrieve Cleaned Data
6. Execute the workflow manually.

Use a restricted Apify token whenever possible. The token must be allowed to run the selected Actor and access its default run storage.

Never include API tokens directly in exported workflow files.

### Verified n8n test results

Successfully tested on December 2, 2026.

| Metric | Result |
|---|---|
| Workflow nodes | 5/5 successful |
| Total execution time | 3.961 seconds |
| Input rows | 4 |
| Output rows | 2 |
| Duplicate rows removed | 1 |
| Empty rows removed | 1 |
| Output format | JSON |
| Execution status | Success |

The original workflow was successfully tested using a self-hosted n8n instance. The distributed version requires your own Apify credentials.

### Pricing and safety

- $0.50 per 1,000 processed rows.
- $0.001 startup fee per run at standard memory configuration.
- Configured maximum charge: $0.05 per execution.
- Manual execution by default.
- No external AI API required.
- Review your Apify usage and billing limits before running production workloads.

### n8n use cases

- Automated CSV cleaning
- Duplicate record removal
- JSON data normalization
- ETL preprocessing
- CRM data preparation
- E-commerce catalog cleaning
- AI agent data preparation

[Open Data Cleaner on Apify](https://apify.com/microearn/microearn-data-cleaner)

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

| Integration | Status |
|---|---|
| Apify REST API via CLI | Tested |
| n8n Data Cleaner workflow | Tested |
| Python | Integration example available |
| JavaScript | REST API compatible |
| Make | Potential integration |
| Zapier | Potential integration |
| MCP-compatible AI agents | Available through Apify MCP, external discovery not yet verified |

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

Official n8n documentation:

https://docs.n8n.io/

## Feedback and Support

Feedback, integration requests and suggestions are welcome.

Use the Issues section of this repository to report integration problems or request additional workflow examples.

## License

Integration examples in this repository are provided under the MIT License.

The underlying MicroEarn processing engines are proprietary and are not included in this repository.

---

**MicroEarn — Small tools for automated workflows.**

