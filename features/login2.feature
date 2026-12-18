Feature: Login Functionality
  Background:
    Given the credentails should be loaded successfully

  @C46
  Scenario Outline: Successful login with valid credentials
    Given the user is on the login page "<url>" for testcase C46
    When the user enters a valid username "<username>" for testcase C46
    And the user enters a valid password "<password>" for testcase C46
    And the user clicks on the Login button for testcase C46
    Then the user should be successfully logged into the application for testcase C46
    And the application should navigate to the home page "<homepage>" for testcase C46

    Examples:
    |url                                |username           |password               |homepage                               |
    |https://automationpracticehub.com/ |sagesyntaxacademy  |BuildingExcellence@111 |https://automationpracticehub.com/home |
    |https://automationpracticehub.com/ |sagesyntaxacademy  |BuildingExcellence@111 |https://automationpracticehub.com/home |




@C47
Scenario Outline: Login with invalid credentials
    Given the user is on the login page "<url>" for testcase C47
    When the user enters an invalid username "<username>" for testcase C47
    And the user enters an invalid password "<password>" for testcase C47
    And the user clicks on the Login button for testcase C47
    Then the user should not be logged into the application for testcase C47
    And an appropriate error message should be displayed for testcase C47
    And the user should remain on the login page "<url>" for testcase C47

    Examples:
    |url                                |username           |password               |
    |https://automationpracticehub.com/ |sagesyntaxacademy1  |BuildingExcellence@1111 |
   