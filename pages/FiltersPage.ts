// pages/FiltersPage.ts
import { Page } from '@playwright/test';
 
export class FiltersPage {
  constructor(private page: Page) {}
 
  // =====================
  // 1) Select ANY 4 months
  // =====================
  async selectAny4MonthsAndApply() {
    try {
      await this.page.waitForLoadState('domcontentloaded');
      await this.page.getByTestId('date-filter-button').click();
      await this.page.getByTestId('search-by-months-toggle-button').click();
 
      const monthBtns = this.page.getByTestId('month-pill-button');
      const monthCount = await monthBtns.count();
      let clickedMonths = 0;
 
      for (let i = 0; i < monthCount && clickedMonths < 4; i++) {
        const btn = monthBtns.nth(i);
        if (await btn.isVisible() && await btn.isEnabled()) {
          await btn.click();
          clickedMonths++;
        }
      }
 
      await this.page.getByTestId('search-all-selected-filters-button').click();
    } catch (e: any) {
      throw new Error(`Selecting 4 months and applying failed: ${e.message}`);
    }
  }
 
  // ===============================
  // 2) Select FIRST available port
  // ===============================
  async selectFirstAvailablePortAndApply() {
    try {
      await this.page.getByTestId('departure-port-filter-button').click();
 
      const portOptions = this.page.locator("[data-testid*='departurePort-pill-button']");
      const portCount = await portOptions.count();
 
      for (let i = 0; i < portCount; i++) {
        const opt = portOptions.nth(i);
        if (await opt.isVisible() && await opt.isEnabled()) {
          await opt.click();
          break;
        }
      }
 
      await this.page.getByTestId('search-all-selected-filters-button').click();
    } catch (e: any) {
      throw new Error(`Selecting first available port failed: ${e.message}`);
    }
  }
 
  // ===============================
  // 3) Select FIRST destination
  // ===============================
  async selectFirstDestinationAndApply() {
    try {
      await this.page.getByTestId('destination-filter-button').click();
 
      const destOptions = this.page.locator('//*[@id="filters_modal"]/div[1]/div/div[3]/div/button');
      const destCount = await destOptions.count();
 
      for (let i = 0; i < destCount; i++) {
        const opt = destOptions.nth(i);
        if (await opt.isVisible() && await opt.isEnabled()) {
          await opt.click();
          break;
        }
      }
 
      await this.page.getByTestId('search-all-selected-filters-button').click();
    } catch (e: any) {
      throw new Error(`Selecting first destination failed: ${e.message}`);
    }
  }
 
  // ========================================
  // 4) Select FIRST enabled nights option
  // ========================================
  async selectFirstEnabledNightsAndApply() {
    try {
      await this.page.getByTestId('number-of-nights-filter-button').click();
 
      const nightOptions = this.page.locator("[data-testid*='nights-pill-button']");
      const nightCount = await nightOptions.count();
 
      for (let i = 0; i < nightCount; i++) {
        const opt = nightOptions.nth(i);
        if (await opt.isVisible() && await opt.isEnabled()) {
          await opt.click();
          break;
        }
      }
 
      await this.page.getByTestId('search-all-selected-filters-button').click();
    } catch (e: any) {
      throw new Error(`Selecting first enabled nights option failed: ${e.message}`);
    }
  }
 
  async sortBySecondOption(sortOptionXPath: string) {
    try {
      await this.page.getByTestId('sort-by-results-dropdown').click();
      await this.page.locator(sortOptionXPath).click();
      await this.page.waitForLoadState('domcontentloaded');
    } catch (e: any) {
      throw new Error(`Sorting by the second option failed: ${e.message}`);
    }
  }
}
 
 