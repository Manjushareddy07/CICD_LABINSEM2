const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:4000/api';

app.get('/api-config', (req,res)=>res.json({ apiUrl }));

// serve static bundle (we include simple inline HTML + JS for brevity)
app.get('/', (req,res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});
app.use(express.static(__dirname));
const port = process.env.PORT || 3000;
app.listen(port, ()=>console.log('Frontend serving on', port));
