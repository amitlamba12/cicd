const router = require("express").Router();
const auth = require("../Controller/auth");

router.post("/users/register", auth.register);
router.post("/users/login", auth.login);

module.exports = router;
