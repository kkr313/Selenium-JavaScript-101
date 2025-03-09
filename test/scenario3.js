const { By } = require('selenium-webdriver');
const browsers = require('../config/browsers');
const { createDriver } = require('../helper/driver');
const { assert } = require('chai');

// Iterate through each browser configuration
browsers.forEach((browser) => {
    describe(`Scenario 3: Input Validation on ${browser.browserName}`, function () {
        this.timeout(20000);  // Set timeout for each test
        let driver;

        // Before hook to initialize the driver before each test
        before(async () => {
            driver = await createDriver(browser);
        });

        // After hook to close the driver after each test
        after(async () => {
            try {
                if (driver) {
                    await driver.quit();  // Ensure we only quit the driver once after the tests
                }
            } catch (err) {
                console.error("Error during driver.quit():", err);
            }
        });

        it("should submit the form and validate the success message", async () => {
            await driver.get('https://www.lambdatest.com/selenium-playground');
            await driver.findElement(By.linkText('Input Form Submit')).click();

            // Submit without filling the form
            await driver.findElement(By.xpath('//div//button[@type="submit" and text()="Submit"]')).click();  // Using id locator

            // Validate the error message
            const errorMessage = await driver.findElement(By.css('input:required')).getAttribute('validationMessage');
            assert.include(errorMessage, 'This is a required field', 'Error message should appear for empty fields');  // Adjusted for IE

            // Fill the form
            await driver.findElement(By.id('name')).sendKeys('John Doe');
            await driver.findElement(By.id('inputEmail4')).sendKeys('johndoe@example.com');
            await driver.findElement(By.id('inputPassword4')).sendKeys('Password@123');
            await driver.findElement(By.id('company')).sendKeys('Persistent System');
            await driver.findElement(By.id('websitename')).sendKeys('https://www.persistent.com/company-overview/');
            const countryDropdown = await driver.findElement(By.name('country')); 
            await countryDropdown.sendKeys('United States');
            await driver.findElement(By.id('inputCity')).sendKeys('New York');
            await driver.findElement(By.id('inputAddress1')).sendKeys('601 West 26th St');
            await driver.findElement(By.id('inputAddress2')).sendKeys('Suite 905');
            await driver.findElement(By.id('inputState')).sendKeys('New York');
            await driver.findElement(By.id('inputZip')).sendKeys('10001');

            // Submit the form
            await driver.findElement(By.xpath('//div//button[@type="submit" and text()="Submit"]')).click(); 

            // Validate success message
            const successMessage = await driver.findElement(By.className('success-msg hidden')).getText(); 
            assert.include(successMessage, 'Thanks for contacting us, we will get back to you shortly.', 'Success message should be displayed');
        });
    });
});
