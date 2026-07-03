const User = require("../models/User");

const bcrypt = require("bcryptjs");

const registerUser = async (req, res) => {

  try {

    const { name, email, password }
    = req.body;

    const hashedPassword =
    await bcrypt.hash(password, 10);

    const newUser = new User({

      name,
      email,
      password: hashedPassword

    });

    await newUser.save();

    res.status(201).json({

      message: "User Registered"

    });

  }

  catch(error){

    res.status(500).json(error);

  }

};

const loginUser = async (req, res) => {

  try {

    const { email, password }
    = req.body;

    const user =
    await User.findOne({ email });

    if(!user){

      return res.status(404).json({
        message: "User Not Found"
      });

    }

    const isMatch =
    await bcrypt.compare(
      password,
      user.password
    );

    if(!isMatch){

      return res.status(400).json({
        message: "Invalid Password"
      });

    }

    res.status(200).json({

      message: "Login Success"

    });

  }

  catch(error){

    res.status(500).json(error);

  }

};

module.exports = {

  registerUser,
  loginUser

};