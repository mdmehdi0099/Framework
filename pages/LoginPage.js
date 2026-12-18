const BasePage = require("./BasePage");
const config = require("../config/configManager");
const LoginLocator = require("../locators/LoginLocator");


class LoginPage extends BasePage {

    constructor(page) {
        super(page);
    }

    async navigateToLoginPage1() {
    const url = config.getBaseUrl();
    console.log("Base URL:", url);
    await this.page.goto(url, {
        waitUntil: "networkidle"
    });
    }

     async navigateToLoginPage(url) {
    //const url = config.getBaseUrl();
    console.log("Base URL:", url);
    await this.page.goto(url, {
        waitUntil: "networkidle"
    });
    }

    async login(username, password) {
        await this.fill(LoginLocator.username, username);
        await this.fill(LoginLocator.password, password);
    }

    async clickOnLogin() {
        await this.click(LoginLocator.loginButton);
    }


    async enterUsername(username) {
        await this.fill(LoginLocator.username, username);
    }
    async enterPassword(password) {
        await this.fill(LoginLocator.password, password);
    }
}
module.exports = LoginPage;