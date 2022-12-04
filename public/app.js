//- CLIENT-SIDE JAVASCRIPT -//

$(document).ready(function() {

    var table;

    // Navbar Toggle //

    function activate_trash() {
        $(":root").css("--bg-color", "var(--trash-bg-color)");
        $(":root").css("--text-color", "var(--trash-text-color)");
        $(":root").css("--active-bg-color", "var(--trash-active-bg-color)");
        $(":root").css("--active-text-color", "var(--trash-active-text-color)");
        $("#trash").attr("checked", true);
        $("#dept_sanit").attr("selected", true);
        $("#dept_street").attr("selected", false);
        localStorage.setItem("mode", "trash");
        if (localStorage.getItem("tab") == "export") {
            zoneChange();
        }
        else {
            view();
        }
        // console.log(localStorage.getItem("mode"));
    }

    function activate_brush() {
        // $("#brush").addClass("active");
        $(":root").css("--bg-color", "var(--brush-bg-color)");
        $(":root").css("--text-color", "var(--brush-text-color)");
        $(":root").css("--active-bg-color", "var(--brush-active-bg-color)");
        $(":root").css("--active-text-color", "var(--brush-active-text-color)");
        $("#brush").attr("checked", true);
        $("#dept_sanit").attr("selected", false);
        $("#dept_street").attr("selected", true);
        localStorage.setItem("mode", "brush");
        if(localStorage.getItem("tab") == "export"){
            zoneChange();
        }
        else{
            view();
        }
        
        // console.log(localStorage.getItem("mode"));
    }

    $("#trash").click(function() {
        activate_trash();
    });
    $("#brush").click(function() {
        activate_brush();
    });

    let current_mode = localStorage.getItem("mode");
    if (current_mode == "trash") {
        activate_trash();
    } else if (current_mode == "brush") {
        activate_brush();
    } else {
        activate_trash();
    }

    // Navbar Tabs //
    function reset_tabs() {
        $(".create").hide();
        $(".search").hide();
        // $("#search").val(""); //clears search bar
        $(".export").hide();
        $(".nav_buttons li").css("background-color", "#fff");
        $(".nav_buttons li").css("color", "var(--text-color)");
        $(".exit").hide();
        $("#delete").hide();
    }

    function activate_create() {
        reset_tabs();
        $(".create").show();
        $("#nav_create").css("background-color", "var(--active-bg-color)");
        $("#nav_create").css("color", "var(--active-text-color)");
        $(".output > tr").show();
        localStorage.setItem("tab", "create");
        // view();
        // console.log(localStorage.getItem("tab"));
    }

    function activate_search() {
        reset_tabs();
        $(".search").show();
        $("#nav_search").css("background-color", "var(--active-bg-color)");
        $("#nav_search").css("color", "var(--active-text-color)");
        localStorage.setItem("tab", "search");
        // view();
        // console.log(localStorage.getItem("tab"));
    }

    function activate_export() {
        reset_tabs();
        $(".export").show();
        $("#nav_export").css("background-color", "var(--active-bg-color)");
        $("#nav_export").css("color", "var(--active-text-color)");
        $(".output > tr").show();
        localStorage.setItem("tab", "export");
        // zoneChange();
        // console.log(localStorage.getItem("tab"));
    }

    // activate_create();

    $("#nav_create").click(function(){
        activate_create();
    });
    $("#nav_search").click(function(){
        activate_search();
    });
    $("#nav_export").click(function(){
        activate_export();
    });
    // console.log(localStorage.getItem("tab"));


    let current_tab = localStorage.getItem("tab");
    if (current_tab == "create") {
        activate_create();
    } else if (current_tab == "search") {
        activate_search();
    } else if (current_tab == "export") {
        activate_export();
    } else {
        activate_create();
    }

    // Add items
    /*
    var item_num = 0;
    $("#add_item").click(function() {
        if ($("#item_desc").val() != "") {
            let output_string =
                "<li id='item" + item_num + "'>" +
                    "<div class='input-group'>" +
                        "<button class='btn close_item' type='button'><span class='input-group-text'>Mattress/Box Spring</span></button>" +
                        "<input type='text' class='form-control item' value='" + $("#item_desc").val() + "'>" +
                        "<input type='number' class='form-control item' min='1' value='1' id='id_expected'>" +
                        "<label for='id_expected' class='form-label'>Actual</label>" +
                        "<input type='number' class='form-control item' min='1' value='Expected' id='id_actual'>" +
                    "</div>" +
                "</li>"
            ;

            $("#item_list").append(output_string);
            $("#item_desc").val("");
            item_num++;
        }
        
    });
    $("#item_desc").keypress(function(e) {
        if (e.which == 13) { // on enter key, trigger a click event
            $("#add_item").click();
        }
    });
    */
    

    $(".close_item").click(function() {
        // $(this).css("background-color", "red");
        // alert("hi");

    });


    // $(".output > tr").remove();



    // Requests //


    //function to convert item list to string for table
    function stringifyItems(){
        
        item_list = document.getElementsByClassName("item");

        mattress_expact = [$("#mattress_expect").val(), $("#mattress_actual").val()]
        tire_expact = [$("#tire_expect").val(), $("#tire_actual").val()]
        tirerim_expact = [$("#rim_expect").val(), $("#rim_actual").val()]
        smallfurn_expact = [$("#smallfurn_expect").val(), $("#smallfurn_actual").val()]
        largefurn_expact = [$("#largefurn_expect").val(), $("#largefurn_actual").val()]
        haul_expact = [$("#haul_expect").val(), $("#haul_actual").val()]
        
        if ($("#property_owner").val() == "owner") {
            items = "Hauls: Expected(" + haul_expact[0] + ") Actual(" + haul_expact[1] + ")"
        } else if ($("#property_owner").val() == "tenant") {
            items = "Mattress: Expected(" + mattress_expact[0] + ") Actual(" + mattress_expact[1] + ")\n" +
            "Tire no rim: Expected(" + tire_expact[0] + ") Actual(" + tire_expact[1] + ")\n" +
            "Tire with rim: Expected(" + tirerim_expact[0] + ") Actual(" + tirerim_expact[1] + ")\n" +
            "Small furniture: Expected(" + smallfurn_expact[0] + ") Actual(" + smallfurn_expact[1] + ")\n" +
            "Large furniture: Expected(" + largefurn_expact[0] + ") Actual(" + largefurn_expact[1] + ")\n"
        } else if ($("#property_owner").val() == "") {
            items = "Mattress: Expected(" + mattress_expact[0] + ") Actual(" + mattress_expact[1] + ")\n" +
            "Tire no rim: Expected(" + tire_expact[0] + ") Actual(" + tire_expact[1] + ")\n" +
            "Tire with rim: Expected(" + tirerim_expact[0] + ") Actual(" + tirerim_expact[1] + ")\n" +
            "Small furniture: Expected(" + smallfurn_expact[0] + ") Actual(" + smallfurn_expact[1] + ")\n" +
            "Large furniture: Expected(" + largefurn_expact[0] + ") Actual(" + largefurn_expact[1] + ")\n" +
            "Hauls: Expected(" + haul_expact[0] + ") Actual(" + haul_expact[1] + ")"
        }
        
        /*
        let items = "";
        if(item_list.length > 0){
            items += item_list[0].value + " " + item_list[1].value;
        }

        for(var i = 3; i < item_list.length; i+=2){
            items += "; " + item_list[i-1].value + " " + item_list[i].value;
        }

        // if(items == ""){
        //     items = "None";
        // }
*/
        return items;
    }
    
    $("#property_owner").change(function() {
        switch ($(this).val()) {
            case 'owner':
                //disable everything except hauls
                $(".tenant_items").hide()
                $(".owner_hauls").show()
                break;
            case 'tenant':
                //disable hauls
                $(".tenant_items").show()
                $(".owner_hauls").hide()
                break;
            case '':
                //enable all
                $(".tenant_items").show()
                $(".owner_hauls").show()
                break;
        }
            
    })

    $(".exit").click(function() {
        location.reload();
    });

    $("#create_edit").click(function() {
        $(".tenant_items").show()
        $(".owner_hauls").show()

        //INPUT VALIDATION
        valid_input = true;
        //dates
        var call_year = $('#date_call').val().split('-');
        let date =  new Date().getFullYear();
        if($('#date_call').val() == ''){
            alert("Please fill in 'Date Received'");
            valid_input = false;
        }
        else if(parseInt(call_year[0]) != date){
            alert("Invalid 'Date Received'");
            valid_input = false;
        }

        /*var date_sched = $('#date_scheduled').val().split('-');
        if($('#date_scheduled').val() == ''){
            alert("Please fill in 'Date Scheduled'");
            valid_input = false;
        }
        else if(parseInt(date_sched[0]) != date){
            alert("Invalid 'Date Scheduled'");
            valid_input = false;
        }
        var date_pick = $('#date_picked').val().split('-');*/
        //name
        let name = $('#lname').val();
        if(name == ''){
            alert("Please fill in 'Name' or enter 'None'");
            valid_input = false;
        }
        else{
            
            for(var i = 0; i < name.length; i++){
                if( name[i].toUpperCase() == name[i].toLowerCase() && name[i].codePointAt(0) < 127 && name[i] != '-' && name[i] != "'"){
                    alert(name[i]);
                    valid_input = false;
                    alert("Invalid 'Name'");
                    i = name.length;
                }
            }
        }
        //phone
        var phone = $('#phone').val();
        if(phone.length != 10){
            alert("Pleae enter a valid 'Phone Number' or enter 'None");
            valid_input = false;
        }
        else if(phone != "None"){
            for(var i = 0; i < phone.length; i++){
                if(isNaN(phone[i])){
                    alert("Invalid 'Phone Number' (do not include '-')");
                    valid_input = false;
                    i = phonel.length;
                }
            }
        }
        //address
        var house = $('#house').val();
        if(house.length == 0){
            alert("Please enter a valid 'House Number'");
            valid_input = false;
        }
        else{
            for(var i = 0; i < house.length; i++){
                if(isNaN(house[i])){
                    alert("Invalid 'House Number' must be numberical");
                    i = house.length;
                    valid_input = false;
                }
            }
        }

        var str = $('#street').val();
        if(str.length == 0){
            alert("Please enter a valid 'Street Name'");
            valid_input = false;
        }


        if(valid_input == true) {
            item_desc = stringifyItems();
            let request = {
                MAT: localStorage.getItem("mode").toLowerCase(),
                ID: parseInt($("#id").val()), //for edit
                DATECALL: $("#date_call").val(),
                DATESCHED: $("#date_scheduled").val(),
                DATEPICK: $("#date_picked").val(),
                ZON: $("#zone").val() + "-" + $("#zone_num").val(),
                LNAME: $("#lname").val().toLowerCase(),
                PHONE: $("#phone").val(),
                LOCA: $("#front_rear").val().toLowerCase(),
                HOUSENUM: $("#house").val(),
                STREET: $("#street").val().toLowerCase(),
                SIDEST: $("#side_street").val().toLowerCase(),
                DRIVER: $("#driver").val().toLowerCase(),
                DEPARTMENT: $("#department").val().toLowerCase(),
                EXPECTEDITEMS: item_desc,
                PROPOWNER: $("#property_owner").val().toLowerCase(),
                ADDINFO: $("#additional_details").val(),
                ORIGIN: $("#request").val()
            }

            if ($("#create_edit").val() == "create") {
                
                $.post("/create", request, function(data, status) {
                    // console.log("create request fired");
                    if(data["error"]){
                        alert("Request not created.");
                    }
                });
    
                view();
                $("#item_list > li").remove();
            } else if ($("#create_edit").val() == "edit") {
                $.post("/edit", request, function(data, status) {
                    if(data["error"]){
                        alert("Request not edited.");
                    }
                    // console.log("create request fired");
                });
            }

        }

    });

    $("#delete").click(function() {
        let request = {
            ID: parseInt($("#id").val())
        }
        // console.log(request);
        $.post("/delete", request, function(data, status) {
            // console.log("create request fired");
        });
        // location.reload();

    });


    let past_query = "";
    $("#search").keyup(function() {

        let query = $.trim($(this).val());
        if (past_query != query && query != "") {
            let request = {
                query: query
            }
            // console.log(request);
            past_query = query;
    
            $.post("/search", request, function(data, status) {
                console.log(data);
    
                //     // console.log(data);
                //     var rows = table.searchRows("ID", "=", data[i].ref);
                //     console.log(rows);

                // $(".output > tr").hide();
                // if (data[0]) {
                //     for (let i = 0; i < data.length; i++) {
                //         console.log(data[i]);
                //         // $("." + data[i].ref).css("background-color", "red");
                //         $("." + data[i].ref).show();
                //     }
                // }
    
            });
        } else if (query == "") {
            $(".output > tr").show();
        }


    });


    $("#exportPDF").click(function() {
        //source: aspsnippets.com/Articles/Convert-Export-HTML-Table-to-PDF-file-using-JavaScript.aspx
        var expTable = document.getElementsByClassName('view')[0];
        var expRows = document.getElementsByClassName('tabulator-row');
        
        
        var export_num = $('#export-num').val();
        
        var table = Tabulator.findTable(".view")[0];
        var rows = table.getRows();
        if(export_num > rows.length){
            alert("Select a number to export less than the number of available requests.");
        }
        else{
            for(var i = 0; i < export_num; i++){
                var row_data = rows[i].getData();
                //var row_data = row.getData();
                //console.log(row_data);

                $("#id").val(row_data.ID);

                $("#date_call").val(row_data.DATECALL);
                $("#date_scheduled").val(row_data.DATESCHED);
                $("#date_picked").val(row_data.DATEPICK);
                // $("#zone").val(row_data.ZON);


                $("#lname").val(row_data.LNAME);
                $("#phone").val(row_data.PHONE);
                $("#front_rear").val(row_data.LOCA);
                $("#house").val(row_data.HOUSENUM);
                $("#street").val(row_data.STREET);
                $("#side_street").val(row_data.SIDEST);
                $("#driver").val(row_data.DRIVER);
                $("#department").val(row_data.DEPARTMENT);
                // $("#department").val(row_data.EXPECTEDITEMS);
                // $("#department").val(row_data.ACTUALITEMS);
                $("#property_owner").val(row_data.PROPOWNER);
                $("#additional_details").val(row_data.ADDINFO);
                $("#request").val(row_data.ORIGIN);
            
                $(".create").show();
                let exportPDF = document.getElementsByClassName('create')[0];
                //exportPDF.onclick = (e) => 
                html2pdf(exportPDF);
                //i = rows.length;
                //location.reload();
            }
            $(".create").hide();
        }
        //location.reload();
        
         
       
    
    });

});

