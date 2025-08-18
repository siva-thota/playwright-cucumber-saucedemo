

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import testData from '../fixtures/testdata.json';

export class LoginPage extends BasePage {
  readonly usernameInput = '#user-name';
  readonly passwordInput = '#password';
  readonly loginButton = '#login-button';
  readonly errorMessage = '[data-test="error"]';

  constructor(page: Page) {
    super(page);
  }

  async goToSaucedemo() {
    await super.goto((testData as any).url || 'https://www.saucedemo.com/');
  }

  async login(username: string, password: string) {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }

  async getErrorMessage() {
    return this.page.textContent(this.errorMessage);
  }
}
