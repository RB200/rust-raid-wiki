const assert = require('node:assert/strict');
const { methods, targets } = require('../data.js');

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

for (const target of targets) {
  assert.ok(target.name && target.hp > 0, `${target.id} needs a name and HP`);
  assert.ok(target.aliases.length > 0, `${target.id} needs natural-language aliases`);
  assert.ok(target.methods.length >= 3, `${target.id} needs practical raid options`);
  for (const entry of target.methods) {
    assert.ok(methods[entry.method], `${target.id} references unknown method ${entry.method}`);
    assert.ok(Number.isInteger(entry.count) && entry.count > 0, `${target.id} has an invalid count`);
  }
}

const woodMatches = targets.filter((target) => {
  const text = [target.name, ...target.aliases].join(' ').toLowerCase();
  return text.includes('wood') && text.includes('wall');
});
assert.ok(woodMatches.some((target) => target.id === 'wood-wall'), 'wood wall search must include the building wall');
assert.ok(woodMatches.some((target) => target.id === 'high-external-wood-wall'), 'wood wall search must include the high external wall');

console.log(`Validated ${targets.length} raid targets and ${Object.keys(methods).length} methods.`);
