
"""MicroEarn Data Cleaner API integration example."""

import os
import time
import json
import requests

BASE_URL = "https://api.apify.com/v2"
ACTOR = "microearn~microearn-data-cleaner"


def main():
    token = os.environ.get("APIFY_TOKEN")

    if not token:
        raise SystemExit("Set the APIFY_TOKEN environment variable.")

    headers = {"Authorization": f"Bearer {token}"}

    payload = {
        "content": "Name,City\nMario,Roma\nMario,Roma\nAnna,Milano\n,\n",
        "inputFormat": "csv",
        "outputFormat": "json"
    }

    response = requests.post(
        f"{BASE_URL}/acts/{ACTOR}/runs",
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

    deadline = time.monotonic() + 180

    while run["status"] in {"READY", "RUNNING", "TIMING-OUT", "ABORTING"}:
        if time.monotonic() >= deadline:
            raise TimeoutError("Run status polling timed out.")

        time.sleep(3)

        response = requests.get(
            f"{BASE_URL}/actor-runs/{run['id']}",
            headers=headers,
            timeout=30
        )

        response.raise_for_status()
        run = response.json()["data"]

    if run["status"] != "SUCCEEDED":
        raise RuntimeError(f"Run failed: {run['status']}")

    store = run["defaultKeyValueStoreId"]

    response = requests.get(
        f"{BASE_URL}/key-value-stores/{store}/records/OUTPUT",
        headers=headers,
        timeout=30
    )

    response.raise_for_status()
    result = response.json()

    if result.get("status") != "ok":
        raise RuntimeError(result)

    print(json.dumps(result, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
