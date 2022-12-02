//- SERVER-SIDE JAVASCRIPT -//

const http = require("http");
const sql = require("mssql");
const path = require("path");
const bodyParser = require("body-parser");
const express = require("express");
const elasticlunr = require("elasticlunr");

const app = express();
const port = 3000;

app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: false }));

const table_name = "dbo.test";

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

// search index
var index = elasticlunr(function() {
    this.setRef("ID");
    this.addField("LNAME");
    this.addField("HOUSE");
    this.addField("STREET");
    this.addField("PROPOWNER");
    this.addField("LOCA");
    this.addField("ZON");
    this.addField("PHONE");
    this.addField("DRIVER");
    this.addField("DEPARTMENT");
    this.addField("DATESCHED");
    this.addField("DATEPICK");
    

});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname + "/index.html"));    
});

app.post("/create", (req, res) => {
    //console.log(req.body.EXPECTEDITEMS);
    console.log(req.body)

    sql.connect(config, function (err) {
        var request = new sql.Request();
        //console.log(req.body)
        request.query(`insert into ${table_name} (MAT, DEPARTMENT, DRIVER, DATESCHED, DATEPICK, ZON, LOCA, SIDEST, STREET, HOUSENUM, LNAME, DATECALL, PHONE, PROPOWNER, ADDINFO, EXPECTEDITEMS, ORIGIN) values('${req.body.MAT}', '${req.body.DEPARTMENT}', '${req.body.DRIVER}', '${req.body.DATESCHED}', '${req.body.DATEPICK}', '${req.body.ZON}', '${req.body.LOCA}', '${req.body.SIDEST}', '${req.body.STREET}', '${req.body.HOUSENUM}', '${req.body.LNAME}', '${req.body.DATECALL}', '${req.body.PHONE}', '${req.body.PROPOWNER}', '${req.body.ADDINFO}', '${req.body.EXPECTEDITEMS}', '${req.body.ORIGIN}')`, function (err, data) {
        
            if (err) {
                console.log(err);
            } else {
                sql.close;
            }

        });


    });
    
});

app.post("/edit", (req, res) => {
    // console.log(req.body.LNAME);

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
                        
                        ADDINFO = '${req.body.ADDINFO}'

                        where ID = ${req.body.ID}
                        `, function (err, data) {
        
                        // EXPECTEDITEMS = '${req.body.EXPECTEDITEMS}',
                        // ACTUALITEMS = '${req.body.ACTUALITEMS}',

            if (err) {
                console.log(err);
            } else {
                sql.close;
            }

        });


    });
    
});

app.post("/delete", (req, res) => {
    // console.log(req.body.LNAME);

    sql.connect(config, function (err) {
        var request = new sql.Request();
        request.query(`delete from ${table_name} where ID = ${req.body.ID}`, function (err, data) {
        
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
            
            if (err) {
                console.log(err);
            } else {
                res.json(data.recordsets[0]);

                // console.log(data.recordsets[0]);


                for (let i = 0; i < data.recordsets[0].length; i++) {
                    let doc = {
                        "ID": data.recordsets[0][i].ID,
                        "LNAME": data.recordsets[0][i].LNAME,
                        "HOUSE": data.recordsets[0][i].HOUSENUM,
                        "STREET": data.recordsets[0][i].STREET,
                        "PROPOWNER": data.recordsets[0][i].PROPOWNER,
                        "LOCA": data.recordsets[0][i].LOCA,
                        "ZON": data.recordsets[0][i].ZON,
                        "PHONE": data.recordsets[0][i].PHONE,
                        "DRIVER": data.recordsets[0][i].DRIVER,
                        "DEPARTMENT": data.recordsets[0][i].DEPARTMENT,
                        "DATESCHED": data.recordsets[0][i].DATESCHED,
                        "DATEPICK": data.recordsets[0][i].DATEPICK,
                        "DESC": data.recordsets[0][i].DESC
                    }

                    index.addDoc(doc);
                }

                // index.search("Ramsey", {});
                // console.log(index.search("Ramsey", {}));

                sql.close();
            }
        });
    });

});

app.post("/search", (req, res) => {

    var search_matches = index.search(req.body.query, {
        // fields: {
        //     title: {boost: 2, bool: "AND"},
        //     body: {boost: 1}
        // },
        expand: true
    });

    if (search_matches[1]) {
        console.log(search_matches);

        // // connect to your database
        // sql.connect(config, function (err) {
        
        //     if (err) console.log(err);

        //     // create Request object
        //     var request = new sql.Request();

        //     // query to the database and get the records
        //     request.query(`select * from ${table_name} as t, OPENJSON(${search_matches}) as m where MAT = '${req.body.MAT}' and t.ID = m.ref`, function (err, data) {
                
        //         if (err) {
        //             console.log(err);
        //         } else {
        //             res.json(data.recordsets[0]);
        //             sql.close();
        //         }
        //     });

        // });
    }





    // res.json(index.search(req.body.query, {
    //     // fields: {
    //     //     title: {boost: 2, bool: "AND"},
    //     //     body: {boost: 1}
    //     // },
    //     expand: true

    // }));
    // console.log(index.search("Ramsey", {}));
    
});


app.post("/export", (req, res) => {
    sql.connect(config, function (err) {
    
        if (err) console.log(err);

        // create Request object
        var request = new sql.Request();
            
        // query to the database and get the records
        request.query(`select * from ${table_name} where MAT LIKE '%${req.body.MAT}%' and LEN(DATEPICK) = 0 and ZON LIKE '%${req.body.ZON}%' order by ID desc`, function (err, data) {
        // request.query("select * from dbo.test where LNAME like '%test'", function (err, data) {
            //console.log(res);
            
            if (err) {
                //console.log('select * from ' + table_name + " where MAT = " + req.body.MAT + " and DATEPICK is NULL and ZON = " + req.body.ZON + " order by ID desc");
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
