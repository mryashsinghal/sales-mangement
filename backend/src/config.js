// simple config centralization

import path from 'path';
import { fileURLToPath } from 'url';

export const PORT = process.env.PORT || 5000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const CSV_PATH = process.env.CSV_PATH || path.join(__dirname, 'data', 'sales.csv');
export const PAGE_SIZE = 10;