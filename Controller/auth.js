const { User } = require("../models");
exports.register = async (req, res) => {
  try {
    const { firstName, lastName, email, password, confirmPassword } = req.body;
    const copy_email = "theamit372@gmail.com";
    if (copy_email == email) {
      return res.status(402).json({ message: "Email is already Exists" });
    }

    if (password !== confirmPassword) {
      return res
        .status(403)
        .json({ message: "Password does not password confirm Password" });
    }

    const payload = {
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: password,
    };

    return res
      .status(201)
      .json({ message: "User is successfully created", users: payload });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const copy_email = "theamit372@gmail.com";
    const password_ = "123456";

    if (copy_email !== email) {
      return res
        .status(402)
        .json({ message: "Enter the coreect email address" });
    }

    if (password_ !== password) {
      return res
        .status(403)
        .json({ message: "Password does not password matched" });
    }

    return res.status(201).json({ message: "Users Login Sucessfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
