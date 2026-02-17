// pages/ResultsPage.ts
import { Page } from '@playwright/test';
import { getNumber } from '../utils/getNumber';
 
export class ResultsPage {
  constructor(private page: Page) {}
 
  async getResultsNumberFromHeader(resultsHeaderHasText: string): Promise<number> {
    try {

      await this.page.waitForTimeout(8000);
      const raw = await this.page.locator('span', { hasText: resultsHeaderHasText }).textContent();
      const text = raw ?? ''; // preserves your original behavior
      return getNumber(text);
    } catch (e: any) {
      throw new Error(`Reading "${resultsHeaderHasText}" text failed: ${e.message}`);
    }
  }
}
 