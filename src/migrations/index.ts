import * as migration_20261202_125420_initial from './20261202_125420_initial';
import * as migration_20261203_115035_old_site_content from './20261203_115035_old_site_content';
import * as migration_20261207_150000_optional_intake_dates from './20261207_150000_optional_intake_dates';

export const migrations = [
  {
    up: migration_20261202_125420_initial.up,
    down: migration_20261202_125420_initial.down,
    name: '20261202_125420_initial',
  },
  {
    up: migration_20261203_115035_old_site_content.up,
    down: migration_20261203_115035_old_site_content.down,
    name: '20261203_115035_old_site_content'
  },
  {
    up: migration_20261207_150000_optional_intake_dates.up,
    down: migration_20261207_150000_optional_intake_dates.down,
    name: '20261207_150000_optional_intake_dates',
  },
];
