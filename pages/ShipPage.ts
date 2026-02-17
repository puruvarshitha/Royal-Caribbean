// pages/ShipPage.ts
import { Page } from '@playwright/test';
 
export class ShipPage {
  constructor(private page: Page) {}
 
  async clickPromoHeroCTAButton() {
    try {
      await this.page.locator('#promoHeroCTAButton').click();
    } catch (e: any) {
      throw new Error(`Clicking promo hero CTA button failed: ${e.message}`);
    }
  }
}
 