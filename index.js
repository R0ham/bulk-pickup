//- SERVER-SIDE JAVASCRIPT -//

// required backend packages
require('dotenv').config();
const http = require("http");
const sql = require("mssql");
const path = require("path");
const bodyParser = require("body-parser");
const express = require("express");
const elasticlunr = require("elasticlunr");

// instantiate the app
const app = express();
const port = 3000;

app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: false }));

// define SQL table name
const table_name = "dbo.test";

var config = {
    user: process.env.DB_USER,
    password: process.env.DB_PWD,
    database: process.env.DB_NAME,
    server: process.env.DB_SERVER,
    requestTimeout: 3000,
    connectionTimeout: 10000,
    // user: process.env.DB_USER,
    // password: process.env.DB_PWD,
    // database: process.env.DB_NAME,
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

// using ElasticLunr package, construct search indices for trash and brush (to speed search results)
var trash_index = elasticlunr(function() {
    this.setRef("ID");
    
    this.addField("LNAME");
    this.addField("HOUSENUM");
    this.addField("STREET");
    this.addField("SIDEST");
    this.addField("PROPOWNER");
    this.addField("LOCA");
    this.addField("ZON");
    this.addField("PHONE");
    this.addField("DRIVER");
    this.addField("DEPARTMENT");
    this.addField("DATECALL");
    this.addField("DATESCHED");
    this.addField("DATEPICK");
    this.addField("EXPECTEDITEMS");
    this.addField("ACTUALITEMS");
    this.addField("ADDINFO");
    this.addField("ORIGIN");

    this.saveDocument(false);
});

var brush_index = elasticlunr(function() {
    this.setRef("ID");
    
    this.addField("LNAME");
    this.addField("HOUSENUM");
    this.addField("STREET");
    this.addField("SIDEST");
    this.addField("PROPOWNER");
    this.addField("LOCA");
    this.addField("ZON");
    this.addField("PHONE");
    this.addField("DRIVER");
    this.addField("DEPARTMENT");
    this.addField("DATECALL");
    this.addField("DATESCHED");
    this.addField("DATEPICK");
    this.addField("EXPECTEDITEMS");
    this.addField("ACTUALITEMS");
    this.addField("ADDINFO");
    this.addField("ORIGIN");

    this.saveDocument(false);
});

// on load, show "index.html"
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname + "/index.html"));    
});

// CREATE request
app.post("/create", (req, res) => {
    console.log("CREATE");

    // connect to database
    sql.connect(config, function (err) {
        // check for SQL injection
        var request = new sql.Request();
        request.input('MAT', sql.VarChar, req.body.MAT);
        request.input('DEPARTMENT', sql.VarChar, req.body.DEPARTMENT);
        request.input('DRIVER', sql.VarChar, req.body.DRIVER);
        request.input('DATESCHED', sql.VarChar, req.body.DATESCHED);
        request.input('DATEPICK', sql.VarChar, req.body.DATEPICK);
        request.input('ZON', sql.VarChar, req.body.ZON);
        request.input('LOCA', sql.VarChar, req.body.LOCA);
        request.input('SIDEST', sql.VarChar, req.body.SIDEST);
        request.input('STREET', sql.VarChar, req.body.STREET);
        request.input('HOUSENUM', sql.VarChar, req.body.HOUSENUM);
        request.input('LNAME', sql.VarChar, req.body.LNAME);
        request.input('DATECALL', sql.VarChar, req.body.DATECALL);
        request.input('PHONE', sql.VarChar, req.body.PHONE);
        request.input('PROPOWNER', sql.VarChar, req.body.PROPOWNER);
        request.input('ADDINFO', sql.VarChar, req.body.ADDINFO);
        request.input('EXPECTEDITEMS', sql.VarChar, req.body.EXPECTEDITEMS);
        request.input('ACTUALITEMS', sql.VarChar, req.body.ACTUALITEMS);
        request.input('ORIGIN', sql.VarChar, req.body.ORIGIN);

        // query database
        request.query(`insert into ${table_name} (MAT, DEPARTMENT, DRIVER, DATESCHED, DATEPICK, ZON, LOCA, SIDEST, STREET, HOUSENUM, LNAME, DATECALL, PHONE, PROPOWNER, ADDINFO, EXPECTEDITEMS, ACTUALITEMS, ORIGIN) values(@MAT, @DEPARTMENT, @DRIVER, @DATESCHED, @DATEPICK, @ZON, @LOCA, @SIDEST, @STREET, @HOUSENUM, @LNAME, @DATECALL, @PHONE, @PROPOWNER, @ADDINFO, @EXPECTEDITEMS, @ACTUALITEMS, @ORIGIN)`, (err, result) => {
        
            if (err) {
                console.log(err);
            } else {
                // send OK status to frontend
                res.end();
                // close database connection
                sql.close;
            }

        });

    });
    
});

