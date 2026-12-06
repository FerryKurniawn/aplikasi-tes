const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.json({ status: 'success', message: 'Halo dari aplikasi-tes v1' });
});

app.listen(port, '0.0.0.0', () => console.log(`Listening on ${port}`));