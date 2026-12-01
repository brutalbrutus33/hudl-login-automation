import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const loginUrl = 'https://www.hudl.com/login';

const emailUrlPattern = /identity\.hudl\.com\/u\/login\/identifier/;
const passwordUrlPattern = /identity\.hudl\.com\/u\/login\/password/;
const createAccountUrlPattern = /identity\.hudl\.com\/u\/signup\/identifier/;

const validEmail = 'test.email@test.com'
const invalidEmail = 'invalid.email123'

test.describe('Login - Email Stage', () => {

    test.beforeEach(async ({page}) => {
        await page.goto(loginUrl);
    });

    test('Email page loads correctly', async ({ page }) => {
        const loginPage = new LoginPage(page);
        
        await expect(page).toHaveURL(emailUrlPattern)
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

        await loginPage.emailInput.fill(validEmail);
        await loginPage.emailContinueButton.click();
        
        await expect(page).toHaveURL(passwordUrlPattern);
        await expect(loginPage.emailInput).toHaveValue(validEmail);
        await expect(loginPage.emailInput).not.toBeEditable();
        await expect(loginPage.passwordInput).toBeVisible();
    });

    test('Redirects to email page when edit is clicked', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.emailInput.fill(validEmail);
        await loginPage.emailContinueButton.click();
        
        await expect(page).toHaveURL(passwordUrlPattern);
        
        await loginPage.emailEditButton.click();

        await expect(page).toHaveURL(emailUrlPattern);
        await expect(loginPage.emailInput).toBeEditable();
    });

    test('Redirects to account creation page when create account is clicked', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.emailCreateAccountLink.click();
        
        await expect(page).toHaveURL(createAccountUrlPattern);
    });

});
