const express = require('express');
const app = express();
const port = 8000;

// Middleware to parse JSON
app.use(express.json());

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Routes
app.get('/api/ping', (req, res) => {
  res.json({
    message: 'Pong!',
    timestamp: new Date().toISOString(),
    platform: 'server',
    version: '1.0.0'
  });
});

app.get('/api/users', (req, res) => {
  res.json([
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
  ]);
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  
  if (email === 'test@example.com' && password === 'password') {
    res.json({
      success: true,
      token: 'fake-jwt-token',
      user: { id: 1, name: 'Test User', email: 'test@example.com' }
    });
  } else {
    res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }
});

app.get('/api/data', (req, res) => {
  res.json({
    data: 'This is some test data',
    count: 42,
    items: ['item1', 'item2', 'item3']
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(port, '0.0.0.0', () => {
  console.log(`🚀 Example server running on http://localhost:${port}`);
  console.log(`📡 Available endpoints:`);
  console.log(`   GET  /api/ping`);
  console.log(`   GET  /api/users`);
  console.log(`   POST /api/login`);
  console.log(`   GET  /api/data`);
  console.log(`\n💡 Test with: curl http://localhost:${port}/api/ping`);
});
