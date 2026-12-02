
# MicroEarn API Toolkit

Pay-per-use APIs for developers, AI agents and automated workflows.

MicroEarn provides lightweight cloud-based tools for document extraction, data cleaning, image processing and audio conversion.

No external AI API required.

## Available APIs

| API | Features | Pricing |
|---|---|---|
| [PDF Text & Table Extractor](https://apify.com/microearn/microearn-pdf-intelligence) | Extract text, tables, links and metadata into JSON | $5 / 1,000 pages |
| [CSV & JSON Data Cleaner](https://apify.com/microearn/microearn-data-cleaner) | Deduplicate, normalize, clean and convert data | $0.50 / 1,000 rows |
| [Image Converter & Compressor](https://apify.com/microearn/microearn-image-factory) | Convert, resize and compress JPEG, PNG and WebP | $2 / 1,000 images |
| [Audio Converter](https://apify.com/microearn/microearn-audio-factory) | Convert MP3, WAV, FLAC and OGG Opus | $3 / 1,000 started minutes |

An additional $0.001 startup fee applies per run. Check each Actor's pricing page for current rates.

## Why MicroEarn?

- Pay-per-use pricing
- Structured JSON output
- Cloud-based execution
- Budget-aware processing
- REST API access
- No external AI dependencies
- Integration with automated workflows

## Quick Start

Create an Apify account and obtain your API token.

Store your token securely as an environment variable.

Never publish your API token in source code.

### Python example: CSV Data Cleaner

```python
import os
import requests

actor = "microearn~microearn-data-cleaner"

url = f"https://api.apify.com/v2/acts/{actor}/run-sync"

payload = {
    "content": "Name,City\nAlice,Rome\nAlice,Rome\nBob,Milan",
    "inputFormat": "csv",
    "outputFormat": "json"
}

response = requests.post(
    url,
    headers={
        "Authorization": f"Bearer {os.environ['APIFY_TOKEN']}"
    },
    params={"maxTotalChargeUsd": 0.05},
    json=payload,
    timeout=180
)

response.raise_for_status()
print(response.json())
```

Install the required Python package:

```bash
pip install requests
```

## AI Agent Integration

MicroEarn Actors can be accessed through the Apify MCP server:

https://mcp.apify.com/

Actor identifiers:

- microearn/microearn-pdf-intelligence
- microearn/microearn-data-cleaner
- microearn/microearn-image-factory
- microearn/microearn-audio-factory

Connect your MCP-compatible client using Apify's official configuration instructions and search for the required Actor.

## Workflow Automation

Potential integration platforms include:

- n8n
- Make
- Zapier
- Python applications
- JavaScript applications
- MCP-compatible AI agents

Use the Apify REST API or supported integrations to execute Actors and retrieve their results.

## Use Cases

- PDF document extraction
- RAG data preparation
- CSV and JSON preprocessing
- E-commerce image optimization
- Media conversion
- Automated data pipelines
- AI agent toolchains

## Limitations

PDF extraction supports text-based documents, not OCR.

Audio processing supports files up to 10 MB and 120 seconds.

Image and audio files are supplied as Base64 input.

Review each Actor's documentation for supported formats, input limits and output structure.

Do not submit confidential or sensitive files without reviewing Apify's storage and retention policies.

## Documentation

Visit the individual Actor pages for input schemas, pricing, API documentation and support.

## License

Integration examples in this repository are provided under the MIT License.

The underlying MicroEarn processing engines are proprietary and are not included in this repository.

---

**MicroEarn — Small tools for automated workflows.**
