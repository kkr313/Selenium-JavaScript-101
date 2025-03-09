const { By } = require('selenium-webdriver');
const browsers = require('../config/browsers');
const { createDriver } = require('../helper/driver');
const { assert } = require('chai');

// Iterate through each browser configuration
browsers.forEach((browser) => {
  describe(`Scenario 2: Input Validation on ${browser.browserName}`, function () {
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

    it("should drag the slider to 95 and validate the range value", async () => {
        await driver.get('https://www.lambdatest.com/selenium-playground');
        await driver.findElement(By.linkText('Drag & Drop Sliders')).click();
      
        // Locate the slider and move it
        const slider = await driver.findElement(By.id('slider3'));
        
        // Move the slider to the required position (e.g., to 95)
        const actions = driver.actions({ async: true });
        await actions.dragAndDrop(slider, { x: 93, y: 0 }).perform();  // Adjust to fit slider position properly
      
        // Validate the slider value
        const sliderValue = await driver.findElement(By.id('range')).getText();  // Using id locator
        assert.equal(sliderValue, '95', 'Slider value should be 95');
    });
  });
});
