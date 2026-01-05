const User = require("../models/userModel");

const userController = {
  getAllUsers: (req, res) => {
    User.getAll((err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    });
  },

  getUserById: (req, res) => {
    User.getById(req.params.id, (err, results) => {
      if (err) return res.status(500).json({ error: err });
      if (results.length === 0) return res.status(404).json({ error: "User not found" });
      res.json(results[0]);
    });
  },

  createUser: (req, res) => {
    const { name, email } = req.body;
    User.create({ name, email }, (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ id: result.insertId, name, email });
    });
  },

  updateUser: (req, res) => {
    const { name, email } = req.body;
    User.update(req.params.id, { name, email }, (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "User updated successfully" });
    });
  },

  deleteUser: (req, res) => {
    User.delete(req.params.id, (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "User deleted successfully" });
    });
  },
};

module.exports = userController;
