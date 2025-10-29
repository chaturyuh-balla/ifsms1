const User = require('../models/userModel');

// Save new sign-in
exports.saveUser = async (req, res) => {
  try {
    const { role, name, phone, email, address } = req.body;
    await User.create({ role, name, phone, email, address });
    res.redirect(`/dashboard/${role.toLowerCase()}`);
  } catch (err) {
    console.error(' Error saving user:', err);
    res.status(500).send('Error saving user data');
  }
};

// (Future) View all registered users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.render('users', { title: 'Registered Users', users });
  } catch (err) {
    console.error(' Error fetching users:', err);
    res.status(500).send('Error loading users');
  }
};
