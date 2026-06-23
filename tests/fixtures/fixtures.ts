import { test as base, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

type Fixtures = {
  data: any;
};

export const test = base.extend<Fixtures>({
  data: async ({}: any, use: (arg0: any) => any) => {
    const dataPath = path.resolve(process.cwd(), 'tests', 'data', 'testData.json');
    const raw = await fs.promises.readFile(dataPath, 'utf-8');
    const testData = JSON.parse(raw);
    await use(testData);
  },
});

export { expect };
