const express = require('express');
const fs = require('fs');
const path = require('path');
const routerUser = express.Router();

/*
- Return all details from user.json file to client as JSON format
*/
routerUser.get('/profile', (req, res) => {
  try {
    const userData = JSON.parse(fs.readFileSync(path.join(__dirname, '../user.json'), 'utf8'));
    res.json(userData);
  } catch (error) {
    res.status(500).json({ error: 'Unable to read user data' });
  }
});

/*
- Modify /login router to accept username and password as JSON body parameter
- Read data from user.json file
- If username and password is valid then send response as below
    {
        status: true,
        message: "User Is valid"
    }
- If username is invalid then send response as below
    {
        status: false,
        message: "User Name is invalid"
    }
- If password is invalid then send response as below
    {
        status: false,
        message: "Password is invalid"
    }
*/
routerUser.post('/login', (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        status: false,
        message: "Username and password are required"
      });
    }

    const userData = JSON.parse(fs.readFileSync(path.join(__dirname, '../user.json'), 'utf8'));

    if (userData.username !== username) {
      return res.json({
        status: false,
        message: "User Name is invalid"
      });
    }

    if (userData.password !== password) {
      return res.json({
        status: false,
        message: "Password is invalid"
      });
    }

    res.json({
      status: true,
      message: "User Is valid"
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Server error during login"
    });
  }
});

/*
- Modify /logout route to accept username as parameter and display message
    in HTML format like <b>${username} successfully logout.<b>
*/
routerUser.get('/logout/:username', (req, res) => {
  const { username } = req.params;
  res.send(`<b>${username} successfully logged out.</b>`);
});

module.exports = routerUser;