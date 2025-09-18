const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const mysql = require('mysql2');

const app = express();

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'password',
    database: 'stitchypix'
});

db.connect((err) => {
    if (err) throw err;
    console.log('Successfully connected to database');
});

app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.render('home.ejs');
});

app.get('/products', (req, res) => {

    db.query('SELECT * FROM products', (err, results) => {
        if (err) throw err;

        //console.log(results);
    
        res.render('products.ejs', { products: results});
    });
});

app.get('/contact', (req, res) => {
    res.render('contact.ejs');
});

const port = 3000;

app.listen(port, (err) => {
    if (err) throw err;
    console.log(`Server running on port ${port}`);
});