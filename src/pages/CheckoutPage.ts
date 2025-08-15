import { Page } from '@playwright/test';

export class CheckoutPage {

  readonly page: Page;
  readonly checkoutButton = "[data-test='checkout']";
  readonly firstNameInput = "[data-test='firstName']";
  readonly lastNameInput = "[data-test='lastName']";
  readonly postalCodeInput = "[data-test='postalCode']";
  readonly continueButton = "[data-test='continue']";
  readonly finishButton = "[data-test='finish']";
  readonly completeHeader = ".complete-header";

  constructor(page: Page) {
    this.page = page;
  }

  async enterShippingInfo(firstname: any, secondname: any, postalcode: any) {
    await this.page.click(this.checkoutButton);
    await this.page.fill(this.firstNameInput, firstname);
    await this.page.fill(this.lastNameInput, secondname);
    await this.page.fill(this.postalCodeInput, postalcode);
    await this.page.click(this.continueButton);
    await this.page.click(this.finishButton);
  }

  async getCompleteHeader() {
    return this.page.locator(this.completeHeader);
  }
}