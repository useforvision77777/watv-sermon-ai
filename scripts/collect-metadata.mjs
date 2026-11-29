import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const rightsUnknown = () => ({
  metadata_storage: "unknown",
  full_text_storage: "unknown",
  full_text_indexing: "unknown",
  quotation: "unknown",
  transcription: "unknown",
  media_copy: "unknown",
  redistribution: "unknown"
});

export function assertAutomationAllowed(source) {
  const allowed = source?.automation_gate === "allowed"
    && source?.robots?.status === "allowed"
    && source?.terms?.status === "reviewed"
    && source?.rights?.metadata_storage === "allowed";
  if (!allowed) {
    throw new Error("AUTOMATION_BLOCKED: source policy, robots, terms, and metadata-storage permission must all be explicitly verified as allowed. No network request was made.");
  }
}

function sourceHost(source) {
  return new URL(source.canonical_url).hostname.toLowerCase();
}

function isRealDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function validateObservedItem(item, source, sourceUrl) {
  if (!item || typeof item !== "object" || Array.isArray(item)) throw new Error("Each observation must be an object.");
  if (typeof item.title !== "string" || !item.title.trim() || item.title.length > 300) throw new Error("Observation title is missing or invalid.");
  const canonical = new URL(item.canonical_url);
  const listing = new URL(sourceUrl);
  if (canonical.protocol !== "https:" || canonical.hostname.toLowerCase() !== sourceHost(source)) {
    throw new Error("canonical_url must be HTTPS and match the registered source host.");
  }
  if (listing.protocol !== "https:" || listing.hostname.toLowerCase() !== sourceHost(source)) {
    throw new Error("source_url must be HTTPS and match the registered source host.");
  }
  if (item.published_at != null && !isRealDate(item.published_at)) throw new Error("published_at must be YYYY-MM-DD or null.");
  if (item.preacher != null && (typeof item.preacher !== "string" || item.preacher.length > 160)) throw new Error("preacher must be a string or null.");
  if (item.category != null && (typeof item.category !== "string" || item.category.length > 160)) throw new Error("category must be a string or null.");
  if (!["verified", "needs_review"].includes(item.verification_status)) throw new Error("verification_status must be verified or needs_review.");
  return { canonical_url: canonical.href, source_url: listing.href };
}

function makeId(title, canonicalUrl) {
  const slug = title.toLocaleLowerCase("ko-KR").normalize("NFKD")
    .replace(/[^a-z0-9가-힣]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "sermon";
  const hash = createHash("sha256").update(canonicalUrl).digest("hex").slice(0, 10);
  return `watv-${slug}-${hash}`.replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "") || `watv-sermon-${hash}`;
}

export function importObservations({ observations, dataset, registry, now = new Date() }) {
  if (!observations || !Array.isArray(observations.records)) throw new Error("Input must contain a records array.");
  if (!dataset || !Array.isArray(dataset.records)) throw new Error("Existing dataset must contain a records array.");
  const source = registry.sources.find(entry => entry.source_id === observations.source_id);
  if (!source) throw new Error(`Unknown source_id: ${observations.source_id}`);
  const sourceUrl = observations.source_url;
  const timestamp = now.toISOString();
  const date = timestamp.slice(0, 10);
  const knownUrls = new Set(dataset.records.map(record => record.canonical_url));
  const knownIds = new Set(dataset.records.map(record => record.sermon_id));
  const added = [];
  const skipped = [];
  const review = [];

  for (const item of observations.records) {
    const urls = validateObservedItem(item, source, item.source_url ?? sourceUrl);
    if (item.verification_status !== "verified") {
      review.push({ title: item.title, reason: "needs_review" });
      continue;
    }
    if (knownUrls.has(urls.canonical_url)) {
      skipped.push({ canonical_url: urls.canonical_url, reason: "duplicate_url" });
      continue;
    }
    let sermonId = makeId(item.title, urls.canonical_url);
    if (knownIds.has(sermonId)) sermonId = `${sermonId}-${createHash("sha256").update(timestamp + urls.canonical_url).digest("hex").slice(0, 6)}`;
    const record = {
      sermon_id: sermonId,
      title: item.title.trim(),
      canonical_url: urls.canonical_url,
      published_at: item.published_at ?? null,
      preacher: item.preacher ?? null,
      category: item.category ?? null,
      source_id: source.source_id,
      source_url: urls.source_url,
      source_verified_at: date,
      collected_at: timestamp,
      recorded_at: timestamp,
      updated_at: timestamp,
      verification_status: "verified",
      acquisition_method: "manual_review",
      rights: rightsUnknown()
    };
    added.push(record);
    knownUrls.add(urls.canonical_url);
    knownIds.add(sermonId);
  }

  return {
    dataset: { ...dataset, updated_at: date, records: [...dataset.records, ...added] },
    summary: { added: added.length, skipped: skipped.length, needs_review: review.length, records: added.length },
    skipped,
    review
  };
}

