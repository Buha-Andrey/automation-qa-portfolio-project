import { expect } from "@playwright/test";
import { test } from "../fixtures/fixturePages";

test.beforeEach(async ({ cookiesPage }) => {
  await cookiesPage.open();
});

test(
  `should get zero cookies on the page`,
  { tag: ["@cookie"] },
  async ({ cookiesPage }) => {
    expect(await cookiesPage.cookies.getCookies()).toHaveLength(0);
  },
);

test(
  "shoukd create cookies after clicking create button",
  { tag: ["@cookie"] },
  async ({ cookiesPage }) => {
    await cookiesPage.cookies.clickCreateCookieButton();
    const cookie_2Value = (
      await cookiesPage.cookies.getCookieValue().innerText()
    ).trim();

    const cookie_1 =
      await cookiesPage.cookies.getCookieByName("cookie-page-val");
    expect(cookie_1).toBeDefined();
    expect(cookie_1?.value).toBe("user defined value");

    const cookie_2 = await cookiesPage.cookies.getCookieByName(
      "cookie-page-sessionId",
    );
    expect(cookie_2).toBeDefined();
    expect(cookie_2?.value).toBe(cookie_2Value);
  },
);

test(
  "should delete all cookies after clicking delete button",
  { tag: ["@cookie"] },
  async ({ cookiesPage }) => {
    await cookiesPage.cookies.clickCreateCookieButton();
    await expect
      .poll(async () => (await cookiesPage.cookies.getCookies()).length)
      .toBe(2);

    await cookiesPage.cookies.clickDeleteCookiesButton();

    await expect
      .poll(async () => (await cookiesPage.cookies.getCookies()).length)
      .toBe(0);
  },
);
