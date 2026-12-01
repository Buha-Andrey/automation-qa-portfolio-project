import { Page } from "@playwright/test";

export class CookiesComponent {
  constructor(private page: Page) {
    this.page = page;
  }

  getCreateCookieButton() {
    return this.page.locator(".create-button");
  }
  getDeleteCookiesButton() {
    return this.page.locator(".delete-btn");
  }

  getCookieValue() {
    return this.page.locator("#cookieList li:nth-child(2) span:nth-child(2)");
  }
  async clickCreateCookieButton() {
    await this.getCreateCookieButton().click();
  }
  async clickDeleteCookiesButton() {
    await this.getDeleteCookiesButton().click();
  }

  async getCookies() {
    return this.page.context().cookies(this.page.url());
  }

  async getCookieByName(name: string) {
    const cookies = await this.getCookies();
    return cookies.find((c) => c.name === name);
  }
}
