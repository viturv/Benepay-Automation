import { expect, test } from '../../../utils/adminFixture.js';
import { BASE_URL } from '../../../utils/config.js';
import { requireVisible } from '../../../utils/dynamicData.js';
import type { APIResponse, Page } from '@playwright/test';

test.setTimeout(90_000);

test('submit a dynamically generated International CSV draft', async ({ page }) => {
  const clientListResponsePromise = page.waitForResponse(
    (response) => response.url().includes('/v1/clientList'),
    { timeout: 30_000 }
  );
  await page.goto(`${BASE_URL}/payments?tab=bulk-payments`);
  await expect(page.getByRole('tab', { name: 'Bulk Payments' })).toBeVisible({
    timeout: 20_000,
  });

  const clientListResponse = await clientListResponsePromise;
  expect(clientListResponse.ok(), 'Could not load clients for the International CSV test.').toBeTruthy();

  const apiBaseUrl = clientListResponse.url().replace(/\/v1\/clientList(?:\?.*)?$/, '');
  const token = await page.evaluate(() => sessionStorage.getItem('clientJwt'));
  if (!token) throw new Error('The authenticated test session has no API token.');

  const headers = { Authorization: `Bearer ${token}` };
  const clientList = (await clientListResponse.json()) as Client[];
  const lookupResponse = await page.request.get(`${apiBaseUrl}/v1/lookup/35`, { headers });
  const fileTypes = await readApiData<LookupEntry[]>(lookupResponse, 'bulk file types');
  const csvFileType = fileTypes.find((fileType) => fileType.lookupCode === 'INTLCSV');
  if (!csvFileType) throw new Error('The International CSV file type is not configured.');

  const clientAndAccount = await findClientAccountWithAllowedCurrency(
    page,
    apiBaseUrl,
    headers,
    clientList
  );
  const runId = Date.now();
  const fileName = `playwright-international-${runId}.csv`;
  const processingDate = new Date();
  processingDate.setDate(processingDate.getDate() + 5);
  const processingDateText = processingDate.toISOString().slice(0, 10);
  const currency = clientAndAccount.currency;
  const beneficiaryCountry = currency === 'GBP' ? 'GB' : 'US';
  const bankBic = beneficiaryCountry === 'GB' ? 'BARCGB22' : 'PNCCUS33';
  const csv = [
    [
      'Client Id',
      'Payment Amount',
      'Payment Currency',
      'Payment Reference',
      'Beneficiary Name',
      'Beneficiary Type',
      'Beneficiary Country Code',
      'Beneficiary Account currency',
      'Beneficiary Bank SWIFT BIC',
      'Beneficiary Bank country code',
      'Beneficiary Bank Branch Code',
      'Beneficiary Local Account No',
      'Beneficiary Street',
      'Beneficiary Town',
      'Beneficiary State',
      'Beneficiary Post Code',
    ],
    [
      clientAndAccount.client.clientId,
      '1.00',
      currency,
      `PW-${runId}`,
      `Playwright Recipient ${runId}`,
      'Individual',
      beneficiaryCountry,
      currency,
      bankBic,
      beneficiaryCountry,
      '043002',
      String(runId).slice(-8),
      '800 Market Street',
      beneficiaryCountry === 'GB' ? 'London' : 'Pittsburgh',
      beneficiaryCountry === 'GB' ? '' : 'PA',
      beneficiaryCountry === 'GB' ? 'SW1A 1AA' : '15222',
    ],
  ]
    .map((row) => row.map(escapeCsv).join(','))
    .join('\r\n');

  const uploadResponse = await page.request.post(`${apiBaseUrl}/v1/bulk-payment/upload`, {
    headers,
    data: {
      clientId: clientAndAccount.client.clientId,
      file: Buffer.from(csv, 'utf8').toString('base64'),
      currency,
      debitAccountId: clientAndAccount.account.clientAccountId,
      fileName,
      fileType: csvFileType.seqNo,
      processDate: processingDateText,
      description: `Playwright International CSV draft ${runId}`,
    },
  });
  const uploadResult = await readApiData<UploadResult>(uploadResponse, 'International CSV upload');
  expect(
    uploadResult.status,
    `The generated International CSV file did not validate: ${uploadResult.validationErrors?.join('; ')}`
  ).toBe('VALIDATED');
  expect(uploadResult.validRows).toBeGreaterThan(0);

  await page.reload();
  const draftRow = page.locator('tbody tr').filter({ hasText: fileName });
  await requireVisible(draftRow, `The generated CSV draft ${fileName} was not listed.`, 30_000);
  await expect(draftRow).toContainText(/International CSV/i);
  await expect(draftRow).toContainText(/Validation Passed/i);

  await draftRow.getByRole('button').last().click();
  await page.getByRole('menuitem', { name: 'View Details' }).click();

  const proceedButton = page.getByRole('button', { name: 'Proceed' });
  await expect(proceedButton).toBeVisible({ timeout: 30_000 });
  await proceedButton.click();

  const existingBeneficiaryDialog = page.getByRole('dialog', {
    name: /Existing Beneficiary Found/i,
  });
  const duplicateDialog = page.getByRole('dialog', {
    name: /Potential Duplicate Payment Detected/i,
  });
  const submittedMessage = page.getByText(
    /Bulk payment file with \d+ valid payment\(s\) has been submitted for approval/i
  );

  await expect(
    existingBeneficiaryDialog.or(duplicateDialog).or(submittedMessage)
  ).toBeVisible({ timeout: 30_000 });

  if (await existingBeneficiaryDialog.isVisible()) {
    await existingBeneficiaryDialog
      .getByRole('button', { name: 'Proceed Without Update' })
      .click();
  }

  if (await duplicateDialog.isVisible()) {
    await duplicateDialog.getByRole('button', { name: 'Proceed Anyway' }).click();
  }

  await expect(submittedMessage).toBeVisible({ timeout: 30_000 });
});

