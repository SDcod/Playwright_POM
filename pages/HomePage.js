import { expect } from "@playwright/test";

export class HomePage {
  constructor(page) {
    this.page = page;
    this.HomeUrl = "/";
    this.ManageHover = page.locator('//span[text()="Manage"]');
    this.ManageCourses = page.getByRole("link", { name: "Manage Courses" });
  }

  async clickManageCourses() {
    let pageUrl = await this.page.url();
    expect(pageUrl).toBe("https://freelance-learn-automation.vercel.app/");

    await expect(this.ManageHover).toBeVisible();
    await this.ManageHover.hover();

    await this.ManageCourses.click();
  }
}
