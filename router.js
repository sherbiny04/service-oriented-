const router = require("express").Router();
const { getUsers } = require("./Controllers/User");

router.get("/", (req, res) => {
  res.send("Hello World!");
});

router.get("/users/addUser", createUser);
router.get("/users/updateUser/:userId", updateUser);
router.get("/users/deleteUser/:userId", deleteUser);
router.get("/users", getUsers);

module.exports = router;