import { globSync } from 'fs';
import { isAbsolute, relative } from 'path';

/**
 * Finds files with Node's built-in glob. Relative matches are normalized to be
 * relative to the working directory, for example `../a.prisma` rather than
 * `../../lib/a.prisma` when running in `lib/b`.
 */
export function findFiles(pattern: string): string[] {
  return globSync(pattern).map((file) =>
    isAbsolute(file) ? file : relative('', file),
  );
}
