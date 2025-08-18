
import { Given, When, Then } from "@cucumber/cucumber";
import { page } from "../hooks/hooks";
import { expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { ProductsPage } from "../pages/ProductsPage";
import { CheckoutPage } from "../pages/CheckoutPage";
const data = require('../fixtures/testdata.json');

let loginPage: LoginPage;
let productsPage: ProductsPage;
let checkoutPage: CheckoutPage;

Given(
    "I am logged in as {string} with password {string}",
    async (username: string, password: string) => {
        loginPage = new LoginPage(page);
        await loginPage.goToSaucedemo();
        await loginPage.login(username, password);
    }
);

When("I add {string} to the cart", async (product: string) => {
    productsPage = new ProductsPage(page);
    await productsPage.addProductToCart(product);
});

Then("the cart badge should show {string}", async (count: string) => {
    await expect(await productsPage.getCartBadgeCount()).toHaveText(count);
});

Given("I have {string} in the cart", async (product: string) => {
    await productsPage.addProductToCart(product);
});

When("I remove {string} from the cart", async (product: string) => {
    await productsPage.removeProductFromCart(product);
});

Then("the cart badge should not be visible", async () => {
    await expect(await productsPage.getCartBadgeCount()).toHaveCount(0);
});

When("I go to the cart", async () => {
    await productsPage.gotoCart();
});

Then("I should see the checkout complete message", async () => {
    await expect(await checkoutPage.getCompleteHeader()).toHaveText("Thank you for your order!");
});


Then('I enter the shipping information', () => {
    checkoutPage = new CheckoutPage(page);
    checkoutPage.enterShippingInfo(data.shippinInfo.firstname, data.shippinInfo.secondname, data.shippinInfo.postalcode);
})


