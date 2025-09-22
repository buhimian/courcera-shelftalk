const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const usersFile = path.join(__dirname, '../db/users.json');

function registerUser(req, res) {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' });
  }
  
  let users = [];
  try {
    users = JSON.parse(fs.readFileSync(usersFile, 'utf8'));
  } catch (err) {
    users = [];
  }

  const exists = users.find(u => u.username === username);
  if (exists) {
    return res.status(409).json({ message: 'Username already exists.' });
  }
  
  const encodedPassword = Buffer.from(password).toString('base64');
  users.push({ username, password: encodedPassword });
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
  res.status(201).json({ message: 'User registered successfully.' });
}

const SECRET_KEY = 'supersecretkey'; // Use env variable in production

function loginUser(req, res) {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' });
  }
  let users = [];
  try {
    users = JSON.parse(fs.readFileSync(usersFile, 'utf8'));
  } catch (err) {
    users = [];
  }
  const user = users.find(u => u.username === username);
  if (!user) {
    return res.status(401).json({ message: 'Invalid username or password.' });
  }
  
  const decodedPassword = Buffer.from(user.password, 'base64').toString('utf8');
  if (decodedPassword !== password) {
    return res.status(401).json({ message: 'Invalid username or password.' });
  }
  
  const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });
  res.json({ message: 'Login successful.', token });
}

module.exports = { registerUser, loginUser };
