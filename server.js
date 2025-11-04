const express = require('express');
const path = require('path');
const ejs = require('ejs-mate');

const app = express();
const PORT = process.env.PORT || 10000;

app.engine('ejs', ejs);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => res.render('index', { layout: 'layout' }));
app.get('/foro', (req, res) => res.render('foro', { layout: 'layout' }));
app.get('/blog', (req, res) => res.render('blog', { layout: 'layout' }));
app.get('/periodico', (req, res) => res.render('periodico', { layout: 'layout' }));

app.listen(PORT, () => console.log(`UniRed corriendo en puerto ${PORT}`));