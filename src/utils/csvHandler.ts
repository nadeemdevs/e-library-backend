import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';

export const readCSV = <T>(filePath: string): T[] => {
  try {
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    return parse(fileContent, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
    }) as T[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return [];
    }
    throw error;
  }
};

export const writeCSV = <T>(filePath: string, data: T[]): void => {
  const output = stringify(data, { header: true });
  fs.writeFileSync(filePath, output);
};

export const appendToCSV = <T>(filePath: string, data: T[]): void => {
  const existing = readCSV<T>(filePath);
  const updated = existing.concat(data);
  writeCSV(filePath, updated);
};