interface Client {
  clientId: number | string;
  clientName: string;
}

interface ClientAccount {
  clientAccountId: number;
  currency: string;
  accountNo?: string;
  iban?: string;
}

interface LookupEntry {
  lookupCode: string;
  seqNo: number;
}

interface UploadResult {
  status: string;
  validRows: number;
  validationErrors?: string[];
}

async function findClientAccountWithAllowedCurrency(
  page: Page,
  apiBaseUrl: string,
  headers: Record<string, string>,
  clients: Client[]
): Promise<{ client: Client; account: ClientAccount; currency: string }> {
  for (const client of clients) {
    if (Number(client.clientId) <= 0) continue;

    const [accountsResponse, preferenceResponse] = await Promise.all([
      page.request.get(`${apiBaseUrl}/v1/clients/${client.clientId}/accounts`, { headers }),
      page.request.get(
        `${apiBaseUrl}/v1/clients/preferences/${client.clientId}/AL_INV_CCY`,
        { headers }
      ),
    ]);

    const accounts = await readApiData<ClientAccount[]>(
      accountsResponse,
      `accounts for client ${client.clientId}`
    );
    const allowedCurrencies = await readApiData<string | null>(
      preferenceResponse,
      `allowed currencies for client ${client.clientId}`
    );
    const allowedCurrencySet = new Set(
      (allowedCurrencies || '')
        .split(',')
        .map((currency) => currency.trim().toUpperCase())
        .filter(Boolean)
    );
    const account = accounts.find(
      (candidate) =>
        candidate.clientAccountId &&
        allowedCurrencySet.has(candidate.currency?.toUpperCase())
    );

    if (account) {
      return {
        client,
        account,
        currency: account.currency.toUpperCase(),
      };
    }
  }

  throw new Error('No accessible client has an account in one of its allowed currencies.');
}

async function readApiData<T>(response: APIResponse, resource: string): Promise<T> {
  expect(response.ok(), `Could not load ${resource}: HTTP ${response.status()}`).toBeTruthy();
  const body = (await response.json()) as { data?: T };
  if (body.data === undefined) {
    throw new Error(`The API response did not contain data for ${resource}.`);
  }
  return body.data;
}

function escapeCsv(value: string | number): string {
  const text = String(value);
  return `"${text.replace(/"/g, '""')}"`;
}
