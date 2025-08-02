import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { ManageCourses } from "../pages/ManageCourses";

test("login - validate - logout", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);
  const manageCourses = new ManageCourses(page);

  await loginPage.gotoLoginPage();
  await loginPage.login();

  await page.waitForLoadState("networkidle");

  await homePage.clickManageCourses();

  await manageCourses.validateManageCourses();
});
