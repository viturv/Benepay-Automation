import { expect, test } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { generateInvoicePdf } from './generateInvoicePdf.js';

test('generateInvoicePdf preserves existing invoice PDFs', async () => {
  const invoicesDir = path.resolve('invoices');
  const existingPdf = path.join(invoicesDir, `preserve-${randomUUID()}.pdf`);
  fs.mkdirSync(invoicesDir, { recursive: true });
  fs.writeFileSync(existingPdf, 'existing test PDF');

  let generatedFilePath: string | undefined;
  try {
    const generated = await generateInvoicePdf();
    generatedFilePath = generated.filePath;

    expect(fs.existsSync(existingPdf)).toBe(true);
    expect(fs.existsSync(generatedFilePath)).toBe(true);
  } finally {
    if (generatedFilePath && fs.existsSync(generatedFilePath)) {
      fs.rmSync(generatedFilePath);
    }
    if (fs.existsSync(existingPdf)) {
      fs.rmSync(existingPdf);
    }
  }
});
