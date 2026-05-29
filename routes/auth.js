const router = require("express").Router();
const controller = require("../controllers/authController");

router.get("/login", controller.loginPage);
router.get("/register", controller.registerPage);

router.post("/register", controller.register);
router.post("/login", controller.login);
router.get("/logout", controller.logout);

module.exports = router;