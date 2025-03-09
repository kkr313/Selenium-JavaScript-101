const { By, until } = require('selenium-webdriver');
const browsers = require('../config/browsers');
const { createDriver } = require('../helper/driver');

// Iterate through each browser configuration
browsers.forEach((browser) => {
  describe(`Scenario 1: Input Validation on ${browser.browserName}`, function () {
    this.timeout(20000);  // Set timeout for each test
    let driver;

    // Before hook to initialize the driver before each test
    before(async () => {
      driver = await createDriver(browser);
    });

    // After hook to close the driver after each test
    after(async () => {
      if (driver) {
        await driver.quit();
      }
    });

    it("Should enter message in Simple Form Demo and verify the message", async () => {
      // Navigate to the web page
      await driver.get("https://www.lambdatest.com/selenium-playground");

      // Click on 'Simple Form Demo' link
      await driver.findElement(By.linkText("Simple Form Demo")).click();

      // Wait for the URL to change to include 'simple-form-demo'
      await driver.wait(until.urlContains("simple-form-demo"), 10000);

      // Input text and verify the output
      const inputText = "Welcome to LambdaTest";
      const messageBox = await driver.findElement(By.id("user-message"));

      // Send the input text to the message box
      await messageBox.sendKeys(inputText);

      // Click the button to show the input
      await driver.findElement(By.id("showInput")).click();

      // Get the displayed message and validate it
      const displayedMessage = await driver
        .findElement(By.id("message"))
        .getText();

      console.log("Displayed Message:", displayedMessage);

      // Compare the displayed message with the input text
      if (displayedMessage !== inputText) {
        throw new Error("Text does not match");
      }

    });
  });
});
