const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('this is devops project page');
})

app.listen(3000, () => console.log('server is running at PORT 3000'));