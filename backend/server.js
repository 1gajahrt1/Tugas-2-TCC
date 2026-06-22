const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/notes', require('./routes/notes'));

app.get('/', (req, res) => {
    res.send('API Notes Berjalan');
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});