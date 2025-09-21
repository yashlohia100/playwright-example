import { chromium } from 'playwright';

async function main() {
  // Launch Chromium in headed mode so you can see the actions
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  // Navigate to naukri.com
  await page.goto('https://www.naukri.com');

  // Click the Login link in navbar
  await page.click('#login_Layer');

  // Fill in email
  await page.fill(
    'input[placeholder="Enter your active Email ID / Username"]',
    'example@gmail.com'
  );

  // Fill in password
  await page.fill('input[placeholder="Enter your password"]', 'password');

  // Click the login button
  await page.click('button.loginButton');

  // Wait for navigation after login
  await page.waitForURL('https://www.naukri.com/mnjuser/homepage');

  // Go to jobs page after login
  await page.goto(
    'https://www.naukri.com/devops-engineer-aws-devops-jobs?k=devops%2C%20devops%20engineer%2C%20aws%20devops&nignbevent_src=jobsearchDeskGNB&experience=1&cityTypeGid=6&cityTypeGid=73&cityTypeGid=213&cityTypeGid=220&cityTypeGid=9508'
  );

  // Scroll down and pause repeatedly
  const scrollCount = 20;
  const scrollPauseMs = 1000; // Pause between scrolls

  for (let i = 0; i < scrollCount; i++) {
    await page.mouse.wheel(0, 250); // Scroll down X pixels
    await page.waitForTimeout(scrollPauseMs); // Pause for X seconds
  }

  await browser.close();
}

main();
