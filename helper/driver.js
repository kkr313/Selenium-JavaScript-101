const { Builder } = require('selenium-webdriver');
require('dotenv').config();

async function createDriver(capabilities) {
  try {
    return await new Builder()
      .usingServer('https://hub.lambdatest.com/wd/hub')
      .withCapabilities({
        ...capabilities,
        'LT:Options': {
          username: process.env.LT_USERNAME,
          accessKey: process.env.LT_ACCESS_KEY,
          build: "Selenium JavaScript 101",
          network: true,
          video: true,
          console: true,
        },
      })
      .build();
  } catch (error) {
    console.error("Error creating driver:", error);
    throw error;
  }
}

module.exports = { createDriver };