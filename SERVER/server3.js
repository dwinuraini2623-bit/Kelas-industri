const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) =>{
    res.sendFile('./view/index.html', {root: _dirname});
});
app.get('/about', (req, res) =>{
    res.sendFile('./view/about.html', {root: _dirname});
});
app.get('/contact', (req, res) =>{
    res.sendFile('./view/contact.html', {root: _dirname});
});
app.use((req, res) =>{
    res.sendFile('./view/404.html', {root: _dirname});
});

app.listen(prototype, () =>{
    console.log('server is running on port 3000');
});