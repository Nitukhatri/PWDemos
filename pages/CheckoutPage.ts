import { expect, type Locator, type Page } from '@playwright/test';

export class CheckoutPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly informationHeading: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly error: Locator;
  readonly overviewHeading: Locator;
  readonly overviewItems: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;
  readonly confirmationHeading: Locator;
  readonly confirmationMessage: Locator;
  readonly backHomeButton: Locator;

  constructor(readonly page: Page) {
    this.firstName = page.getByRole('textbox', { name: 'First Name' });
    this.lastName = page.getByRole('textbox', { name: 'Last Name' });
    this.postalCode = page.getByRole('textbox', { name: 'Zip/Postal Code' });
    this.informationHeading = page.getByText('Checkout: Your Information', { exact: true });
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.error = page.getByRole('alert');
    this.overviewHeading = page.getByText('Checkout: Overview', { exact: true });
    this.overviewItems = page.locator('.cart_item');
    this.itemTotal = page.locator('.summary_subtotal_label');
    this.tax = page.locator('.summary_tax_label');
    this.total = page.locator('.summary_total_label');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.confirmationHeading = page.getByText('Checkout: Complete!', { exact: true });
    this.confirmationMessage = page.getByText('Thank you for your order!', { exact: true });
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
  }

  async fillInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    if (firstName) await this.firstName.fill(firstName);
    if (lastName) await this.lastName.fill(lastName);
    if (postalCode) await this.postalCode.fill(postalCode);
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async expectOverview(): Promise<void> {
    await expect(this.overviewHeading).toBeVisible();
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  async backHome(): Promise<void> {
    await this.backHomeButton.click();
  }
}
