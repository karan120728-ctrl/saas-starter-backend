const User = require("../models/user.model");
const bcrypt = require("bcryptjs");

const seedAdmin = async () => {
  const exists = await User.findOne({ email: "admin@test.com" });
  if (exists) return;
  const hashedPassword = await bcrypt.hash("admin123", 10);
  await User.create({
    name: "Admin",
    email: "admin@test.com",
    password: hashedPassword,
    role: "admin",
  });
  console.log("Admin seeded: admin@test.com / admin123");
};

module.exports = seedAdmin;
