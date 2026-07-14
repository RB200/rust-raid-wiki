(function loadRaidData(root) {
  const image = (shortname) => `https://files.facepunch.com/rust/item/${shortname}_512.png`;

  const metadata = {
    verifiedOn: '2026-07-13',
    platform: 'Vanilla PC',
    explosiveAmmoWeapon: 'Semi-Automatic Rifle',
    assumptions: 'Full destruction from full health; direct hits; no weapon modifiers'
  };

  const methods = {
    c4: {
      id: 'c4',
      name: 'C4',
      fullName: 'Timed Explosive Charge',
      costs: { sulfur: 2200, charcoal: 3000, metalFragments: 200, lowGrade: 60, cloth: 5, techTrash: 2 },
      image: image('explosive.timed'),
      note: 'Fastest single-target breach'
    },
    rocket: {
      id: 'rocket',
      name: 'Rocket',
      fullName: 'Rocket',
      costs: { sulfur: 1400, charcoal: 1950, metalFragments: 100, lowGrade: 30, metalPipes: 2 },
      image: image('ammo.rocket.basic'),
      note: 'Best when splash hits multiple pieces'
    },
    satchel: {
      id: 'satchel',
      name: 'Satchel',
      fullName: 'Satchel Charge',
      costs: { sulfur: 480, charcoal: 720, metalFragments: 80, cloth: 10, rope: 1 },
      image: image('explosive.satchel'),
      note: 'Workbench 1 option; fuse can be unreliable'
    },
    explosiveAmmo: {
      id: 'explosiveAmmo',
      name: 'Explosive ammo',
      fullName: 'Explosive 5.56 Rifle Ammo',
      costs: { sulfur: 25, charcoal: 30, metalFragments: 5 },
      image: image('ammo.rifle.explosive'),
      note: 'Per-round cost; counts assume unmodified SAR direct hits'
    },
    molotov: {
      id: 'molotov',
      name: 'Molotov',
      fullName: 'Molotov Cocktail',
      costs: { lowGrade: 50, cloth: 10 },
      image: image('grenade.molotov'),
      note: 'Fire damage varies with placement'
    }
  };

  const buildingMethods = (c4, rocket, satchel, explosiveAmmo) => [
    { method: 'c4', count: c4 },
    { method: 'rocket', count: rocket },
    { method: 'satchel', count: satchel },
    { method: 'explosiveAmmo', count: explosiveAmmo }
  ];

  const targets = [
    {
      id: 'wood-wall', name: 'Wood Wall', category: 'building', type: 'Building block', material: 'Wood', hp: 250,
      image: image('wood'), color: '#a87843', popular: 1,
      aliases: ['wooden wall', 'wood building wall', 'wood floor', 'wood foundation', 'wood roof', 'wood ceiling', 'wood half wall'],
      note: 'Building-block cost from the hard side. Floors, foundations, roofs, and other wood building blocks share this durability.',
      methods: [
        { method: 'molotov', count: 4 },
        { method: 'satchel', count: 3 },
        { method: 'explosiveAmmo', count: 49 },
        { method: 'c4', count: 1 },
        { method: 'rocket', count: 2 }
      ]
    },
    {
      id: 'stone-wall', name: 'Stone Wall', category: 'building', type: 'Building block', material: 'Stone', hp: 500,
      image: image('stones'), color: '#9a9a8e', popular: 2,
      aliases: ['stone building wall', 'stone floor', 'stone foundation', 'stone roof', 'stone ceiling', 'stone half wall'],
      note: 'Hard-side cost. Stone floors, foundations, roofs, and other stone building blocks use the same raid cost.',
      methods: buildingMethods(2, 4, 10, 185)
    },
    {
      id: 'sheet-metal-wall', name: 'Sheet Metal Wall', category: 'building', type: 'Building block', material: 'Metal', hp: 1000,
      image: image('metal.fragments'), color: '#7f999d', popular: 3,
      aliases: ['metal wall', 'sheet wall', 'metal building wall', 'metal floor', 'metal foundation', 'metal roof', 'metal ceiling'],
      note: 'Hard-side cost. Sheet-metal floors, foundations, and roofs use the same raid cost.',
      methods: buildingMethods(4, 8, 23, 400)
    },
    {
      id: 'armored-wall', name: 'Armored Wall', category: 'building', type: 'Building block', material: 'Armored', hp: 2000,
      image: image('metal.refined'), color: '#b5b8b3', popular: 4,
      aliases: ['armour wall', 'hqm wall', 'high quality wall', 'armored floor', 'armored foundation', 'armored roof', 'armored ceiling'],
      note: 'Hard-side cost. Armored floors, foundations, and roofs use the same raid cost.',
      methods: buildingMethods(8, 15, 46, 799)
    },
    {
      id: 'wooden-door', name: 'Wooden Door', category: 'doors', type: 'Door', material: 'Wood', hp: 200,
      image: image('door.hinged.wood'), color: '#9e6e3e', popular: 5,
      aliases: ['wood door', 'single wood door', 'starter door'],
      note: 'Fire is usually the practical choice. Let each Molotov finish burning before throwing the next.',
      methods: [
        { method: 'molotov', count: 2 },
        { method: 'satchel', count: 2 },
        { method: 'explosiveAmmo', count: 19 },
        { method: 'rocket', count: 1 },
        { method: 'c4', count: 1 }
      ]
    },
    {
      id: 'wood-double-door', name: 'Wood Double Door', category: 'doors', type: 'Double door', material: 'Wood', hp: 200,
      image: image('door.double.hinged.wood'), color: '#9e6e3e', popular: 12,
      aliases: ['wooden double door', 'double wood door', 'wood double'],
      note: 'Fire is the usual low-cost breach. Molotov damage can vary depending on where the flames land.',
      methods: [
        { method: 'molotov', count: 2 },
        { method: 'satchel', count: 2 },
        { method: 'explosiveAmmo', count: 19 },
        { method: 'rocket', count: 1 },
        { method: 'c4', count: 1 }
      ]
    },
    {
      id: 'sheet-metal-door', name: 'Sheet Metal Door', category: 'doors', type: 'Door', material: 'Metal', hp: 250,
      image: image('door.hinged.metal'), color: '#81989b', popular: 6,
      aliases: ['metal door', 'sheet door', 'single metal door'],
      note: 'Explosive ammo is sulfur-efficient; C4 is the quick option when speed matters.',
      methods: buildingMethods(1, 2, 4, 63)
    },
    {
      id: 'sheet-metal-double-door', name: 'Sheet Metal Double Door', category: 'doors', type: 'Double door', material: 'Metal', hp: 250,
      image: image('door.double.hinged.metal'), color: '#81989b', popular: 11,
      aliases: ['metal double door', 'double metal door', 'sheet double door'],
      note: 'Same durability and raid cost as the single sheet-metal door.',
      methods: buildingMethods(1, 2, 4, 63)
    },
    {
      id: 'garage-door', name: 'Garage Door', category: 'doors', type: 'Door', material: 'Metal', hp: 600,
      image: image('wall.frame.garagedoor'), color: '#7d898d', popular: 7,
      aliases: ['garage', 'rolling door', 'roll up door'],
      note: 'Three rockets is a common splash breach. Two C4 is faster and slightly more sulfur.',
      methods: buildingMethods(2, 3, 9, 150)
    },
    {
      id: 'armored-door', name: 'Armored Door', category: 'doors', type: 'Door', material: 'Armored', hp: 1000,
      image: image('door.hinged.toptier'), color: '#a8adaa', popular: 8,
      aliases: ['armour door', 'hqm door', 'single armored door', 'top tier door'],
      note: 'Current top-tier door values. C4 is usually the cleanest single-door method.',
      methods: buildingMethods(3, 5, 15, 250)
    },
    {
      id: 'armored-double-door', name: 'Armored Double Door', category: 'doors', type: 'Double door', material: 'Armored', hp: 1000,
      image: image('door.double.hinged.toptier'), color: '#a8adaa', popular: 13,
      aliases: ['armour double door', 'hqm double door', 'double armored door'],
      note: 'Same durability and raid cost as the single armored door.',
      methods: buildingMethods(3, 5, 15, 250)
    },
    {
      id: 'ladder-hatch', name: 'Ladder Hatch', category: 'doors', type: 'Hatch', material: 'Metal', hp: 250,
      image: image('floor.ladder.hatch'), color: '#788f91', popular: 10,
      aliases: ['floor hatch', 'metal hatch', 'ladder door'],
      note: 'Uses the same common explosive counts as a sheet-metal door.',
      methods: buildingMethods(1, 2, 4, 63)
    },
    {
      id: 'high-external-wood-wall', name: 'High External Wooden Wall', category: 'external', type: 'External wall', material: 'Wood', hp: 500,
      image: image('wall.external.high'), color: '#8d653e', popular: 9,
      aliases: ['wood high wall', 'high wood wall', 'wood compound wall', 'wood external wall', 'compound wood wall'],
      note: 'Compound wall. Molotov results depend on fire placement; eight is the practical carry count.',
      methods: [
        { method: 'molotov', count: 8 },
        { method: 'satchel', count: 6 },
        { method: 'explosiveAmmo', count: 98 },
        { method: 'c4', count: 2 },
        { method: 'rocket', count: 3 }
      ]
    },
    {
      id: 'high-external-wood-gate', name: 'High External Wooden Gate', category: 'external', type: 'External gate', material: 'Wood', hp: 500,
      image: image('gates.external.high.wood'), color: '#8d653e', popular: 16,
      aliases: ['wood high gate', 'high wood gate', 'wood compound gate', 'wood external gate'],
      note: 'The gate has the same practical breach profile as the high external wooden wall.',
      methods: [
        { method: 'molotov', count: 8 },
        { method: 'satchel', count: 6 },
        { method: 'explosiveAmmo', count: 98 },
        { method: 'c4', count: 2 },
        { method: 'rocket', count: 3 }
      ]
    },
    {
      id: 'high-external-stone-wall', name: 'High External Stone Wall', category: 'external', type: 'External wall', material: 'Stone', hp: 500,
      image: image('wall.external.high.stone'), color: '#8f9189', popular: 14,
      aliases: ['stone high wall', 'high stone wall', 'stone compound wall', 'stone external wall', 'compound stone wall'],
      note: 'Compound wall with the same common explosive counts as a stone building block.',
      methods: buildingMethods(2, 4, 10, 185)
    },
    {
      id: 'high-external-stone-gate', name: 'High External Stone Gate', category: 'external', type: 'External gate', material: 'Stone', hp: 500,
      image: image('gates.external.high.stone'), color: '#8f9189', popular: 17,
      aliases: ['stone high gate', 'high stone gate', 'stone compound gate', 'stone external gate'],
      note: 'The gate has the same common explosive counts as the high external stone wall.',
      methods: buildingMethods(2, 4, 10, 185)
    },
    {
      id: 'tool-cupboard', name: 'Tool Cupboard', category: 'deployables', type: 'Deployable', material: 'Wood', hp: 100,
      image: image('cupboard.tool'), color: '#9a7048', popular: 15,
      aliases: ['tc', 'cupboard', 'tool cabinet', 'building privilege'],
      note: 'Once exposed, fire or explosive ammo is usually sensible. A rocket or C4 is heavy overkill.',
      methods: [
        { method: 'molotov', count: 1 },
        { method: 'explosiveAmmo', count: 8 },
        { method: 'rocket', count: 1 },
        { method: 'c4', count: 1 }
      ]
    },
    {
      id: 'auto-turret', name: 'Auto Turret', category: 'deployables', type: 'Deployable', material: 'Metal', hp: 1000,
      image: image('autoturret'), color: '#79898b', popular: 18,
      aliases: ['turret', 'auto gun', 'sentry'],
      note: 'Use cover and attack the turret body. Satchels are efficient if you can place them safely.',
      methods: [
        { method: 'satchel', count: 2 },
        { method: 'c4', count: 1 },
        { method: 'explosiveAmmo', count: 100 },
        { method: 'rocket', count: 2 }
      ]
    },
    {
      id: 'reinforced-window', name: 'Reinforced Glass Window', category: 'deployables', type: 'Window', material: 'Metal', hp: 500,
      image: image('wall.window.glass.reinforced'), color: '#74999d', popular: 19,
      aliases: ['reinforced window', 'armored window', 'glass window', 'window bars', 'metal window bars'],
      note: 'Common full-destruction methods for a reinforced window insert.',
      methods: buildingMethods(2, 4, 12, 200)
    }
  ];

  const data = { metadata, methods, targets, image };
  if (typeof module !== 'undefined' && module.exports) module.exports = data;
  root.RAID_DATA = data;
})(typeof window !== 'undefined' ? window : globalThis);