//delete item
function del_item(num){
    document.getElementById("item"+num).remove();
    // alert("Item Removed");
}

// Request Function Definitions
function output_to_html(data) {

    table = new Tabulator(".view", {
        // height: 1000, // set height of table (in CSS or here), this enables the Virtual DOM and improves render speed dramatically (can be any valid css height value)
        data: data,
        layout: "fitColumns",
        // rowHeight: 50,
        // autoColumns: true,
        pagination: true,
        paginationSize: 25,
        paginationSizeSelector: [10, 25, 50, 100],
        paginationCounter: "rows",
        // groupBy:"ZON",
        // groupBy: ["DATEPICK", "ZON"],

        columns: [
            {title:"Date Received", field:"DATECALL", width:150},
            {
                title:"Request Details",
                columns:[
                    {title:"Last Name", field:"LNAME", width:200},
                    {title:"Phone Number", field:"PHONE", width:200},
                    {title:"House #", field:"HOUSENUM", width:100},
                    {title:"Street", field:"STREET"},
                    {title:"Items", field:"EXPECTEDITEMS", formatter:"textarea"}
                ],
            },
            {
                title:"Scheduling",
                columns:[
                    {title:"Date Scheduled", field:"DATESCHED", width:150},
                    {title:"Zone", field:"ZON", width:100},
                    {title:"Driver", field:"DRIVER", width:150},
                ],
            },
            {title:"Date Picked Up", field:"DATEPICK", width:150},
        ],

        // rowFormatter: function(row) {
        //     var sub_data = row.getData();
        //     var sub_section = document.createElement("div");

        //     sub_section.style.boxSizing = "border-box";
        //     sub_section.style.padding = "10px 0 10px 0";
        //     // sub_section.style.margin = "0";
        //     sub_section.style.borderTop = "1px solid #999";
        //     // sub_section.style.borderBotom = "1px solid #333";

        //     sub_section.innerHTML = 
        //         "<table class='table table-borderless'>" +
        //             "<tr>" +
        //                 "<th>Date Scheduled</th>" +
        //                 "<th>Zone</th>" +
        //                 "<th>Driver</th>" +
        //             "</tr>" +
        //             "<tr>" +
        //                 "<td>" + sub_data.DATESCHED + "</td>" +
        //                 "<td>" + sub_data.ZON + "</td>" +
        //                 "<td>" + sub_data.DRIVER + "</td>" +
        //             "</tr>" +
        //             "<tr>" + 
        //                 "<th>Date Picked Up</th>" +
        //                 "<th>Expected Items</th>" +
        //                 "<th>Actual Items</th>" +
        //             "</tr>" +
        //             "<tr>" +
        //                 "<td>" + sub_data.DATEPICK + "</td>" +
        //                 "<td>" + sub_data.EXPECTEDITEMS + "</td>" +
        //                 "<td>" + sub_data.ACTUALITEMS + "</td>" +
        //             "</tr>" +
        //         "</table>"
        //     ;

        //     row.getElement().appendChild(sub_section);
        // },

    });


    table.on("rowClick", function(e, row){
        //e - the click event object
        //row - row component
        // console.log(row.getData());
        var row_data = row.getData();
        console.log(row_data);

        $("#id").val(row_data.ID);

        $("#date_call").val(row_data.DATECALL);
        $("#date_scheduled").val(row_data.DATESCHED);
        $("#date_picked").val(row_data.DATEPICK);
        // $("#zone").val(row_data.ZON);


        $("#lname").val(row_data.LNAME);
        $("#phone").val(row_data.PHONE);
        $("#front_rear").val(row_data.LOCA);
        $("#house").val(row_data.HOUSENUM);
        $("#street").val(row_data.STREET);
        $("#side_street").val(row_data.SIDEST);
        $("#driver").val(row_data.DRIVER);
        $("#department").val(row_data.DEPARTMENT);
        // $("#department").val(row_data.EXPECTEDITEMS);
        // $("#department").val(row_data.ACTUALITEMS);
        $("#property_owner").val(row_data.PROPOWNER);
        $("#additional_details").val(row_data.ADDINFO);
        $("#request").val(row_data.ORIGIN);

        $(".exit").show();
        $("#create_edit").val("edit");
        $("#create_edit").attr("type", "submit");
        $("#delete").show();

        $("body").css("background-color", "#000");
        // $("body").css("background-color", "var(--active-bg-color)");
        $(".navbar").hide();
        $(".view").hide();
        $("body").append(row.getElement());

        //add export button if on export tab


        // $("body").css("background-color", "var(--active-bg-color)");
        // $(".tabulator-row").remove();
        // $(".tabulator-footer").hide();
        // $(".tabulator-table").append(row.getElement());


        // row.getElement().style.backgroundColor = "var(--active-bg-color)";
        // console.log(row.getElement());

    });



    // $(".output > tr").remove();
    // for (let i = 0; i < data.length; i++) {
    //     // console.log(data[i]);


    //     if (data[i].ZON == null) {
    //         data[i].ZON = "";
    //     } if (data[i].DATESCHED == null) {
    //         data[i].DATESCHED = "";
    //     } if (data[i].DATEPICK == null) {
    //         data[i].DATEPICK = "";
    //     } if (data[i].LNAME == null) {
    //         data[i].LNAME = "";
    //     } if (data[i].PHONE == null) {
    //         data[i].PHONE = "";
    //     } if (data[i].LOCA == null) {
    //         data[i].LOCA = "";
    //     } if (data[i].HOUSENUM == null) {
    //         data[i].HOUSENUM = "";
    //     } if (data[i].STREET == null) {
    //         data[i].STREET = "";
    //     } if (data[i].SIDEST == null) {
    //         data[i].SIDEST = "";
    //     } if (data[i].DRIVER == null) {
    //         data[i].DRIVER = "";
    //     } if (data[i].EXPECTEDITEMS == null) {
    //         data[i].EXPECTEDITEMS = "";
    //     } if (data[i].PROPOWNER == null) {
    //         data[i].PROPOWNER = "";
    //     } if (data[i].DEPARTMENT == null) {
    //         data[i].DEPARTMENT = "";
    //     } if (data[i].ADDINFO == null) {
    //         data[i].ADDINFO = "";
    //     }

    //     let output_string =
    //         "<tr class='" + data[i].ID + "'>" +
    //             "<td>" + data[i].DATESCHED + "</td>" +
    //             "<td>" + data[i].DATEPICK + "</td>" +
    //             "<td>" + data[i].DEPARTMENT + "</td>" +
    //             "<td>" + data[i].ZON + "</td>" +
    //             "<td>" + data[i].LNAME + "</td>" +
    //             "<td>" + data[i].PHONE + "</td>" +
    //             "<td>" + data[i].LOCA + "</td>" +
    //             "<td>" + data[i].HOUSENUM + "</td>" +
    //             "<td>" + data[i].STREET + "</td>" +
    //             "<td>" + data[i].SIDEST + "</td>" +
    //             "<td>" + data[i].DRIVER + "</td>" +
    //             "<td>" + data[i].EXPECTEDITEMS + "</td>" +
    //             "<td>" + data[i].PROPOWNER + "</td>" +
    //             "<td>" + data[i].ADDINFO + "</td>" +
    //         "</tr>"
    //     ;

    //     $(".output").append(output_string);

    //     if (i == 100) break;
    // }
}


function view() {

    request = {
        MAT: localStorage.getItem("mode")
    }

    $.post("/view", request, function(data, status) {
        output_to_html(data);
    });

    // // test code
    // $.getJSON("testdata_large.json", function(data) {
    //     output_to_html(data);
    // });
}

function zoneChange() {
    currentDate = new Date();
    startDate = new Date(currentDate.getFullYear(), 0, 1);
    var days = Math.floor((currentDate - startDate) /
        (24 * 60 * 60 * 1000));
          
    var weekNumber = Math.ceil(days / 7);
    
    var day_of_week = 
  
    // Display the calculated result       
    //alert("Week number of " + currentDate +" is :   " + weekNumber);
    request = {
        MAT: localStorage.getItem("mode"),
        ZON: $("#zoneExp").val(),
        //WEEKRANGE:  
    }

    $.post("/export", request, function(data, status) {
        // alert("post fired");
         console.log(data);

        output_to_html(data);
    }); 
}