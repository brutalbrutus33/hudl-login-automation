import { Page, Locator } from '@playwright/test'

export class LoginPage {
  readonly emailInput: Locator;
  readonly continueButton: Locator;

  constructor(private page: Page) {
    this.emailInput = page.getByLabel('Email');
    this.continueButton = page.getByRole('button', {
      name: 'Continue'
    });
  }
}