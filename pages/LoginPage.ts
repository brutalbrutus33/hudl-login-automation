import { Page, Locator } from '@playwright/test'

export class LoginPage {
  // Email stage
  readonly emailInput: Locator;
  readonly emailContinueButton: Locator;
  readonly emailCreateAccountLink: Locator;
  readonly googleLoginButton: Locator;
  readonly facebookLoginButton: Locator;
  readonly appleLoginButton: Locator;

  // Password stage
  readonly displayedEmail: Locator;
  readonly emailEditButton: Locator;
  readonly passwordInputField: Locator;
  readonly showPasswordButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly passwordContinueButton: Locator;
  readonly passwordCreateAccountLink: Locator;

  constructor(private page: Page) {
    // Email stage
    this.emailInput = page.getByLabel('Email');
    this.emailContinueButton = page.getByRole('button', { name: 'Continue' });
    this.emailCreateAccountLink = page.getByRole('link', { name: 'Create Account' });
    this.googleLoginButton = page.getByRole('button', { name: 'Continue with Google' });
    this.facebookLoginButton = page.getByRole('button', { name: 'Continue with Facebook' });
    this.appleLoginButton = page.getByRole('button', { name: 'Continue with Apple' });

    // Password stage
    this.displayedEmail = page.getByLabel('');
    this.emailEditButton = page.getByRole('button', { name: 'Edit' });
    this.passwordInputField = page.getByLabel('Password');
    this.showPasswordButton = page.getByRole('button', { name: 'Show password' });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot password?' });
    this.passwordContinueButton = page.getByRole('button', { name: 'Continue' });
    this.passwordCreateAccountLink = page.getByRole('link', { name: 'Create Account' });
  }
}