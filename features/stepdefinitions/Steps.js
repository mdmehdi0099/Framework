const { Given, When, Then } = require("@cucumber/cucumber");
const { expect } = require("@playwright/test");
const { password } = require("../../locators/LoginLocator");
const logger = require("../../utils/Logger");

/**
 * ============================================================
 *                 LOGIN FEATURE
 * ============================================================
 */

Given("the user launches the application", async function () {

    await this.testContext.pageManager
    .getLoginPage()
    .navigateToLoginPage();

});

When('the user logs in with valid username {string} and password {string} credentials', async function (username, password) {
  // Write code here that turns the phrase above into concrete actions
  
    await this.testContext.pageManager
        .getLoginPage()
        .login(username, password);

    this.testContext.sharedContext.set(
        "LoggedInUser",
        username
    );
});

//Starts here
Given('the user launches the application {string}', async function (URL) {
  // Write code here that turns the phrase above into concrete actions
  await this.testContext.pageManager.getLoginPage().navigateToLoginPage(URL);
});

Given('the user enters the valid username {string} and password {string}', async function (username, password) {
  // Write code here that turns the phrase above into concrete actions
  await this.testContext.pageManager.getLoginPage().login(username,password);
});

When('the user clicks on login button', async function () {
  // Write code here that turns the phrase above into concrete actions
  await this.testContext.pageManager.getLoginPage().clickOnLogin();
});

Then('the user should be redirected to the HomePage {string}', async function (dashboardPage) {
  // Write code here that turns the phrase above into concrete actions
  await this.testContext.pageManager.getDashboardPage().capturePopupMessage();
  console.log(await this.testContext.pageManager.getDashboardPage().capturePageTitle());
});


// rajeev start here 
Given('the credentails should be loaded successfully', async function () {
  console.log("background steps executed.");
});


Given('the user is on the login page {string} for testcase C46', async function (url) {
  this.testContext.sharedContext.set("url",url);
  const fetchedURL=this.testContext.sharedContext.get("url");
  console.log("fetchedURL:"+fetchedURL);
  logger.info("******************************************************************");
  logger.info("fetchedURL:"+fetchedURL);
 await this.testContext.pageManager.getLoginPage().navigateToLoginPage(url);
});

When('the user enters a valid username {string} for testcase C46', async function (username) {
  await this.testContext.pageManager.getLoginPage().enterUsername(username);
});

When('the user enters a valid password {string} for testcase C46', async function (password) {
  await this.testContext.pageManager.getLoginPage().enterPassword(password);
});

When('the user clicks on the Login button for testcase C46', async function () {
  await this.testContext.pageManager.getLoginPage().clickOnLogin();
});

Then('the user should be successfully logged into the application for testcase C46', async function () {
  
});

Then('the application should navigate to the home page {string} for testcase C46', async function (string) {
  
});


