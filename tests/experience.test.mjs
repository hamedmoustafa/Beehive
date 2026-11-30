import assert from "node:assert/strict";
import { defaults, clone, redistribute, sum, updateLinks } from "../src/lib/experience.ts";

const initial = clone(defaults);
const changed = initial.allocations.Topics.map((row, index) => index === 0 ? {...row, target: 40} : row);
const balanced = redistribute(changed, new Set([changed[0].name]));
assert.ok(balanced);
assert.equal(balanced[0].applied, 40);
assert.equal(sum(balanced, "applied"), 100);
assert.ok(balanced.every(row => row.applied * 2 === Math.round(row.applied * 2)));
assert.ok(balanced.find(row => row.name === "HEV experience").applied >= 0.5);
const impossible = changed.map((row,index) => index===0 ? {...row, target: 100} : row);
assert.equal(redistribute(impossible, new Set([impossible[0].name])), null);
const linked = updateLinks(initial.allocations, initial.entries);
assert.ok(linked);
for (const category of ["Topics", "Industries", "Services"]) assert.equal(sum(linked[category], "applied"), 100);
assert.equal(linked.Topics.find(row => row.name === "Solar").applied, 0.5);
assert.equal(linked.Topics.find(row => row.name === "Segmentation").applied, 0.5);
console.log("Experience allocation checks passed.");
