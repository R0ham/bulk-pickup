const http = require('http');
const sql = require('mssql');
const path = require('path');
const bodyParser = require('body-parser');
const express = require('express');

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: false }));

var config = {
    user: 'hussar',
    password: '89Banana!bag',
    // server: '172.16.5.23\SQLEXPRESS,1433',
    server: '172.16.5.23',
    database: 'bulkDPW',
    options: {
        trustServerCertificate: true
    }
    // ,
    // dialectOptions: {
    //     instanceName: 'SQLEXPRESS'
    // }
};

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname + '/index.html'));    
});

app.post('/', (req, res) => {

    // connect to your database
    sql.connect(config, function (err) {
    
        if (err) console.log(err);

        // create Request object
        var request = new sql.Request();
            
        // query to the database and get the records
        request.query('select * from dbo.DPWBase', function (err, data) {
            
            if (err) console.log(err)
            // console.log(data);
            res.send(data.recordsets[0][0]);

            sql.close();
            
        });
    });

});

app.listen(port, () => {
    console.log('Now listening on port ' + port);
});


// async function test() {
//     try {
//         await sql.connect('Server=172.16.5.23\SQLEXPRESS,1433; Database=bulkDPW; User Id=hussar; Password=89Banana!bag');
//         console.log('connected');
//         const result = await sql.query`SELECT * FROM dbo.DPWBase LIMIT 100;`;
//         console.log(result);
//     } catch (err) {
//         console.log('error!');
//     }

// }

// test();



// var Connection = require('tedious').Connection;
// var config = {
//     server: '172.16.5.23\SQLEXPRESS,1433',
//     authentication: {
//         type: 'default',
//         options: {
//             userName: 'hussar',
//             password: '89Banana!bag'
//         }
//     }
// };

// var connection = new Connection(config);
// connection.on('connect', function(err) {
//     console.log('Connected to database!');
// });

// connection.connect();



// var Request = require('tedious').Request;  
// request = new Request("SELECT * FROM bulkDPW LIMIT 100;")
// connection.execSql(request);



// const result = connection.query `select * from bulkDPW limit 100`;
// console.log(result);

// var Request = require('tedious').Request;  
//     var TYPES = require('tedious').TYPES;  
  
//     function executeStatement() {  
//         request = new Request("SELECT * FROM bulkDPW LIMIT 100;", function(err) {  
//         if (err) {  
//             console.log(err);}  
//         });  
//         // var result = "";  
//         // request.on('row', function(columns) {  
//         //     columns.forEach(function(column) {  
//         //       if (column.value === null) {  
//         //         console.log('NULL');  
//         //       } else {  
//         //         result+= column.value + " ";  
//         //       }  
//         //     });  
//         //     console.log(result);  
//         //     result ="";  
//         // });  
  
//         // request.on('done', function(rowCount, more) {  
//         // console.log(rowCount + ' rows returned');  
//         // });  
        
//         // // Close the connection after the final event emitted by the request, after the callback passes
//         // request.on("requestCompleted", function (rowCount, more) {
//         //     connection.close();
//         // });
//         connection.execSql(request);
//     }  