import { expect } from "@playwright/test";

export class ManageCourses {
  constructor(page) {
    this.page = page;
    this.CourseTable = page.locator(".courses-table");
  }

  async validateManageCourses() {
    let pageUrl = await this.page.url();
    expect(pageUrl).toBe(
      "https://freelance-learn-automation.vercel.app/course/manage"
    );
    await expect(this.CourseTable).toBeVisible();
  }
}
