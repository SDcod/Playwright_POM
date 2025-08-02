export class LoginPage {
  constructor(page) {
    this.page = page;
    this.LoginUrl = "/login";
    this.emailInput = page.getByPlaceholder("Enter Email");
    this.passInput = page.getByPlaceholder("Enter Password");
    this.singInBtn = page.getByRole("button", { name: "Sign in" });
  }

  async gotoLoginPage() {
    await this.page.goto(this.LoginUrl);
  }

  async login() {
    await this.emailInput.fill("admin@email.com");
    await this.passInput.fill("admin@123");
    await this.singInBtn.click();
  }
}