// EDIT request
app.post("/edit", (req, res) => {
    console.log("EDIT");

    sql.connect(config, function (err) {
        var request = new sql.Request();
        
        request.query(`update ${table_name} set
                        MAT = '${req.body.MAT}',
                        DEPARTMENT = '${req.body.DEPARTMENT}',
                        DRIVER = '${req.body.DRIVER}',
                        DATESCHED = '${req.body.DATESCHED}',
                        DATEPICK = '${req.body.DATEPICK}',
                        ZON = '${req.body.ZON}',
                        LOCA = '${req.body.LOCA}',
                        SIDEST = '${req.body.SIDEST}',
                        STREET = '${req.body.STREET}',
                        HOUSENUM = '${req.body.HOUSENUM}',
                        LNAME = '${req.body.LNAME}',
                        DATECALL = '${req.body.DATECALL}',
                        PHONE = '${req.body.PHONE}',
                        PROPOWNER = '${req.body.PROPOWNER}',
                        ORIGIN = '${req.body.ORIGIN}',
                        EXPECTEDITEMS = '${req.body.EXPECTEDITEMS}',
                        ACTUALITEMS = '${req.body.ACTUALITEMS}',
                        ADDINFO = '${req.body.ADDINFO}'

                        where ID = ${req.body.ID}
                        `, function (err, data) {

            if (err) {
                console.log(err);
            } else {
                // send OK status to frontend
                res.end();
                sql.close;
            }

        });

    });
    
});

// DELETE request
app.post("/delete", (req, res) => {

    sql.connect(config, function (err) {
        var request = new sql.Request();
        request.query(`delete from ${table_name} where ID = ${req.body.ID}`, function (err, data) {
        
            if (err) {
                console.log(err);
            } else {
                // send OK status to frontend
                res.end();
                sql.close;
            }

        });

    });
    
});

// VIEW request
app.post("/view", (req, res) => {
    console.log("VIEW ", req.body.MAT);

    sql.connect(config, function (err) {
    
        if (err) console.log(err);

        var request = new sql.Request();
        request.query(`select * from ${table_name} where MAT = '${req.body.MAT}' order by ID desc`, function (err, data) {
            
            if (err) {
                console.log(err);
            } else {

                // send JSON to frontend
                res.json(data.recordsets[0]);

                // fill search index
                for (let i = 0; i < data.recordsets[0].length; i++) {
                    let doc = {
                        "ID": data.recordsets[0][i].ID,
                        "LNAME": data.recordsets[0][i].LNAME,
                        "HOUSENUM": data.recordsets[0][i].HOUSENUM,
                        "STREET": data.recordsets[0][i].STREET,
                        "SIDEST": data.recordsets[0][i].SIDEST,                        
                        "PROPOWNER": data.recordsets[0][i].PROPOWNER,
                        "LOCA": data.recordsets[0][i].LOCA,
                        "ZON": data.recordsets[0][i].ZON,
                        "PHONE": data.recordsets[0][i].PHONE,
                        "DRIVER": data.recordsets[0][i].DRIVER,
                        "DEPARTMENT": data.recordsets[0][i].DEPARTMENT,
                        "DATECALL": data.recordsets[0][i].DATECALL,
                        "DATESCHED": data.recordsets[0][i].DATESCHED,
                        "DATEPICK": data.recordsets[0][i].DATEPICK,
                        "EXPECTEDITEMS": data.recordsets[0][i].EXPECTEDITEMS,
                        "ACTUALITEMS": data.recordsets[0][i].ACTUALITEMS,
                        "ADDINFO": data.recordsets[0][i].ADDINFO,
                        "ORIGIN": data.recordsets[0][i].ORIGIN
                    }

                    if (req.body.MAT == "trash") {
                        trash_index.addDoc(doc);
                    } else if (req.body.MAT == "brush") {
                        brush_index.addDoc(doc);
                    }
                }

                sql.close();
            }
        });
    });

});

// SEARCH request
app.post("/search", (req, res) => {
    console.log("-SEARCH for", req.body.query);

    // perform a search using ElasticLunr
    if (req.body.MAT == "trash") {
        var search_matches = trash_index.search(req.body.query, {
            expand: true
        });
    } else if (req.body.MAT == "brush") {
        var search_matches = brush_index.search(req.body.query, {
            expand: true
        });
    }

    // send JSON to frontend
    res.json(search_matches);
});


// app.post("/export", (req, res) => {
//     sql.connect(config, function (err) {
    
//         if (err) console.log(err);

//         // create Request object
//         var request = new sql.Request();
            
//         // query to the database and get the records
//         request.query(`select * from ${table_name} where MAT LIKE '%${req.body.MAT}%' and (LEN(DATEPICK) = 0 OR DATEPICK IS NULL) and ZON LIKE '%${req.body.ZON}%' order by ID desc`, function (err, data) {
//         // request.query("select * from dbo.test where LNAME like '%test'", function (err, data) {
//             //console.log(res);

//             if (err) {
//                 //console.log('select * from ' + table_name + " where MAT = " + req.body.MAT + " and DATEPICK is NULL and ZON = " + req.body.ZON + " order by ID desc");
//                 console.log(err);
//             } else {
//                 res.json(data.recordsets[0]);
//                 sql.close();
//             }
//         });
//     });
// });

// on server start, output message to console
app.listen(port, () => {
    console.log("Now listening on port " + port);
});
