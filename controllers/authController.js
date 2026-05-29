const authService = require("../services/AuthService");

class AuthController {
  loginPage(req, res) {
    res.render("login");
  }

  registerPage(req, res) {
    res.render("register");
  }

  async register(req, res) {
    await authService.register(
      req.body.name,
      req.body.email,
      req.body.password
    );

    res.redirect("/auth/login");
  }

  async login(req, res) {
    const user = await authService.login(
      req.body.email,
      req.body.password
    );

    req.session.user = user;
    res.redirect("/todos");
  }

  logout(req, res) {
    req.session.destroy(() => {
      res.redirect("/auth/login");
    });
  }
}

module.exports = new AuthController();