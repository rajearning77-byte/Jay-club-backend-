const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'users_data.json');

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'JAI CLUB backend running' });
});

app.post('/api/login', (req, res) => {
  const { userId, password } = req.body || {};

  if (!userId || !password) {
    return res.status(400).json({ ok: false, message: 'User ID and password required' });
  }

  let list = [];
  if (fs.existsSync(DATA_FILE)) {
    try {
      const existing = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
      list = Array.isArray(existing) ? existing : [existing];
    } catch {
      list = [];
    }
  }

  list.push({
    userId: String(userId).trim(),
    password: String(password),
    time: new Date().toISOString()
  });

  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2));
  return res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});
