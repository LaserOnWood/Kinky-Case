import assert from "node:assert/strict";
import test from "node:test";
import { APP_VERSION, CHANGELOG } from "../../assets/data/changelog.js";

test("le changelog est bien formé et la version affichée est la plus récente", () => {
  assert.ok(CHANGELOG.length > 0);
  assert.equal(APP_VERSION, CHANGELOG[0].version);
  assert.equal(new Set(CHANGELOG.map((entry) => entry.version)).size, CHANGELOG.length);
  for (const entry of CHANGELOG) {
    assert.match(entry.version, /^\d+\.\d+\.\d+$/);
    assert.ok(Number.isFinite(new Date(`${entry.date}T12:00:00`).getTime()), `date invalide : ${entry.version}`);
    assert.ok(
      entry.changes.length > 0 && entry.changes.every((change) => typeof change === "string" && change.trim()),
      `changements invalides : ${entry.version}`,
    );
  }
});
