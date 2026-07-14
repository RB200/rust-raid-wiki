const assert = require('node:assert/strict');
const { metadata, methods, targets } = require('../data.js');

assert.equal(metadata.verifiedOn, '2026-07-13', 'verification date must be kept current');
assert.equal(metadata.explosiveAmmoWeapon, 'Semi-Automatic Rifle', 'explosive ammo needs a weapon baseline');

assert.ok(Object.keys(methods).length >= 5, 'expected the common raid methods');
assert.ok(targets.length >= 15, 'expected a useful target catalog');
assert.equal(new Set(targets.map((target) => target.id)).size, targets.length, 'target ids must be unique');

for (const method of Object.values(methods)) {
  assert.ok(method.costs && Object.keys(method.costs).length > 0, `${method.id} needs material costs`);
  for (const [resource, amount] of Object.entries(method.costs)) {
    assert.ok(Number.isFinite(amount) && amount > 0, `${method.id} has an invalid ${resource} cost`);
  }
}

assert.deepEqual(
  methods.c4.costs,
  { sulfur: 2200, charcoal: 3000, metalFragments: 200, lowGrade: 60, cloth: 5, techTrash: 2 },
  'C4 raw materials changed unexpectedly'
);
assert.deepEqual(
  methods.rocket.costs,
  { sulfur: 1400, charcoal: 1950, metalFragments: 100, lowGrade: 30, metalPipes: 2 },
  'rocket raw materials changed unexpectedly'
);
assert.deepEqual(
  methods.explosiveAmmo.costs,
  { sulfur: 25, charcoal: 30, metalFragments: 5 },
  'explosive ammo costs should be per round'
);
assert.deepEqual(
  methods.satchel.costs,
  { sulfur: 480, charcoal: 720, metalFragments: 80, cloth: 10, rope: 1 },
  'satchel raw materials changed unexpectedly'
);
assert.deepEqual(
  methods.molotov.costs,
  { lowGrade: 50, cloth: 10 },
  'molotov raw materials changed unexpectedly'
);

for (const target of targets) {
  assert.ok(target.name && target.hp > 0, `${target.id} needs a name and HP`);
  assert.ok(target.aliases.length > 0, `${target.id} needs natural-language aliases`);
  assert.ok(target.methods.length >= 3, `${target.id} needs practical raid options`);
  for (const entry of target.methods) {
    assert.ok(methods[entry.method], `${target.id} references unknown method ${entry.method}`);
    assert.ok(Number.isInteger(entry.count) && entry.count > 0, `${target.id} has an invalid count`);
  }
}

const expectedRaidCounts = {
  'wood-wall': { molotov: 4, satchel: 3, explosiveAmmo: 49, c4: 1, rocket: 2 },
  'stone-wall': { c4: 2, rocket: 4, satchel: 10, explosiveAmmo: 185 },
  'sheet-metal-wall': { c4: 4, rocket: 8, satchel: 23, explosiveAmmo: 400 },
  'armored-wall': { c4: 8, rocket: 15, satchel: 46, explosiveAmmo: 799 },
  'wooden-door': { molotov: 2, satchel: 2, explosiveAmmo: 19, rocket: 1, c4: 1 },
  'wood-double-door': { molotov: 2, satchel: 2, explosiveAmmo: 19, rocket: 1, c4: 1 },
  'sheet-metal-door': { c4: 1, rocket: 2, satchel: 4, explosiveAmmo: 63 },
  'sheet-metal-double-door': { c4: 1, rocket: 2, satchel: 4, explosiveAmmo: 63 },
  'garage-door': { c4: 2, rocket: 3, satchel: 9, explosiveAmmo: 150 },
  'armored-door': { c4: 3, rocket: 5, satchel: 15, explosiveAmmo: 250 },
  'armored-double-door': { c4: 3, rocket: 5, satchel: 15, explosiveAmmo: 250 },
  'ladder-hatch': { c4: 1, rocket: 2, satchel: 4, explosiveAmmo: 63 },
  'high-external-wood-wall': { molotov: 8, satchel: 6, explosiveAmmo: 98, c4: 2, rocket: 3 },
  'high-external-wood-gate': { molotov: 8, satchel: 6, explosiveAmmo: 98, c4: 2, rocket: 3 },
  'high-external-stone-wall': { c4: 2, rocket: 4, satchel: 10, explosiveAmmo: 185 },
  'high-external-stone-gate': { c4: 2, rocket: 4, satchel: 10, explosiveAmmo: 185 },
  'tool-cupboard': { molotov: 1, explosiveAmmo: 8, rocket: 1, c4: 1 },
  'auto-turret': { satchel: 2, c4: 1, explosiveAmmo: 100, rocket: 2 },
  'reinforced-window': { c4: 2, rocket: 4, satchel: 12, explosiveAmmo: 200 }
};

for (const target of targets) {
  assert.ok(expectedRaidCounts[target.id], `${target.id} needs an audited raid-count fixture`);
  assert.deepEqual(
    Object.fromEntries(target.methods.map((entry) => [entry.method, entry.count])),
    expectedRaidCounts[target.id],
    `${target.id} raid counts changed without updating the audit fixture`
  );
}
assert.equal(Object.keys(expectedRaidCounts).length, targets.length, 'audit fixture contains a stale target');

const woodMatches = targets.filter((target) => {
  const text = [target.name, ...target.aliases].join(' ').toLowerCase();
  return text.includes('wood') && text.includes('wall');
});
assert.ok(woodMatches.some((target) => target.id === 'wood-wall'), 'wood wall search must include the building wall');
assert.ok(woodMatches.some((target) => target.id === 'high-external-wood-wall'), 'wood wall search must include the high external wall');

console.log(`Validated ${targets.length} raid targets and ${Object.keys(methods).length} methods.`);
