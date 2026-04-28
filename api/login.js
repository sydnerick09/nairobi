const crypto = require('crypto');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const expectedEmail = process.env.AUTH_EMAIL;
  const expectedPassword = process.env.AUTH_PASSWORD;

  if (!expectedEmail || !expectedPassword) {
    return res.status(500).json({
      error: 'Server not configured. Set AUTH_EMAIL and AUTH_PASSWORD env vars.'
    });
  }

  const isValid =
    email.toLowerCase() === expectedEmail.toLowerCase() &&
    password === expectedPassword;

  if (!isValid) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = crypto.randomBytes(24).toString('hex');

  return res.status(200).json({
    message: 'Authenticated successfully',
    token,
    expiresIn: '1h'
  });
};