function flattenJsonLd(value, output = []) {
  if (Array.isArray(value)) value.forEach(item => flattenJsonLd(item, output));
  else if (value && typeof value === "object") {
    output.push(value);
    if (Array.isArray(value["@graph"])) flattenJsonLd(value["@graph"], output);
    if (value.mainEntity) flattenJsonLd(value.mainEntity, output);
    if (value.itemListElement) flattenJsonLd(value.itemListElement, output);
    if (value.item) flattenJsonLd(value.item, output);
  }
  return output;
}

export function parseJsonLdObservations(html, source) {
  const sourceUrl = source.canonical_url;
  const matches = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const objects = [];
  for (const match of matches) {
    try { flattenJsonLd(JSON.parse(match[1]), objects); } catch { /* Ignore malformed structured-data blocks. */ }
  }
  const seen = new Set();
  const records = [];
  for (const item of objects) {
    const types = [item["@type"]].flat().filter(Boolean);
    if (!types.some(type => ["VideoObject", "Article", "CreativeWork"].includes(type))) continue;
    const title = item.name || item.headline;
    const rawUrl = item.url || item["@id"];
    if (typeof title !== "string" || typeof rawUrl !== "string") continue;
    let canonical;
    try { canonical = new URL(rawUrl, sourceUrl); } catch { continue; }
    if (canonical.protocol !== "https:" || canonical.hostname !== sourceHost(source) || seen.has(canonical.href)) continue;
    seen.add(canonical.href);
    const date = typeof item.datePublished === "string" && /^\d{4}-\d{2}-\d{2}/.test(item.datePublished)
      ? item.datePublished.slice(0, 10) : null;
    const author = typeof item.author === "string" ? item.author : item.author?.name ?? null;
    records.push({
      title,
      canonical_url: canonical.href,
      published_at: date,
      preacher: author,
      category: typeof item.articleSection === "string" ? item.articleSection : null,
      verification_status: "needs_review"
    });
  }
  return { source_id: source.source_id, source_url: sourceUrl, records };
}

export async function collectFromSource(source) {
  assertAutomationAllowed(source);
  const response = await fetch(source.canonical_url, {
    headers: { accept: "text/html,application/xhtml+xml" },
    redirect: "manual",
    signal: AbortSignal.timeout(10000)
  });
  if (response.status >= 300 && response.status < 400) throw new Error("Redirect encountered; refusing to follow automatically.");
  if (!response.ok) throw new Error(`Source request failed: HTTP ${response.status}`);
  if (!(response.headers.get("content-type") || "").includes("text/html")) throw new Error("Source did not return HTML.");
  const length = Number(response.headers.get("content-length") || 0);
  if (length > 2_000_000) throw new Error("Source response exceeded the 2 MB safety limit.");
  const html = await response.text();
  if (html.length > 2_000_000) throw new Error("Source response exceeded the 2 MB safety limit.");
  return parseJsonLdObservations(html, source);
}

async function main() {
  const args = process.argv.slice(2);
  const sourceIndex = args.indexOf("--source");
  const inputIndex = args.indexOf("--input");
  const outputIndex = args.indexOf("--output");
  const registry = readJson("docs/sources/registry.json");
  const dataset = readJson("app/data/sermons.json");
  let observations;

  if (sourceIndex !== -1) {
    const sourceId = args[sourceIndex + 1];
    const source = registry.sources.find(entry => entry.source_id === sourceId);
    if (!source) throw new Error(`Unknown source_id: ${sourceId}`);
    observations = await collectFromSource(source);
    const outputPath = outputIndex === -1 ? `${sourceId}-observations.json` : args[outputIndex + 1];
    writeFileSync(outputPath, `${JSON.stringify(observations, null, 2)}\n`);
    console.log(JSON.stringify({ extracted: observations.records.length, status: "needs_review", output: outputPath }));
    return;
  }
  if (inputIndex === -1) {
    throw new Error("Usage: node scripts/collect-metadata.mjs --input <reviewed-observations.json> [--output <dataset.json>] OR --source <registered-source-id>");
  }
  observations = readJson(args[inputIndex + 1]);
  const result = importObservations({ observations, dataset, registry });
  const outputPath = outputIndex === -1 ? "app/data/sermons.json" : args[outputIndex + 1];
  writeFileSync(outputPath, `${JSON.stringify(result.dataset, null, 2)}\n`);
  console.log(JSON.stringify(result.summary));
  if (result.review.length) console.log(`Excluded ${result.review.length} item(s) requiring review.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
