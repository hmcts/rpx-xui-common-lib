import { Page } from '@playwright/test';

export class ServiceSelectionPage {
  constructor(private readonly page: Page) {}

  readonly search = this.page.getByRole('combobox', { name: 'Choose services' });
  readonly options = this.page.getByRole('option');
  readonly add = this.page.getByRole('button', { name: 'Add service' });
  readonly disable = this.page.getByRole('button', { name: 'Disable service search', exact: true });
  readonly enable = this.page.getByRole('button', { name: 'Enable service search', exact: true });
  readonly submit = this.page.getByRole('button', { name: 'Submit selection', exact: true });
  readonly value = this.page.getByTestId('services-value');
  readonly changes = this.page.getByTestId('services-changes');
  readonly selected = this.page.locator('xuilib-find-service .selection-container button');

  async choose(label: string) {
    await this.search.fill(label);
    await this.page.getByRole('option', { name: label, exact: true }).click();
  }
}
