
import { Given, When, Then } from "@cucumber/cucumber";
import { page } from "../hooks/hooks";
import { expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

let loginPage: LoginPage;

Given("I open the login page", async () => {
  loginPage = new LoginPage(page);
  await loginPage.goToSaucedemo();
});

When(
  "I login with username {string} and password {string}",
  async (username: string, password: string) => {
    await loginPage.login(username, password);
  }
);

Then("I should see the products page", async () => {
  await expect(page.locator(".title")).toHaveText("Products");
});

Then("I should see an error message", async () => {
  await expect(page.locator("[data-test='error']")).toBeVisible();
});
