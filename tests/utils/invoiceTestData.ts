import { expect, type Locator, type Page } from '@playwright/test';
import { selectDynamicOption } from './dynamicData.js';

interface InvoiceClient {
  clientId: number | string;
  clientName: string;
}

interface ClientDetails {
  coaEntries?: Array<{
    activeStatus: number;
    coaShortName?: string;
    glCode?: string;
  }>;
  preferences?: Array<{
    preferenceKey: string;
    preferenceValue?: string;
  }>;
}

interface InvoiceSupplier {
  supplierId: number | string;
  supplierName: string;
}

interface SupplierAccount {
  bankAccountId: number;
  defaultCurrency?: string;
  activeStatus?: number;
  accountReference?: string;
}

export interface InvoiceSetup {
  client: InvoiceClient;
  currency: string;
  supplierId: number | string;
  supplierName: string;
}

export async function openInvoiceFormWithAvailableData(
  page: Page,
  baseUrl: string
): Promise<InvoiceSetup> {
  const clientListResponsePromise = page.waitForResponse(
    (response) => response.url().includes('/v1/clientList'),
    { timeout: 30_000 }
  );
  await page.goto(`${baseUrl}/invoices`);
  await page.getByRole('button', { name: 'Create Invoice' }).click();

  const clientListResponse = await clientListResponsePromise;
  expect(clientListResponse.ok(), 'Could not load clients for invoice creation.').toBeTruthy();
  const apiBaseUrl = clientListResponse.url().replace(/\/v1\/clientList(?:\?.*)?$/, '');
  const token = await page.evaluate(() => sessionStorage.getItem('clientJwt'));
  if (!token) throw new Error('The authenticated test session has no API token.');

  const clients = (await clientListResponse.json()) as InvoiceClient[];
  const setup = await findInvoiceSetup(page, apiBaseUrl, token, clients);
  const clientCombobox = page.locator('label[for="clientName"]').locator('..').getByRole('combobox');
  if ((await clientCombobox.innerText()).trim() !== setup.client.clientName) {
    const clientDetailsResponse = page.waitForResponse((response) =>
      response.url().endsWith(`/v1/clients/${setup.client.clientId}`)
    );
    const suppliersResponse = page.waitForResponse((response) =>
      response.url().includes(`/v1/supplierList/${setup.client.clientId}`)
    );
    await selectDynamicOption(page, clientCombobox, setup.client.clientName);
    await Promise.all([clientDetailsResponse, suppliersResponse]);
  }

  const supplierCombobox = page
    .locator('label[for="supplierName"]')
    .first()
    .locator('..')
    .getByRole('combobox');
  if ((await supplierCombobox.innerText()).trim() !== setup.supplierName) {
    const bankAccountsResponse = page.waitForResponse((response) =>
      response.url().includes(`/v1/suppliers/${setup.supplierId}/bank-accounts`)
    );
    await selectDynamicOption(page, supplierCombobox, setup.supplierName);
    await bankAccountsResponse;
  }

  await chooseAvailableOption(
    page,
    page.locator('label[for="currency"]').locator('..').getByRole('combobox'),
    new RegExp(`^${setup.currency}\\b`, 'i')
  );

  const accountCombobox = page
    .getByText('Supplier Account', { exact: false })
    .last()
    .locator('..')
    .getByRole('combobox');
  await expect(accountCombobox).toBeEnabled({ timeout: 15_000 });
  await chooseAvailableOption(
    page,
    accountCombobox,
    new RegExp(`\\b${setup.currency}\\b`, 'i')
  );

  const accountReferenceCheckbox = page.locator('#supplier-account-reference-checkbox');
  if (await accountReferenceCheckbox.isVisible()) {
    await accountReferenceCheckbox.check();
  }

  return setup;
}

export async function chooseAvailableOption(
  page: Page,
  combobox: Locator,
  preferred?: RegExp
): Promise<void> {
  await combobox.click();
  const listbox = page.getByRole('listbox').last();
  const options = listbox.getByRole('option');
  await expect(options.first()).toBeVisible({ timeout: 15_000 });

  const preferredOption = preferred ? options.filter({ hasText: preferred }).first() : null;
  if (preferredOption && (await preferredOption.count()) > 0) {
    await preferredOption.click();
    return;
  }

  await options.first().click();
}

