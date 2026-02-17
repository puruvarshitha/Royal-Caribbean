// pages/HomePage.ts
import { Page } from '@playwright/test';
 
export class HomePage {
  constructor(private page: Page) {}
 
  async goto(baseUrl: string) {
    try {
      await this.page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
      await this.page.waitForTimeout(20000);
    } catch (e: any) {
      throw new Error(`Navigate to ${baseUrl} failed: ${e.message}`);
    }
  }
 
  async closeNotificationBannerIfVisible() {
    try {
      const closeBanner = this.page.locator('.notification-banner__section-close');
      if (await closeBanner.isVisible().catch(() => false)) {
        await closeBanner.click();
      }
    } catch (e: any) {
      throw new Error(`Closing notification bannwer failed: ${e.message}`);
    }
  }
 
  async openGlobalSearch() {
    try {
      //await this.page.locator('//*[@id="global-nav-search-button"]/a').click();
      await this.page.getByRole('link',{name:'Site Search Magnifying Glass'}).click();
      await this.page.waitForLoadState('domcontentloaded');
    } catch (e: any) {
      throw new Error(`Opening global search failed: ${e.message}`);
    }
  }
 
  async searchFor(query: string, searchPlaceholder: string) {
    try {
      await this.page.getByPlaceholder(searchPlaceholder).fill(query);
      const link = this.page.getByPlaceholder(searchPlaceholder);
      await this.page.waitForTimeout(2000);
      await link.press('Enter');
    } catch (e: any) {
      throw new Error(`Searching for "${query}" failed: ${e.message}`);
    }
  }
 
  async clickRhapsodySearchResult(shipResultText: string) {
    try {
      await this.page.getByText(shipResultText).click();
    } catch (e: any) {
      throw new Error(`Clicking search result "${shipResultText}" failed: ${e.message}`);
    }
  }
}
 