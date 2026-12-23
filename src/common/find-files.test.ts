import { basename, resolve } from 'path';

import { findFiles } from '#src/common/find-files.js';

describe('findFiles', () => {
  it('normalizes relative matches to the working directory', async () => {
    const parent = `../${basename(process.cwd())}`;
    expect(await findFiles(`${parent}/package.{json,yaml}`)).toEqual([
      'package.json',
    ]);
  });

  it('keeps absolute matches absolute', async () => {
    const file = resolve('package.json');
    expect(await findFiles(file)).toEqual([file]);
  });
});
