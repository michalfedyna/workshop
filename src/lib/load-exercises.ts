import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

async function readDirRecursive(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await readDirRecursive(fullPath)));
    } else {
      files.push(fullPath);
    }
  }
  return files;
}

export async function loadExerciseFiles(lessonId: string): Promise<Record<string, string> | null> {
  const exerciseDir = join(process.cwd(), 'src', 'data', 'exercises', lessonId);

  let files: string[];
  try {
    files = await readDirRecursive(exerciseDir);
  } catch {
    return null;
  }

  if (files.length === 0) return null;

  const result: Record<string, string> = {};
  for (const filePath of files) {
    const relativePath = relative(exerciseDir, filePath);
    result[relativePath] = await readFile(filePath, 'utf-8');
  }
  return result;
}
