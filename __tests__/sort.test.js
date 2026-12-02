import sortHeroesByHealth from '../src/sort.js';

test('sorts heroes by health descending', () => {
  const heroes = [
    { name: 'мечник', health: 10 },
    { name: 'маг', health: 100 },
    { name: 'лучник', health: 80 },
  ];

  expect(sortHeroesByHealth(heroes)).toEqual([
    { name: 'маг', health: 100 },
    { name: 'лучник', health: 80 },
    { name: 'мечник', health: 10 },
  ]);
});

test('toBe compares references, so it does not match the sorted copy', () => {
  const heroes = [{ name: 'маг', health: 100 }];

  expect(sortHeroesByHealth(heroes)).not.toBe(heroes);
  expect(sortHeroesByHealth(heroes)).toEqual(heroes);
});
