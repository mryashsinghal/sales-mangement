

import fs from 'fs';
import csv from 'csv-parser';
import { CSV_PATH } from '../config.js';

function streamCSV(onRow, onEnd) {
  const stream = fs.createReadStream(CSV_PATH)
    .pipe(csv())
    .on('data', (row) => onRow(row))
    .on('end', () => onEnd())
    .on('error', (err) => console.error("CSV Error:", err));
}

export default streamCSV;