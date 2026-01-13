import { expect } from '@playwright/test';

export class LandingPage {  
  /**@param {import('@playwright/test').Page} page */ 
  constructor(page) {
    this.page = page;
    
    // Define Locators (elements we will interact with)
    this.heroHeading = page.getByRole('heading', { name: /manage your finances seamlessly/i });
    this.navBar = page.getByRole('navigation');
    this.loginButton = page.getByRole('button', { name: /login/i }); 
    this.heroGetStartedButton = page.getByRole('button', { name: /get started/i }).first(); // First 'Get Started' button
    this.lowerGetStartedButton = page.locator("//button[contains(text(), 'Get started')]").last(); // Second 'Get Started' button
  }
  
  // Page Actions
  async goto(url) {
    await this.page.goto(url);
  }
  
  // Assertions
  // Check that the main heading, navigation bar and login button are visible
  async assertLoaded() {  // ← RENAMED to match test file
    await expect(this.heroHeading).toBeVisible();
    await expect(this.navBar).toBeVisible();
    await expect(this.loginButton).toBeVisible();
    await expect(this.heroGetStartedButton).toBeVisible();
    await expect(this.lowerGetStartedButton).toBeVisible();
  }
  
  // Click Actions
  async clickLogin() {  // ← RENAMED to match test file
    await this.loginButton.click();
  }
  
  async clickHeroGetStartedAndBack() {  // ← RENAMED to match test file
    await this.heroGetStartedButton.click();
    await this.page.goBack();  // ← FIXED typo (capital B)
  }
  
  async clickLowerGetStartedAndBack() {  // ← RENAMED to match test file
    await this.lowerGetStartedButton.click();
    await this.page.goBack();  // ← FIXED typo and removed space
    await this.page.screenshot({ path: 'screenshots/landing.png' });
  }
};