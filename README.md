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
- Four tested n8n workflow templates

## Ready-to-use n8n Workflows

All four workflows were successfully executed on a self-hosted n8n instance on December 2, 2026.

The templates are free to download. Apify API usage may incur charges.

| Workflow | Download | Test status |
|---|---|---|
| CSV & JSON Data Cleaner | [Download JSON](https://raw.githubusercontent.com/airanrossicoach-del/microearn-api-toolkit/main/microearn-data-cleaner-n8n-final.json) | Passed |
| PDF Text & Table Extractor | [Download JSON](https://raw.githubusercontent.com/airanrossicoach-del/microearn-api-toolkit/main/microearn-pdf-extractor-n8n.json) | Passed |
| Image Converter & Compressor | [Download JSON](https://raw.githubusercontent.com/airanrossicoach-del/microearn-api-toolkit/main/microearn-image-factory-n8n.json) | Passed |
| Audio Converter | [Download JSON](https://raw.githubusercontent.com/airanrossicoach-del/microearn-api-toolkit/main/microearn-audio-factory-n8n.json) | Passed |

Save the JSON file locally before importing it into n8n.

### Workflow architecture

```text
Manual Trigger
    |
Run MicroEarn Actor
    |
Validate Run
    |
Retrieve OUTPUT
    |
Validate Result
```

### Setup instructions

1. Download the desired JSON workflow.
2. Open n8n and create a new workflow.
3. Select Import from File and import the JSON.
4. Create an Apify API token with the required permissions.
5. Create a Header Auth credential in n8n:
   - Name: Authorization
   - Value: Bearer YOUR_APIFY_TOKEN
   - Allowed domain: api.apify.com
6. Assign the credential to both HTTP Request nodes.
7. Execute the workflow manually.

Each workflow includes synthetic sample input for testing.

Use a restricted Apify token whenever possible. The token must be allowed to run the selected Actor and access its default run storage.

Never include API tokens directly in exported workflow files.

### Verified n8n integration tests

| Workflow | Successful nodes | Result |
|---|---|---|
| Data Cleaner | 5/5 | Passed |
| PDF Extractor | 5/5 | Passed |
| Image Converter | 5/5 | Passed |
| Audio Converter | 5/5 | Passed |

### Data Cleaner test details

| Metric | Result |
|---|---|
| Total execution time | 3.961 seconds |
| Input rows | 4 |
| Output rows | 2 |
| Duplicate rows removed | 1 |
| Empty rows removed | 1 |
| Output format | JSON |

These results demonstrate successful sample executions, not guaranteed performance for all inputs.

### Pricing and safety

- All four templates are free.
- Apify usage may incur charges.
- Configured maximum charge: $0.05 per execution.
- Manual execution by default.
- No external AI API required.
- Runs exceeding the 60-second waiting period require status polling.
- Review your Apify usage and billing limits before running production workloads.
- Review storage and retention policies before submitting sensitive information.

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

## Integration Status

| Integration | Status |
|---|---|
| Apify REST API via CLI | Tested with Data Cleaner |
| n8n Data Cleaner | Tested |
| n8n PDF Extractor | Tested |
| n8n Image Converter | Tested |
| n8n Audio Converter | Tested |
| Python | Integration example available |
| JavaScript | REST API compatible |
| Make | Potential integration |
| Zapier | Potential integration |
| MCP-compatible AI agents | External discovery not yet verified |

## Use Cases

### Documents and AI

- PDF document extraction
- RAG data preparation
- Structured document processing
- AI agent toolchains

### Data processing

- Automated CSV cleaning
- Duplicate record removal
- JSON data normalization
- ETL preprocessing
- CRM data preparation
- E-commerce catalog cleaning

### Image processing

- E-commerce image optimization
- Batch image conversion
- Image compression
- Proportional resizing
- WebP conversion

### Audio processing

- Audio format conversion
- Podcast preprocessing
- Sample rate conversion
- Mono and stereo conversion
- Audio compression

## Limitations

- PDF extraction: text-based PDFs, no OCR, maximum 200 pages and 20 MB.
- Image processing: JPEG, PNG and WebP, up to 10 images per batch.
- Audio processing: maximum 10 MB and 120 seconds.
- Image, audio and PDF files are supplied as Base64 input.
- OGG Opus output uses a 48 kHz sample rate.
- Lossy media conversion may reduce quality.
- Review Apify's storage and retention policies before submitting sensitive information.
- Use only files and data you are authorized to process.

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
