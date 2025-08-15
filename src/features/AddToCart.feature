Feature: Manage cart items and complete checkout process
    Scenario: Add a product to cart and verify cart badge
        Given I am logged in as "standard_user" with password "secret_sauce"
        When I add "Sauce Labs Backpack" to the cart
        Then the cart badge should show "1"
        When I add "Sauce Labs Bike Light" to the cart
        Then the cart badge should show "2"
        When I remove "Sauce Labs Backpack" from the cart
        Then the cart badge should show "1"
        When I remove "Sauce Labs Bike Light" from the cart
        Then the cart badge should not be visible

    Scenario: Remove an item from cart
        Given I am logged in as "standard_user" with password "secret_sauce"
            And I have "Sauce Labs Backpack" in the cart
        When I remove "Sauce Labs Backpack" from the cart
        Then the cart badge should not be visible

    Scenario: Complete checkout
        Given I am logged in as "standard_user" with password "secret_sauce"
            And I have "Sauce Labs Bike Light" in the cart
        When I go to the cart
            And I enter the shipping information
        Then I should see the checkout complete message