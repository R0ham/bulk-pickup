//- SERVER-SIDE JAVASCRIPT -//

const http = require("http");
const sql = require("mssql");
const path = require("path");
const bodyParser = require("body-parser");
const express = require("express");

const app = express();
const port = 3000;

app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: false }));

const table_name = "dbo.blank_test";

var config = {
    user: "hussar",
    password: "89Banana!bag",
    // server: "172.16.5.23\SQLEXPRESS,1433",
    server: "172.16.5.23",
    database: "bulkDPW",
    options: {
        trustServerCertificate: true
    }
};

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname + "/index.html"));    
});

app.post("/create", (req, res) => {
    // console.log(req.body.LNAME);

    sql.connect(config, function (err) {
        var request = new sql.Request();
        request.query(`insert into ${table_name} (MAT, DEPARTMENT, DRIVER, DATESCHED, DATEPICK, ZON, LOCA, SIDEST, STREET, HOUSENUM, LNAME, DATECALL, PHONE, PROPOWNER, ADDINFO) values('${req.body.MAT}', '${req.body.DEPARTMENT}', '${req.body.DRIVER}', '${req.body.DATESCHED}', '${req.body.DATEPICK}', '${req.body.ZON}', '${req.body.LOCA}', '${req.body.SIDEST}', '${req.body.STREET}', '${req.body.HOUSE}', '${req.body.LNAME}', '${req.body.DATECALL}', '${req.body.PHONE}', '${req.body.PROPOWNER}', '${req.body.ADDINFO}')`, function (err, data) {
        
            if (err) {
                console.log(err);
            } else {
                sql.close;
            }

        });


    });
    
});

app.post("/view", (req, res) => {

    // connect to your database
    sql.connect(config, function (err) {
    
        if (err) console.log(err);

        // create Request object
        var request = new sql.Request();
            
        // query to the database and get the records
        request.query(`select * from ${table_name} where MAT = '${req.body.MAT}' order by ID desc`, function (err, data) {
        // request.query("select * from dbo.test where LNAME like '%test'", function (err, data) {
            
            if (err) {
                console.log(err);
            } else {
                res.json(data.recordsets[0]);
                sql.close();
            }
        });
    });

});






app.listen(port, () => {
    console.log("Now listening on port " + port);
});
