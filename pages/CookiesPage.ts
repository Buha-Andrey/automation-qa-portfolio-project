import { Page } from "@playwright/test";
import { CookiesComponent } from "../components/CookiesComponent";

export class CookiesPage {
  cookies: CookiesComponent;

  constructor(private page: Page) {
    this.page = page;
    this.cookies = new CookiesComponent(this.page);
  }

  async open() {
    await this.page.goto(
      "https://testpages.eviltester.com/pages/storage/cookies/",
    );
  }
}
