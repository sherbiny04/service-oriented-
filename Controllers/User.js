const User = require("../Models/User");

const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }

  const createUser = async (req, res) => {
    try {
      const { first_name, last_name, user_name, email, password } = req.body;
      const newUser = new User({
        first_name,
        last_name,
        user_name,
        email,
        password,
      });
      await newUser.save();
      res.status(201).json(newUser);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }

    const updateUser = async (req, res) => {
      try {
        const { userId } = req.params;
        const { first_name, last_name, user_name, email, password } = req.body;
        const updatedUser = await User.findByIdAndUpdate(
          userId,
          { first_name, last_name, user_name, email, password },
          { new: true }
        );
        if (!updatedUser) {
          return res.status(404).json({ error: "User not found" });
        }
        res.json(updatedUser);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }

      const deleteUser = async (req, res) => {
        try {
          const { userId } = req.params;
          const deletedUser = await User.findByIdAndDelete(userId);
          if (!deletedUser) {
            return res.status(404).json({ error: "User not found" });
          }
          res.json({ message: "User deleted successfully" });
        } catch (err) {
          res.status(500).json({ error: err.message });
        }
};

module.exports = {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
};
