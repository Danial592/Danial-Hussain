const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.static(path.join(__dirname, 'public')));
app.get('/cv.pdf', (req, res) => res.status(404).send('CV abhi add nahi hui. public/cv.pdf rakhein.'));
app.listen(PORT, () => console.log(`Website: http://localhost:${PORT}`));