export async function selectUploadInvoiceClientAndCurrency(
  page: Page,
  setup: InvoiceSetup
): Promise<void> {
  const clientCombobox = page
    .locator('label[for="client"]')
    .locator('xpath=../..')
    .getByRole('combobox');
  const clientDetailsResponse = page.waitForResponse((response) =>
    response.url().endsWith(`/v1/clients/${setup.client.clientId}`)
  );
  await selectDynamicOption(page, clientCombobox, setup.client.clientName);
  await clientDetailsResponse;

  const currencyCombobox = page
    .locator('label[for="invoiceNumber"]')
    .nth(1)
    .locator('..')
    .getByRole('combobox');
  await expect(currencyCombobox).toBeEnabled({ timeout: 15_000 });

  const selectedCurrency = (await currencyCombobox.innerText()).trim();
  if (!new RegExp(`\\b${setup.currency}\\b`, 'i').test(selectedCurrency)) {
    await chooseAvailableOption(
      page,
      currencyCombobox,
      new RegExp(`\\b${setup.currency}\\b`, 'i')
    );
  }
}

export async function selectUploadInvoiceSupplier(
  page: Page,
  setup: InvoiceSetup
): Promise<void> {
  const supplierCombobox = page
    .locator('label[for="supplier"]')
    .locator('xpath=../..')
    .getByRole('combobox');
  const accountsResponse = page.waitForResponse((response) =>
    response.url().includes(`/v1/suppliers/${setup.supplierId}/bank-accounts`)
  );
  await selectDynamicOption(page, supplierCombobox, setup.supplierName);
  await accountsResponse;
}

async function findInvoiceSetup(
  page: Page,
  apiBaseUrl: string,
  token: string,
  clients: InvoiceClient[]
): Promise<InvoiceSetup> {
  const headers = { Authorization: `Bearer ${token}` };

  for (const client of clients) {
    if (Number(client.clientId) <= 0) continue;

    const [detailsResponse, suppliersResponse] = await Promise.all([
      page.request.get(`${apiBaseUrl}/v1/clients/${client.clientId}`, { headers }),
      page.request.get(`${apiBaseUrl}/v1/supplierList/${client.clientId}`, { headers }),
    ]);
    expect(
      detailsResponse.ok(),
      `Could not load details for client ${client.clientId}.`
    ).toBeTruthy();
    expect(
      suppliersResponse.ok(),
      `Could not load suppliers for client ${client.clientId}.`
    ).toBeTruthy();

    const detailsEnvelope = (await detailsResponse.json()) as { data?: ClientDetails };
    const suppliers = (await suppliersResponse.json()) as InvoiceSupplier[];
    const hasGlCode = detailsEnvelope.data?.coaEntries?.some(
      (entry) =>
        entry.activeStatus === 1 &&
        entry.glCode &&
        entry.coaShortName !== 'BANK' &&
        entry.coaShortName !== 'CASH'
    );
    const allowedCurrencies = detailsEnvelope.data?.preferences
      ?.find((preference) => preference.preferenceKey === 'AL_INV_CCY')
      ?.preferenceValue?.split(',')
      .map((currency) => currency.trim())
      .filter(Boolean);

    if (!hasGlCode || !allowedCurrencies?.length) continue;

    for (const supplier of suppliers) {
      const accountsResponse = await page.request.get(
        `${apiBaseUrl}/v1/suppliers/${supplier.supplierId}/bank-accounts`,
        { headers }
      );
      expect(
        accountsResponse.ok(),
        `Could not load bank accounts for supplier ${supplier.supplierId}.`
      ).toBeTruthy();

      const accountsBody = (await accountsResponse.json()) as
        | { data?: SupplierAccount[] }
        | SupplierAccount[];
      const accounts = Array.isArray(accountsBody) ? accountsBody : accountsBody.data || [];
      const account = accounts.find(
        (candidate) =>
          candidate.bankAccountId &&
          (candidate.activeStatus === undefined || candidate.activeStatus === 1) &&
          candidate.defaultCurrency &&
          allowedCurrencies.some(
            (currency) =>
              currency.toUpperCase() === candidate.defaultCurrency?.toUpperCase()
          )
      );

      if (account?.defaultCurrency) {
        return {
          client,
          currency: account.defaultCurrency,
          supplierId: supplier.supplierId,
          supplierName: supplier.supplierName,
        };
      }
    }
  }

  throw new Error(
    'No accessible client has a supplier bank account, an active GL code, and a matching invoice currency.'
  );
}
