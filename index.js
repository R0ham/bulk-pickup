const http = require('http');
const express = require('express');
const sql = require('mssql');

const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.sendFile('index.html', {root: './'});
});

app.listen(port, () => {
    console.log('Now listening on port ' + port);
});

var Connection = require('tedious').Connection;
var config = {
    server: '172.16.5.23\SQLEXPRESS,1433',
    authentication: {
        type: 'default',
        options: {
            userName: 'hussar',
            password: '89Banana!bag'
        }
    }
};

var connection = new Connection(config);
connection.on('connect', function(err) {
    console.log('Connected to database!');
});

connection.connect();