import * as migration_20261202_125420_initial from './20261202_125420_initial';

export const migrations = [
  {
    up: migration_20261202_125420_initial.up,
    down: migration_20261202_125420_initial.down,
    name: '20261202_125420_initial'
  },
];
