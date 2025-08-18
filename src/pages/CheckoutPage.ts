import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  readonly checkoutButton = "[data-test='checkout']";
  readonly firstNameInput = "[data-test='firstName']";
  readonly lastNameInput = "[data-test='lastName']";
  readonly postalCodeInput = "[data-test='postalCode']";
  readonly continueButton = "[data-test='continue']";
  readonly finishButton = "[data-test='finish']";
  readonly completeHeader = ".complete-header";

  constructor(page: Page) {
    super(page);
  }

  async enterShippingInfo(firstname: string, secondname: string, postalcode: string) {
    await this.click(this.checkoutButton);
    await this.fill(this.firstNameInput, firstname);
    await this.fill(this.lastNameInput, secondname);
    await this.fill(this.postalCodeInput, postalcode);
    await this.click(this.continueButton);
    await this.click(this.finishButton);
  }

  async getCompleteHeader() {
    return this.locator(this.completeHeader);
  }
}