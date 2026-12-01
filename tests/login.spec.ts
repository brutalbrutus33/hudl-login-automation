import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { loginCredentials } from '../test-data/login-data';

const loginUrl = 'https://www.hudl.com/login';
const userAccountUrl = 'https://www.hudl.com/home';

const emailUrlPattern = /identity\.hudl\.com\/u\/login\/identifier/;
const passwordUrlPattern = /identity\.hudl\.com\/u\/login\/password/;
const createAccountUrlPattern = /identity\.hudl\.com\/u\/signup\/identifier/;
const forgotPasswordUrlPattern = /identity\.hudl\.com\/u\/reset-password\/request\/prod-hudl-users-terraform/

const validFormatEmail = 'test.email@test.com';
const invalidEmail = 'invalid.email123';
const invalidPassword = '1nv471d.pa55w0rd';

test.describe('Login - Email Stage', () => {

    test.beforeEach(async ({page}) => {
        await page.goto(loginUrl);
    });

    test('Email page loads correctly', async ({ page }) => {
        const loginPage = new LoginPage(page);
        
        await expect(page).toHaveURL(emailUrlPattern);
        await expect(loginPage.emailInput).toBeEditable();
        await expect(loginPage.emailContinueButton).toBeVisible();
    })

    test('Validates empty email address', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.emailContinueButton.click();
        
        await expect(page).toHaveURL(emailUrlPattern);
        await expect(loginPage.emailInput).toBeEditable();
        await expect(loginPage.emptyEmailValidationMessage).toBeVisible();
    });

    test('Rejects invalid email address', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.emailInput.fill(invalidEmail);
        await loginPage.emailContinueButton.click();

        await expect(page).toHaveURL(emailUrlPattern);
        await expect(loginPage.emailInput).toBeEditable();
        await expect(loginPage.invalidEmailValidationMessage).toBeVisible();
    });

    test('Redirects to password page with valid email', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.emailInput.fill(validFormatEmail);
        await loginPage.emailContinueButton.click();
        
        await expect(page).toHaveURL(passwordUrlPattern);
        await expect(loginPage.emailInput).toHaveValue(validFormatEmail);
        await expect(loginPage.emailInput).not.toBeEditable();
        await expect(loginPage.passwordInput).toBeVisible();
    });

    test('Redirects to email page when edit is clicked', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.emailInput.fill(validFormatEmail);
        await loginPage.emailContinueButton.click();
        
        await expect(page).toHaveURL(passwordUrlPattern);
        
        await loginPage.emailEditButton.click();

        await expect(page).toHaveURL(emailUrlPattern);
        await expect(loginPage.emailInput).toBeEditable();
    });

    test('Redirects to account creation page when create account link is clicked', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.emailCreateAccountLink.click();
        
        await expect(page).toHaveURL(createAccountUrlPattern);
    });

});

test.describe('Login - Password Stage', () => {

    test.beforeEach(async ({page}) => {
        await page.goto(loginUrl);
    });

    test('Password page loads correctly', async ({ page }) => {
        const loginPage = new LoginPage(page);
        
        await loginPage.emailInput.fill(validFormatEmail);
        await loginPage.emailContinueButton.click();

        await expect(page).toHaveURL(passwordUrlPattern);
        await expect(loginPage.passwordInput).toBeVisible();
    });

    test('Validates empty password', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.emailInput.fill(validFormatEmail);
        await loginPage.emailContinueButton.click();
        
        await expect(page).toHaveURL(passwordUrlPattern);

        await loginPage.passwordContinueButton.click();
        
        await expect(page).toHaveURL(passwordUrlPattern);
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.emptyPasswordValidationMessage).toBeVisible();
    });

    test('Rejects invalid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.emailInput.fill(loginCredentials.email);
        await loginPage.emailContinueButton.click();
        
        await expect(page).toHaveURL(passwordUrlPattern);

        await loginPage.passwordInput.fill(invalidPassword);
        await loginPage.passwordContinueButton.click();
        
        await expect(page).toHaveURL(passwordUrlPattern);
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.invalidPasswordValidationMessage).toBeVisible();
    });

    test('Toggles password visibility', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.emailInput.fill(loginCredentials.email);
        await loginPage.emailContinueButton.click();
        
        await expect(page).toHaveURL(passwordUrlPattern);

        await loginPage.passwordInput.fill(invalidPassword);

        await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');

        await loginPage.showPasswordButton.click();

        await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');
        await expect(loginPage.passwordInput).toHaveValue(invalidPassword);
        await expect(loginPage.hidePasswordButton).toBeVisible();

        await loginPage.hidePasswordButton.click();
        
        await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
        await expect(loginPage.showPasswordButton).toBeVisible();
    });

    test('Redirects to user page with valid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.emailInput.fill(loginCredentials.email);
        await loginPage.emailContinueButton.click();
        
        await expect(page).toHaveURL(passwordUrlPattern);

        await loginPage.passwordInput.fill(loginCredentials.password);
        await loginPage.passwordContinueButton.click();
        
        await expect(page).toHaveURL(userAccountUrl);
    });

    test('Redirects to reset password page when forgot password link is clicked', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.emailInput.fill(validFormatEmail);
        await loginPage.emailContinueButton.click();
        
        await expect(page).toHaveURL(passwordUrlPattern);
        await expect(loginPage.emailInput).toHaveValue(validFormatEmail);

        await loginPage.forgotPasswordLink.click();

        await expect(page).toHaveURL(forgotPasswordUrlPattern);
    });

    test('Redirects to account creation page when create account link is clicked', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.emailInput.fill(validFormatEmail);
        await loginPage.emailContinueButton.click();
        
        await expect(page).toHaveURL(passwordUrlPattern);

        await loginPage.passwordCreateAccountLink.click();
        
        await expect(page).toHaveURL(createAccountUrlPattern);
    });
    
});
