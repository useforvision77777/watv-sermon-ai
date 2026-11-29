import test from "node:test";
import assert from "node:assert/strict";
import { assertAutomationAllowed, importObservations, parseJsonLdObservations } from "../scripts/collect-metadata.mjs";

const source = {
  source_id: "watv-sermon-list-ko",
  canonical_url: "https://watv.org/ko/category/bible-word-ko/sermon-ko/",
  automation_gate: "blocked_pending_policy_review",
  robots: { status: "unknown" },
  terms: { status: "unknown" },
  rights: { metadata_storage: "unknown" }
};
const registry = { sources: [source] };
const dataset = { dataset_version: "0.1.0", updated_at: "2026-11-29", records: [] };
const observation = (overrides = {}) => ({
  title: "검증된 설교 제목",
  canonical_url: "https://watv.org/ko/bible_word/verified-sermon/",
  source_url: "https://watv.org/ko/bible_word/verified-sermon/",
  published_at: "2026-11-20",
  preacher: null,
  category: "믿음",
  verification_status: "verified",
  ...overrides
});

test("blocks network collection until all source policy gates explicitly allow it", () => {
  assert.throws(() => assertAutomationAllowed(source), /AUTOMATION_BLOCKED/);
  assert.throws(() => assertAutomationAllowed({
    ...source, automation_gate: "allowed", robots: { status: "allowed" },
    terms: { status: "reviewed" }, rights: { metadata_storage: "unknown" }
  }), /AUTOMATION_BLOCKED/);
  assert.doesNotThrow(() => assertAutomationAllowed({
    ...source, automation_gate: "allowed", robots: { status: "allowed" },
    terms: { status: "reviewed" }, rights: { metadata_storage: "allowed" }
  }));
});

test("imports verified metadata with provenance, timestamp, and unknown rights", () => {
  const result = importObservations({
    observations: { source_id: source.source_id, source_url: source.canonical_url, records: [observation()] },
    dataset, registry, now: new Date("2026-11-29T08:00:00.000Z")
  });
  assert.equal(result.summary.added, 1);
  const record = result.dataset.records[0];
  assert.equal(record.title, "검증된 설교 제목");
  assert.equal(record.source_url, source.canonical_url);
  assert.equal(record.collected_at, "2026-11-29T08:00:00.000Z");
  assert.equal(record.verification_status, "verified");
  assert.equal(record.preacher, null);
  assert.equal(record.rights.metadata_storage, "unknown");
});

test("deduplicates canonical URLs and excludes unverified observations", () => {
  const existing = { ...dataset, records: [{ canonical_url: observation().canonical_url, sermon_id: "existing" }] };
  const result = importObservations({
    observations: { source_id: source.source_id, source_url: source.canonical_url, records: [
      observation(), observation({ title: "검토 대기", canonical_url: "https://watv.org/ko/bible_word/review/", verification_status: "needs_review" })
    ] },
    dataset: existing, registry, now: new Date("2026-11-29T08:00:00.000Z")
  });
  assert.equal(result.summary.added, 0);
  assert.equal(result.summary.skipped, 1);
  assert.equal(result.summary.needs_review, 1);
});

test("rejects unregistered hosts and non-HTTPS URLs", () => {
  assert.throws(() => importObservations({
    observations: { source_id: source.source_id, source_url: source.canonical_url, records: [observation({ canonical_url: "https://example.com/fake" })] },
    dataset, registry
  }), /registered source host/);
  assert.throws(() => importObservations({
    observations: { source_id: source.source_id, source_url: "http://watv.org/list", records: [observation()] },
    dataset, registry
  }), /source_url must be HTTPS/);
});

test("extracts only allowlisted JSON-LD metadata and ignores external URLs", () => {
  const html = `<script type="application/ld+json">{"@context":"https://schema.org","@graph":[
    {"@type":"VideoObject","name":"설교 A","url":"https://watv.org/ko/bible_word/a/","datePublished":"2026-11-20","author":{"name":"설교자"}},
    {"@type":"VideoObject","name":"외부 자료","url":"https://example.com/video"}
  ]}</script>`;
  const parsed = parseJsonLdObservations(html, source);
  assert.equal(parsed.records.length, 1);
  assert.equal(parsed.records[0].title, "설교 A");
  assert.equal(parsed.records[0].preacher, "설교자");
  assert.equal(parsed.records[0].verification_status, "needs_review");
});

test("rejects impossible publication dates before writing output", () => {
  assert.throws(() => importObservations({
    observations: { source_id: source.source_id, source_url: source.canonical_url, records: [observation({ published_at: "2026-02-31" })] },
    dataset, registry
  }), /published_at must be/);
});

test("uses a verified per-record detail URL as provenance", () => {
  const detailUrl = "https://watv.org/ko/bible_word/verified-sermon/";
  const result = importObservations({
    observations: {
      source_id: source.source_id,
      source_url: source.canonical_url,
      records: [observation({ source_url: detailUrl })]
    },
    dataset, registry, now: new Date("2026-11-29T08:00:00.000Z")
  });
  assert.equal(result.dataset.records[0].source_url, detailUrl);
});
