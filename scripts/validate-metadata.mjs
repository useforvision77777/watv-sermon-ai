import { readFileSync } from "node:fs";

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const dataset = readJson("../app/data/sermons.json");
const registry = readJson("../docs/sources/registry.json");
const schema = readJson("../docs/data/sermon-metadata.schema.json");

const errors = [];
const knownSources = new Map(registry.sources.map((source) => [source.source_id, source]));
const required = [
  "sermon_id", "title", "canonical_url", "source_id",
  "source_verified_at", "recorded_at", "updated_at", "acquisition_method", "rights"
];
const rightFields = [
  "metadata_storage", "full_text_storage", "full_text_indexing",
  "quotation", "transcription", "media_copy", "redistribution"
];
const permissionValues = new Set(["unknown", "allowed", "not_allowed", "conditional"]);
const ids = new Set();

if (!schema || schema.$schema !== "https://json-schema.org/draft/2020-12/schema") {
  errors.push("Metadata schema is missing or has an unexpected draft.");
}
if (!Array.isArray(dataset.records)) errors.push("dataset.records must be an array.");

for (const [index, record] of (dataset.records || []).entries()) {
  const label = `records[${index}]`;
  for (const field of required) {
    if (!(field in record)) errors.push(`${label}: missing ${field}`);
  }
  if (ids.has(record.sermon_id)) errors.push(`${label}: duplicate sermon_id ${record.sermon_id}`);
  ids.add(record.sermon_id);

  const source = knownSources.get(record.source_id);
  if (!source) {
    errors.push(`${label}: unknown source_id ${record.source_id}`);
  } else {
    try {
      const target = new URL(record.canonical_url);
      const sourceHost = new URL(source.canonical_url).hostname;
      if (target.protocol !== "https:" || target.hostname !== sourceHost) {
        errors.push(`${label}: URL must use HTTPS and match the registered source host`);
      }
    } catch {
      errors.push(`${label}: invalid canonical_url`);
    }
  }

  if (record.acquisition_method !== "manual_review" && record.acquisition_method !== "approved_api") {
    errors.push(`${label}: unsupported acquisition_method`);
  }
  for (const field of rightFields) {
    if (!permissionValues.has(record.rights?.[field])) {
      errors.push(`${label}: invalid or missing rights.${field}`);
    }
  }
  for (const forbidden of ["full_text", "transcript", "transcription_text", "media_file", "embedding", "excerpt"]) {
    if (forbidden in record) errors.push(`${label}: forbidden content field ${forbidden}`);
  }
}

if (errors.length) {
  console.error("Metadata validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Metadata validation passed: ${dataset.records.length} record(s), ${knownSources.size} registered source(s).`);
}
