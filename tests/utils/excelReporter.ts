import type { Reporter, TestCase, TestResult, FullResult } from '@playwright/test/reporter';
import ExcelJS from 'exceljs';
import fs from 'fs';
import path from 'path';
import os from 'os';

interface RowData {
  title: string;
  status: string;
  duration: number;
  file: string;
  failureReason: string;
  line: number | string;
  column: number | string;
}

export function formatFailureReason(message: string | undefined): string {
  if (!message?.trim()) return '';

  const lines = message
    .replace(/\u001b\[[0-9;]*m/g, '')
    .split(/\r?\n/);
  const details: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (/^at\s/.test(trimmed) || /^>?\s*\d+\s*\|/.test(trimmed)) break;
    if (trimmed) details.push(trimmed);
    if (details.length >= 12) break;
  }

  return details.join('\n').slice(0, 8_000);
}

class ExcelReporter implements Reporter {
  private rows: RowData[] = [];

  onTestEnd(test: TestCase, result: TestResult): void {
    const err = result.errors?.find((error) => error.location) || result.errors?.[0] || result.error;
    this.rows.push({
      title: test.title,
      status: result.status,
      duration: result.duration,
      file: err?.location?.file || test.location?.file || '',
      failureReason: result.status === 'passed'
        ? ''
        : formatFailureReason(err?.message) || `Test ended with status "${result.status}" without an error message.`,
      line: err?.location?.line ?? '',
      column: err?.location?.column ?? '',
    });
  }

  async onEnd(_result: FullResult): Promise<void> {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Playwright Results');

    worksheet.columns = [
      { header: 'Test Name', key: 'title', width: 50 },
      { header: 'Status', key: 'status', width: 20 },
      { header: 'Duration (ms)', key: 'duration', width: 20 },
      { header: 'File', key: 'file', width: 60 },
      { header: 'Failure Reason', key: 'failureReason', width: 100 },
      { header: 'Error Line', key: 'line', width: 15 },
      { header: 'Error Column', key: 'column', width: 15 },
    ];

    for (const row of this.rows) {
      worksheet.addRow(row);
    }

    worksheet.getRow(1).font = { bold: true };
    worksheet.autoFilter = { from: 'A1', to: 'G1' };
    worksheet.getColumn('failureReason').alignment = { vertical: 'top', wrapText: true };

    const outputFolder = './test-results';
    if (!fs.existsSync(outputFolder)) {
      fs.mkdirSync(outputFolder, { recursive: true });
    }

    const outputFile = path.join(outputFolder, 'Playwright-Test-Report.xlsx');
    await workbook.xlsx.writeFile(outputFile);

    const desktopPath = path.join(os.homedir(), 'Desktop', 'Playwright-Test-Report.xlsx');
    fs.copyFileSync(outputFile, desktopPath);
    console.log(`\nExcel Report Generated: ${outputFile} (and copied to ${desktopPath})\n`);
  }
}

export default ExcelReporter;
