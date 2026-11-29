import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));

const requiredFields = [
  "sermon_id", "title", "canonical_url", "source_id",
  "source_verified_at", "source_url", "collected_at", "verification_status", "recorded_at", "updated_at", "acquisition_method", "rights"
];
const optionalFields = ["published_at", "duration_seconds", "preacher", "category"];
const rightFields = [
  "metadata_storage", "full_text_storage", "full_text_indexing",
  "quotation", "transcription", "media_copy", "redistribution"
];
const rightValues = new Set(["unknown", "allowed", "not_allowed", "conditional"]);
const forbiddenFields = new Set([
  "full_text", "transcript", "transcription_text", "captions",
  "media_file", "media_download_url", "embedding", "excerpt", "quotation_text"
]);
const allowedRecordFields = new Set([...requiredFields, ...optionalFields]);

function isRealDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function isIsoDateTime(value) {
  return typeof value === "string"
    && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value)
    && !Number.isNaN(Date.parse(value));
}

export function validateDataset(dataset, registry, schema) {
  const errors = [];
  if (!dataset || typeof dataset !== "object" || Array.isArray(dataset)) {
    return ["dataset must be an object"];
  }
  if (!Array.isArray(dataset.records)) return ["dataset.records must be an array"];
  if (!registry || !Array.isArray(registry.sources)) return ["registry.sources must be an array"];
  if (!schema || schema.$schema !== "https://json-schema.org/draft/2020-12/schema") {
    errors.push("metadata schema must declare JSON Schema draft 2020-12");
  }
  for (const field of requiredFields) {
    if (!schema?.required?.includes(field)) errors.push(`schema.required must include ${field}`);
  }

  const sourceMap = new Map(registry.sources.map(source => [source.source_id, source]));
  const ids = new Set();

  for (const [index, record] of dataset.records.entries()) {
    const label = `records[${index}]`;
    if (!record || typeof record !== "object" || Array.isArray(record)) {
      errors.push(`${label}: record must be an object`);
      continue;
    }

    for (const field of requiredFields) {
      if (!(field in record)) errors.push(`${label}: missing ${field}`);
    }
    for (const field of Object.keys(record)) {
      if (!allowedRecordFields.has(field)) errors.push(`${label}: unexpected field ${field}`);
      if (forbiddenFields.has(field)) errors.push(`${label}: forbidden content field ${field}`);
    }

    if (typeof record.sermon_id !== "string" || !/^[a-z0-9-]+$/.test(record.sermon_id)) {
      errors.push(`${label}: sermon_id must use lowercase letters, digits, and hyphens`);
    }
    if (ids.has(record.sermon_id)) errors.push(`${label}: duplicate sermon_id ${record.sermon_id}`);
    ids.add(record.sermon_id);

    if (typeof record.title !== "string" || record.title.trim().length === 0 || record.title.length > 300) {
      errors.push(`${label}: title must contain 1 to 300 characters`);
    }
    if (!isRealDate(record.source_verified_at)) errors.push(`${label}: invalid source_verified_at`);
    if (!isIsoDateTime(record.collected_at)) errors.push(`${label}: invalid collected_at`);
    if (!["verified", "needs_review"].includes(record.verification_status)) errors.push(`${label}: invalid verification_status`);
    for (const field of ["preacher", "category"]) {
      if (record[field] !== undefined && record[field] !== null && (typeof record[field] !== "string" || record[field].length > 160)) errors.push(`${label}: invalid ${field}`);
    }
    if (!isIsoDateTime(record.recorded_at)) errors.push(`${label}: invalid recorded_at`);
    if (!isIsoDateTime(record.updated_at)) errors.push(`${label}: invalid updated_at`);
    if (record.published_at !== undefined && record.published_at !== null && !isRealDate(record.published_at)) {
      errors.push(`${label}: invalid published_at`);
    }
    if (record.duration_seconds !== undefined && record.duration_seconds !== null
      && (!Number.isInteger(record.duration_seconds) || record.duration_seconds < 0)) {
      errors.push(`${label}: duration_seconds must be a non-negative integer or null`);
    }

    const source = sourceMap.get(record.source_id);
    if (!source) {
      errors.push(`${label}: unknown source_id ${record.source_id}`);
    } else {
      try {
        const target = new URL(record.canonical_url);
        const sourceUrl = new URL(source.canonical_url);
        const provenanceUrl = new URL(record.source_url);
        if (target.protocol !== "https:" || target.hostname !== sourceUrl.hostname) {
          errors.push(`${label}: canonical_url must be HTTPS and match the registered source host`);
        }
        if (provenanceUrl.protocol !== "https:" || provenanceUrl.hostname !== sourceUrl.hostname) {
          errors.push(`${label}: source_url must be HTTPS and match the registered source host`);
        }
      } catch {
        errors.push(`${label}: invalid canonical_url`);
      }
    }

    if (record.acquisition_method !== "manual_review") {
      errors.push(`${label}: acquisition_method must be manual_review in the current MVP`);
    }

    if (!record.rights || typeof record.rights !== "object" || Array.isArray(record.rights)) {
      errors.push(`${label}: rights must be an object`);
    } else {
      for (const field of rightFields) {
        if (!rightValues.has(record.rights[field])) {
          errors.push(`${label}: invalid or missing rights.${field}`);
        }
      }
      for (const field of Object.keys(record.rights)) {
        if (!rightFields.includes(field)) errors.push(`${label}: unexpected rights field ${field}`);
      }
    }
  }
  return errors;
}

function main() {
  const dataset = readJson("../app/data/sermons.json");
  const registry = readJson("../docs/sources/registry.json");
  const schema = readJson("../docs/data/sermon-metadata.schema.json");
  const errors = validateDataset(dataset, registry, schema);
  if (errors.length) {
    console.error("Metadata validation failed:");
    for (const error of errors) console.error(`- ${error}`);
    process.exitCode = 1;
  } else {
    console.log(`Metadata validation passed: ${dataset.records.length} record(s), ${registry.sources.length} registered source(s).`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
