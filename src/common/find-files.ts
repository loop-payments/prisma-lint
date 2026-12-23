import { glob } from 'fs/promises';
import { isAbsolute, relative } from 'path';

/**
 * Finds files with Node's built-in glob. Relative matches are normalized to be
 * relative to the working directory, for example `../a.prisma` rather than
 * `../../lib/a.prisma` when running in `lib/b`.
 */
export async function findFiles(pattern: string): Promise<string[]> {
  const files: string[] = [];
  for await (const file of glob(pattern)) {
    files.push(isAbsolute(file) ? file : relative('', file));
  }
  return files;
}
