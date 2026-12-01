import { Page, Locator } from '@playwright/test'

export class LoginPage {
  // Email stage
  readonly emailInput: Locator;
  readonly emailContinueButton: Locator;
  readonly emailCreateAccountLink: Locator;
  readonly googleLoginButton: Locator;
  readonly facebookLoginButton: Locator;
  readonly appleLoginButton: Locator;

  readonly emptyEmailValidationMessage: Locator;
  readonly invalidEmailValidationMessage: Locator;
  readonly emptyPasswordValidationMessage: Locator;
  readonly invalidPasswordValidationMessage: Locator;

  // Password stage
  readonly displayedEmail: Locator;
  readonly emailEditButton: Locator;
  readonly passwordInput: Locator;
  readonly showPasswordButton: Locator;
  readonly hidePasswordButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly passwordContinueButton: Locator;
  readonly passwordCreateAccountLink: Locator;

  constructor(private page: Page) {
    // Email stage
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.emailContinueButton = page.getByRole('button', { name: 'Continue', exact: true });
    this.emailCreateAccountLink = page.getByRole('link', { name: 'Create Account' });
    this.googleLoginButton = page.getByRole('button', { name: 'Continue with Google' });
    this.facebookLoginButton = page.getByRole('button', { name: 'Continue with Facebook' });
    this.appleLoginButton = page.getByRole('button', { name: 'Continue with Apple' });
    
    this.emptyEmailValidationMessage = page.getByText('Please enter your email address');
    this.invalidEmailValidationMessage = page.getByText('Enter a valid email.');

    // Password stage
    this.displayedEmail = page.getByRole('textbox', { name: 'Email' });
    this.emailEditButton = page.getByRole('link', { name: 'Edit email address' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.showPasswordButton = page.getByRole('button', { name: 'Show password' });
    this.hidePasswordButton = page.getByRole('button', { name: 'Hide password' });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot password?' });
    this.passwordContinueButton = page.getByRole('button', { name: 'Continue', exact: true });
    this.passwordCreateAccountLink = page.getByRole('link', { name: 'Create Account' });
  
    this.emptyPasswordValidationMessage = page.getByText('Please enter your password');
    this.invalidPasswordValidationMessage = page.getByText('Your email or password is incorrect. Try again.');
  }
}