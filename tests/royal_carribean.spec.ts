// tests/mini-project.spec.ts
import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ShipPage } from '../pages/ShipPage';
import { FiltersPage } from '../pages/FiltersPage';
import { ResultsPage } from '../pages/ResultsPage';
 
type TestData = {
  baseUrl: string;
  searchPlaceholder: string;
  shipName: string;
  shipResultText: string;
  resultsHeaderHasText: string;
  sortOptionXPath: string;
};
 
import rawData from '../testdata/testdata.json';
const testData = rawData as TestData;
 
 
test('test', async ({ page }) => {
  const home = new HomePage(page);
  const ship = new ShipPage(page);
  const filters = new FiltersPage(page);
  const results = new ResultsPage(page);
 
  try {
    // Navigate & close notification
    await home.goto(testData.baseUrl);
    await home.closeNotificationBannerIfVisible();
 
    // Global search
    await home.openGlobalSearch();
    await home.searchFor(testData.shipName, testData.searchPlaceholder);
    await home.clickRhapsodySearchResult(testData.shipResultText);
 
    // Go to sailings
    await ship.clickPromoHeroCTAButton();
 
    // 1) Select ANY 4 months
    await filters.selectAny4MonthsAndApply();
 
    // 2) Select FIRST available port
    await filters.selectFirstAvailablePortAndApply();
 
    // 3) Select FIRST destination
    await filters.selectFirstDestinationAndApply();
 
    // 4) Select FIRST enabled nights option
    await filters.selectFirstEnabledNightsAndApply();
 
    // Sort by second option (XPath from test data)
    await filters.sortBySecondOption(testData.sortOptionXPath);
 
    // Read number from "Cruise Search Results" header
    const resultNum = await results.getResultsNumberFromHeader(testData.resultsHeaderHasText);
    console.log(resultNum);
  } catch (e) {
    console.error('❌ Test failed:', e);
    throw e; // ensure Playwright marks as failed
  } finally {
    await page.screenshot({ path: 'output/result.png', fullPage: true });
    await page.close();
  }
});
 
 