
Feature: Login to Saucedemo

    Scenario Outline: Login attempts
        Given I open the login page
        When I login with username "<username>" and password "<password>"
        Then <result>

    Examples:
        | username                | password       | result                         |
        | standard_user           | secret_sauce   | I should see the products page |
        | problem_user            | secret_sauce   | I should see the products page |
        | performance_glitch_user | secret_sauce   | I should see the products page |
        | invalid_user            | wrong_password | I should see an error message  |
        | locked_out_user         | secret_sauce   | I should see an error message  |
