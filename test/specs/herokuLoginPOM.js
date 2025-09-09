import loginPage from "../pageObjects/loginPage";

describe("Login en HerokuApp mediante POM", () => {
  beforeEach(async () => {
    await loginPage.open();
  });

  it("Debe iniciar sesión exitosamente con credenciales válidas", async () => {
    await loginPage.open();

    await loginPage.login("tomsmith", "SuperSecretPassword!");

    const successMessage = await $("#flash");
    const message = await successMessage.getText();
    await expect(successMessage).toBeDisplayed();
    await expect(message).toContain("You logged into a secure area!");
  });

  it("Debe fallar el login con credenciales inválidas", async () => {
    await loginPage.open();

    await loginPage.login("usuario_invalido", "clave_invalida");

    const errorMessage = await $("#flash");
    const message = await errorMessage.getText();
    await expect(errorMessage).toBeDisplayed();
    await expect(message).toContain("Your username is invalid!");
  });
});
