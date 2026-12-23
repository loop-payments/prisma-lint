import { basename, resolve } from 'path';

import { findFiles } from '#src/common/find-files.js';

describe('findFiles', () => {
  it('normalizes relative matches to the working directory', () => {
    const parent = `../${basename(process.cwd())}`;
    expect(findFiles(`${parent}/package.{json,yaml}`)).toEqual([
      'package.json',
    ]);
  });

  it('keeps absolute matches absolute', () => {
    const file = resolve('package.json');
    expect(findFiles(file)).toEqual([file]);
  });
});
