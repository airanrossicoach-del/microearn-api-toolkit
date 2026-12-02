
/**
 * MicroEarn Data Cleaner API integration.
 * Requires Node.js 20+.
 * No external dependencies.
 */

const BASE_URL = "https://api.apify.com/v2";
const ACTOR = "microearn~microearn-data-cleaner";
const TOKEN = process.env.APIFY_TOKEN;

if (!TOKEN) {
    throw new Error("Set the APIFY_TOKEN environment variable.");
}

const headers = {
    Authorization: `Bearer ${TOKEN}`,
    "Content-Type": "application/json"
};

async function request(path, options = {}) {
    const response = await fetch(`${BASE_URL}${path}`, {
        ...options,
        headers,
        signal: AbortSignal.timeout(90000)
    });

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    return response.json();
}

async function main() {
    const payload = {
        content: "Name,City\nMario,Roma\nMario,Roma\nAnna,Milano\n,\n",
        inputFormat: "csv",
        outputFormat: "json"
    };

    const params = new URLSearchParams({
        waitForFinish: "60",
        maxTotalChargeUsd: "0.05",
        memory: "512",
        timeout: "120"
    });

    let { data: run } = await request(
        `/acts/${ACTOR}/runs?${params}`,
        {
            method: "POST",
            body: JSON.stringify(payload)
        }
    );

    const deadline = Date.now() + 180000;
    const pending = ["READY", "RUNNING", "TIMING-OUT", "ABORTING"];

    while (pending.includes(run.status)) {
        if (Date.now() >= deadline) {
            throw new Error("Run status polling timed out.");
        }

        await new Promise(resolve => setTimeout(resolve, 3000));

        const response = await request(`/actor-runs/${run.id}`);
        run = response.data;
    }

    if (run.status !== "SUCCEEDED") {
        throw new Error(`Run failed: ${run.status}`);
    }

    const result = await request(
        `/key-value-stores/${run.defaultKeyValueStoreId}/records/OUTPUT`
    );

    if (result.status !== "ok") {
        throw new Error(JSON.stringify(result));
    }

    console.log(JSON.stringify(result, null, 2));
}

main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
});
