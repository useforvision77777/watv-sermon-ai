import test from "node:test";
import assert from "node:assert/strict";
import { validateDataset } from "../scripts/validate-metadata.mjs";

const registry = {
  sources: [{
    source_id: "watv-home-ko",
    canonical_url: "https://watv.org/ko/",
    automation_gate: "blocked_pending_policy_review"
  }]
};
const schema = {
  $schema: "https://json-schema.org/draft/2020-12/schema",
  required: [
    "sermon_id", "title", "canonical_url", "source_id",
    "source_verified_at", "source_url", "collected_at", "verification_status", "recorded_at", "updated_at", "acquisition_method", "rights"
  ]
};
const validRecord = () => ({
  sermon_id: "watv-2026-11-24-sample",
  title: "검증용 제목",
  canonical_url: "https://watv.org/ko/bible_word/sample/",
  published_at: "2026-11-24",
  duration_seconds: 120,
  source_id: "watv-home-ko",
  source_verified_at: "2026-11-29",
  source_url: "https://watv.org/ko/category/bible-word-ko/sermon-ko/",
  collected_at: "2026-11-29T09:22:00+09:00",
  verification_status: "verified",
  recorded_at: "2026-11-29T09:22:00+09:00",
  updated_at: "2026-11-29T09:22:00+09:00",
  acquisition_method: "manual_review",
  rights: {
    metadata_storage: "unknown",
    full_text_storage: "unknown",
    full_text_indexing: "unknown",
    quotation: "unknown",
    transcription: "unknown",
    media_copy: "unknown",
    redistribution: "unknown"
  }
});
const dataset = (...records) => ({ dataset_version: "test", updated_at: "2026-11-29", records });

test("accepts minimal manual metadata with unknown rights", () => {
  assert.deepEqual(validateDataset(dataset(validRecord()), registry, schema), []);
});

test("rejects duplicate sermon IDs", () => {
  const record = validRecord();
  const errors = validateDataset(dataset(record, { ...record }), registry, schema);
  assert.ok(errors.some(error => error.includes("duplicate sermon_id")));
});

test("rejects source IDs not in official registry", () => {
  const record = { ...validRecord(), source_id: "unlisted-source" };
  assert.ok(validateDataset(dataset(record), registry, schema).some(error => error.includes("unknown source_id")));
});

test("rejects non-HTTPS and off-host canonical URLs", () => {
  for (const url of ["http://watv.org/ko/sample", "https://example.com/sample"]) {
    const errors = validateDataset(dataset({ ...validRecord(), canonical_url: url }), registry, schema);
    assert.ok(errors.some(error => error.includes("canonical_url")));
  }
});

test("rejects invalid dates and durations", () => {
  const record = { ...validRecord(), published_at: "2026-99-45", duration_seconds: -3 };
  const errors = validateDataset(dataset(record), registry, schema);
  assert.ok(errors.some(error => error.includes("published_at")));
  assert.ok(errors.some(error => error.includes("duration_seconds")));
});

test("rejects missing or invalid rights states", () => {
  const record = validRecord();
  record.rights.quotation = "probably_fair_use";
  assert.ok(validateDataset(dataset(record), registry, schema).some(error => error.includes("rights.quotation")));
});

test("rejects full text, transcript, excerpt, and embedding fields", () => {
  for (const field of ["full_text", "transcript", "excerpt", "embedding", "media_file"]) {
    const record = { ...validRecord(), [field]: "not allowed in metadata fixture" };
    assert.ok(validateDataset(dataset(record), registry, schema).some(error => error.includes(field)));
  }
});

test("rejects non-manual collection methods in the current MVP", () => {
  const record = { ...validRecord(), acquisition_method: "approved_api" };
  assert.ok(validateDataset(dataset(record), registry, schema).some(error => error.includes("acquisition_method")));
});

test("rejects unexpected record fields", () => {
  const record = { ...validRecord(), invented_summary: "not part of the metadata model" };
  assert.ok(validateDataset(dataset(record), registry, schema).some(error => error.includes("unexpected field")));
});

test("rejects provenance URLs outside the registered official host", () => {
  const record = { ...validRecord(), source_url: "https://example.com/copied-page" };
  const errors = validateDataset(dataset(record), registry, schema);
  assert.ok(errors.some(error => error.includes("source_url")));
});
