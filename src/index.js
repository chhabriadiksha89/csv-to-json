const express = require('express');
const { PORT } = require('./config/env');
const convertRoute = require('./routes/convertRoutes');

const app = express();
app.use(express.json());
app.use('/convert', convertRoute);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
