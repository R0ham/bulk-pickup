//- CLIENT-SIDE JAVASCRIPT -//

$(document).ready(function() {

    // add an input mask to make filling phone number easier
    $("#phone").inputmask("(999) 999-9999");

    var table = new Tabulator(".view", {
        // height: 1000, // set height of table (in CSS or here), this enables the Virtual DOM and improves render speed dramatically (can be any valid css height value)
        data: null,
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
            {title:"Date Received", field:"DATECALL", width:200},
            {
                title:"Request Details",
                columns:[
                    {title:"Last Name", field:"LNAME", width:200},
                    {title:"Phone Number", field:"PHONE", width:200},
                    {title:"House #", field:"HOUSENUM", width:150},
                    {title:"Street", field:"STREET"}
                    // {title:"Items", field:"EXPECTEDITEMS", formatter:"textarea"}
                ],
            },
            {
                title:"Scheduling",
                columns:[
                    {title:"Date Scheduled", field:"DATESCHED", width:200},
                    {title:"Zone", field:"ZON", width:100},
                    {title:"Driver", field:"DRIVER", width:200},
                ],
            },
            {title:"Date Picked Up", field:"DATEPICK", width:200},
        ],

    });

    // EDIT
    table.on("rowClick", function(e, row){
        var row_data = row.getData();
        // console.log(row_data);

        $("#id").val(row_data.ID);

        $("#date_call").val(row_data.DATECALL);
        $("#date_scheduled").val(row_data.DATESCHED);
        $("#date_picked").val(row_data.DATEPICK);
        $("#zone").val(row_data.ZON);
        $("#lname").val(row_data.LNAME);
        $("#phone").val(row_data.PHONE);
        $("#front_rear").val(row_data.LOCA);
        $("#house").val(row_data.HOUSENUM);
        $("#street").val(row_data.STREET);
        $("#side_street").val(row_data.SIDEST);
        $("#driver").val(row_data.DRIVER);
        $("#department").val(row_data.DEPARTMENT);
        $("#property_owner").val(row_data.PROPOWNER);
        $("#additional_details").val(row_data.ADDINFO);
        $("#origin").val(row_data.ORIGIN);

        if (row_data.EXPECTEDITEMS) {
            if (row_data.EXPECTEDITEMS[0] == "[") {
                let expected_arr = JSON.parse(row_data.EXPECTEDITEMS);
                let actual_arr = JSON.parse(row_data.ACTUALITEMS);

                if (expected_arr.length == 7) {
                    $("#mattress_expect").val(expected_arr[0]);
                    $("#mattress_actual").val(actual_arr[0]);
        
                    $("#tire_expect").val(expected_arr[1]);
                    $("#tire_actual").val(actual_arr[1]);
        
                    $("#rim_expect").val(expected_arr[2]);
                    $("#rim_actual").val(actual_arr[2]);
        
                    $("#smallfurn_expect").val(expected_arr[3]);
                    $("#smallfurn_actual").val(actual_arr[3]);
        
                    $("#largefurn_expect").val(expected_arr[4]);
                    $("#largefurn_actual").val(actual_arr[4]);
        
                    $("#other_expect").val(expected_arr[5]);
                    $("#other_actual").val(actual_arr[5]);
        
                    $("#haul_expect").val(expected_arr[6]);
                    $("#haul_actual").val(actual_arr[6]);
                }
            }
        }

        


        // console.log(JSON.parse(row_data.EXPECTEDITEMS));
        // console.log(JSON.parse(row_data.ACTUALITEMS));


        // EDIT page styling
        $(".exit").show();
        $(".create").show();
        $("#create_edit").val("edit");
        $("#create_edit").attr("type", "submit");
        $("#delete").show();

        $(".search").hide();
        $(".export").hide();

        $(".is-invalid").removeClass("is-invalid");
        $("body").css("background-color", "var(--accent-color)");
        // $("body").css("background-color", "var(--active-bg-color)");
        $(".navbar").hide();
        $(".view_header").hide();
        $(".view").hide();
        // $("body").append(row.getElement());

        //add export button if on export tab


        // $("body").css("background-color", "var(--active-bg-color)");
        // $(".tabulator-row").remove();
        // $(".tabulator-footer").hide();
        // $(".tabulator-table").append(row.getElement());


        // row.getElement().style.backgroundColor = "var(--active-bg-color)";
        // console.log(row.getElement());

    });

    function reset_filter() {
        $("#search_text").val(""); //clears search bar
        $("#zone_export").val("all");
        $("#date_scheduled_export").val("");

        if ($(".view").hasClass("tabulator")) {
            var table = Tabulator.findTable(".view")[0];
            table.clearHeaderFilter();

            if ($("#incomplete_toggle").hasClass("active")) {
                table.setFilter("DATEPICK", "=", "");
                $("#view_status").text("Displaying all incomplete requests....");
            } else {
                table.clearFilter();
                $("#view_status").text("Displaying all requests....");
            }

        // $("#incomplete_toggle").toggleClass("active");


        }
    }

    // Navbar Toggle //

    function activate_trash() {
        $(":root").css("--bg-color", "var(--trash-bg-color)");
        $(":root").css("--text-color", "var(--trash-text-color)");
        $(":root").css("--active-bg-color", "var(--trash-active-bg-color)");
        $(":root").css("--active-text-color", "var(--trash-active-text-color)");
        $("#trash").attr("checked", true);
        $("#dept_sanit").attr("selected", true);
        $("#dept_street").attr("selected", false);
        reset_filter();
        localStorage.setItem("mode", "trash");
        view();
        // if (localStorage.getItem("tab") == "export") {
        //     zoneChange();
        // }
        // else {
        //     view();
        // }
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
        reset_filter();
        localStorage.setItem("mode", "brush");
        view();
        // if(localStorage.getItem("tab") == "export"){
        //     zoneChange();
        // }
        // else{
        //     view();
        // }
        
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
        $("#create_edit").val("create");
        $("#create_edit").attr("type", "reset");
        $(".search").hide();
        $("#search_text").val(""); //clears search bar
        $(".export").hide();
        $(".nav_buttons li").css("background-color", "#fff");
        $(".nav_buttons li").css("color", "var(--text-color)");
        $(".exit").hide();
        $("#delete").hide();
        // reset_filter();
    }

    function activate_create() {
        reset_tabs();
        $(".create").show();
        $("#nav_create").css("background-color", "var(--active-bg-color)");
        $("#nav_create").css("color", "var(--active-text-color)");
        // $(".output > tr").show();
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
        // $(".output > tr").show();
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
    

    // $(".close_item").click(function() {
        // $(this).css("background-color", "red");
        // alert("hi");

    // });


    // $(".output > tr").remove();



    // Requests //


    //function to convert item list to string for table
    function stringify_items(){
        
        item_list = document.getElementsByClassName("item");

        mattress_expact = [$("#mattress_expect").val(), $("#mattress_actual").val()];
        tire_expact = [$("#tire_expect").val(), $("#tire_actual").val()];
        tirerim_expact = [$("#rim_expect").val(), $("#rim_actual").val()];
        smallfurn_expact = [$("#smallfurn_expect").val(), $("#smallfurn_actual").val()];
        largefurn_expact = [$("#largefurn_expect").val(), $("#largefurn_actual").val()];
        other_expact = [$("#other_expect").val(), $("#other_actual").val()];
        haul_expact = [$("#haul_expect").val(), $("#haul_actual").val()];
        
        expected = "[" + mattress_expact[0] + ", " + tire_expact[0] + ", " + tirerim_expact[0] + ", " + smallfurn_expact[0] + ", " + largefurn_expact[0] + ", " + other_expact[0] + ", " + haul_expact[0] + "]";
        actual = "[" + mattress_expact[1] + ", " + tire_expact[1] + ", " + tirerim_expact[1] + ", " + smallfurn_expact[1] + ", " + largefurn_expact[1] + ", " + other_expact[1] + ", " + haul_expact[1] + "]";

        // if ($("#property_owner").val() == "owner") {
        //     items = [haul_expact[0], haul_expact[1]]
        // } else if ($("#property_owner").val() == "tenant") {
        //     items = [[mattress_expact[0], mattress_expact[1]], 
        //     [tire_expact[0], tire_expact[1]],
        //     [tirerim_expact[0], tirerim_expact[1]],
        //     [smallfurn_expact[0], smallfurn_expact[1]],
        //     [largefurn_expact[0], largefurn_expact[1]]]
        // } else if ($("#property_owner").val() == "") {
        //     items = [
        //         [mattress_expact[0], mattress_expact[1]], 
        //         [tire_expact[0], tire_expact[1]],
        //         [tirerim_expact[0], tirerim_expact[1]],
        //         [smallfurn_expact[0], smallfurn_expact[1]],
        //         [largefurn_expact[0], largefurn_expact[1]],
        //         [haul_expact[0], haul_expact[1]]
        //     ]
        // }
        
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
        // console.log(items);
        return [expected, actual];
    }
    
    // $("#property_owner").change(function() {
    //     switch ($(this).val()) {
    //         case 'owner':
    //             //disable everything except hauls
    //             $(".tenant_items").hide()
    //             $(".owner_hauls").show()
    //             break;
    //         case 'tenant':
    //             //disable hauls
    //             $(".tenant_items").show()
    //             $(".owner_hauls").hide()
    //             break;
    //         case '':
    //             //enable all
    //             $(".tenant_items").show()
    //             $(".owner_hauls").show()
    //             break;
    //     }
            
    // })

    $(".exit").click(function() {
        // location.reload();

        $(".exit").hide();
        $(".create")[0].reset();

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

        $("body").css("background-color", "var(--bg-color)");
        $(".navbar").show();
        $(".view_header").show();
        $(".view").show();
    });

    $("#create_edit").click(function(event) {
        // $(".tenant_items").show();
        // $(".owner_hauls").show();

        $(".is-invalid").removeClass("is-invalid");

        //INPUT VALIDATION
        valid_input = true;

        let curr_year = new Date().getFullYear();

        //datecall
        var call_year = $("#date_call").val().split("-");
        if ($("#date_call").val() == "") {
            // alert("Please fill in 'Date Received'");
            $("#date_call").addClass("is-invalid");
            valid_input = false;
        } else if (parseInt(call_year[0]) != curr_year) {
            // alert("Invalid 'Date Received'");
            $("#date_call").addClass("is-invalid");
            valid_input = false;
        }

        //datepicked
        var pick_year = $("#date_picked").val().split("-");
        if (new Date($("#date_picked").val()) > new Date()) {
            $("#date_picked").addClass("is-invalid");
            valid_input = false;
        } else if (parseInt(pick_year[0]) != curr_year && pick_year != "") {
            $("#date_picked").addClass("is-invalid");
            valid_input = false;
        }

        //name
        let name = $.trim($("#lname").val());
        // if (name == "") {
        //     // alert("Please fill in 'Name' or enter 'None'");
        //     $("#lname").addClass("is-invalid");
        //     valid_input = false;
        // }
        // else {
            for (var i = 0; i < name.length; i++) {
                if (name[i].toUpperCase() == name[i].toLowerCase() && name[i].codePointAt(0) < 127 && name[i] != "-" && name[i] != "'") {
                    // alert(name[i]);
                    $("#lname").addClass("is-invalid");
                    valid_input = false;
                    // alert("Invalid 'Name'");
                    // i = name.length;
                }
            }
        // }

        
        //phone
        var phone = $("#phone").val();
        console.log(phone);
        for (var i = 0; i < phone.length; i++) {
            if (phone[i] == "_") {
                // alert("Invalid 'Phone Number' (do not include '-')");
                $("#phone").addClass("is-invalid");
                valid_input = false;
                // i = phone.length;
            }
        }

        //house
        var house = $.trim($("#house").val());
        if (house.length == 0) {
            // alert("Please enter a valid 'House Number'");
            $("#house").addClass("is-invalid");
            valid_input = false;
        }
        else {
            for (var i = 0; i < house.length; i++) {
                if(isNaN(house[i])){
                    // alert("Invalid 'House Number' must be numberical");
                    $("#house").addClass("is-invalid");
                    valid_input = false;
                    // i = house.length;
                }
            }
        }

        //street
        var str = $.trim($("#street").val());
        if(str.length == 0){
            // alert("Please enter a valid 'Street Name'");
            $("#street").addClass("is-invalid");
            valid_input = false;
        }


        if (valid_input == true) {
            let [expected_items, actual_items] = stringify_items();
            
            let request = {
                MAT: localStorage.getItem("mode").toLowerCase(),
                ID: parseInt($("#id").val()), //for edit
                DATECALL: $("#date_call").val(),
                DATESCHED: $("#date_scheduled").val(),
                DATEPICK: $("#date_picked").val(),
                ZON: $("#zone").val(),
                LNAME: $.trim($("#lname").val().toLowerCase()),
                PHONE: $("#phone").val(),
                LOCA: $("#front_rear").val().toLowerCase(),
                HOUSENUM: $.trim($("#house").val()),
                STREET: $.trim($("#street").val().toLowerCase()),
                SIDEST: $.trim($("#side_street").val().toLowerCase()),
                DRIVER: $.trim($("#driver").val().toLowerCase()),
                DEPARTMENT: $("#department").val().toLowerCase(),
                EXPECTEDITEMS: expected_items,
                ACTUALITEMS: actual_items,
                PROPOWNER: $("#property_owner").val().toLowerCase(),
                ADDINFO: $.trim($("#additional_details").val()),
                ORIGIN: $("#origin").val()
            }

            if ($("#create_edit").val() == "create") {
                
                $.post("/create", request, function(data, status) {
                    // console.log("create request fired");
                    if(data["error"]){
                        alert("Request not created.");
                    }
                    view();
                });
    
                // $("#item_list > li").remove();
            } else if ($("#create_edit").val() == "edit") {
                $.post("/edit", request, function(data, status) {
                    if(data["error"]){
                        alert("Request not edited.");
                    }
                    // console.log("create request fired");
                });
            }

        } else {
            event.preventDefault();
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


    $("#search_text").keypress(function(e) {
        if (e.which == 13) { // on enter key, trigger a click event
            $("#search").click();
        }
    });

    // let past_query = "";
    $("#search").click(function() {

        var table = Tabulator.findTable(".view")[0];
        let query = $.trim($("#search_text").val());
        if (query != "") {
            let request = {
                MAT: localStorage.getItem("mode"),
                query: query
            }
            console.log(query);
            // past_query = query;
    
            $.post("/search", request, function(data, status) {
                // console.log(data);

                var matching_rows = [];
                for (let i = 0; i < data.length; i++) {
                    matching_rows.push(parseInt(data[i].ref));
                }
                console.log(matching_rows);

                if (matching_rows.length) {
                    $("#view_status").text("Found " + matching_rows.length + " result(s) for " + query);
                    table.setFilter("ID", "in", matching_rows);
                } else {
                    // $("#view_status").text("No results found for " + query + ". Displaying all requests....");
                    // table.clearFilter();
                    reset_filter();
                    $("#view_status").text("No results found for " + query + ". Restoring table....");
                }

            });
        } else if (query == "") {
            // $("#view_status").text("Displaying all requests....");
            // table.clearFilter();
            reset_filter();
        }

    });
    


    // $("#exportPDF").click(function() {
    //     //source: aspsnippets.com/Articles/Convert-Export-HTML-Table-to-PDF-file-using-JavaScript.aspx
    //     var expTable = document.getElementsByClassName('view')[0];
    //     var expRows = document.getElementsByClassName('tabulator-row');
        
        
    //     var export_num = $('#export-num').val();
        
    //     var table = Tabulator.findTable(".view")[0];
    //     var rows = table.getRows();
    //     if(export_num > rows.length){
    //         alert("Select a number to export less than the number of available requests.");
    //     }
    //     else{
    //         for(var i = 0; i < export_num; i++){
    //             var row_data = rows[i].getData();
    //             //var row_data = row.getData();
    //             //console.log(row_data);

    //             $("#id").val(row_data.ID);

    //             $("#date_call").val(row_data.DATECALL);
    //             $("#date_scheduled").val(row_data.DATESCHED);
    //             $("#date_picked").val(row_data.DATEPICK);
    //             // $("#zone").val(row_data.ZON);


    //             $("#lname").val(row_data.LNAME);
    //             $("#phone").val(row_data.PHONE);
    //             $("#front_rear").val(row_data.LOCA);
    //             $("#house").val(row_data.HOUSENUM);
    //             $("#street").val(row_data.STREET);
    //             $("#side_street").val(row_data.SIDEST);
    //             $("#driver").val(row_data.DRIVER);
    //             $("#department").val(row_data.DEPARTMENT);
    //             // $("#department").val(row_data.EXPECTEDITEMS);
    //             // $("#department").val(row_data.ACTUALITEMS);
    //             $("#property_owner").val(row_data.PROPOWNER);
    //             $("#additional_details").val(row_data.ADDINFO);
    //             $("#origin").val(row_data.ORIGIN);
            
    //             $(".create").show();
    //             let exportPDF = document.getElementsByClassName('create')[0];
    //             //exportPDF.onclick = (e) => 
    //             html2pdf(exportPDF);
    //             //i = rows.length;
    //             //location.reload();
    //         }
    //         $(".create").hide();
    //     }
    //     //location.reload();
        
         
       
    
    // });


    $("#export_PDF").click(function() {
        //source: aspsnippets.com/Articles/Convert-Export-HTML-Table-to-PDF-file-using-JavaScript.aspx
        
        var table = Tabulator.findTable(".view")[0];
        var rows = table.getRows("active");

        console.log(rows);
        for (var i = 0; i < rows.length; i++) {
            // var rdata = rows[i].getData();

            // $("#" + rdata.ID).click();
            var row_element = rows[i].getElement();
            console.log(row_element);

            // document.getElement(row_element).click();
            $(row_element).click();

            let exportPDF = document.getElementsByClassName("create")[0];
            html2pdf(exportPDF);
            // $(".create").hide();

            // console.log(row_data);
            // rows[i].click();
        }


        // table.download("pdf", "data.pdf");

            // for(var i = 0; i < rows.length; i++){
            //     var row_data = rows[i].getData();
            //     //var row_data = row.getData();
            //     //console.log(row_data);

            //     $("#id").val(row_data.ID);

            //     $("#date_call").val(row_data.DATECALL);
            //     $("#date_scheduled").val(row_data.DATESCHED);
            //     $("#date_picked").val(row_data.DATEPICK);
            //     // $("#zone").val(row_data.ZON);


            //     $("#lname").val(row_data.LNAME);
            //     $("#phone").val(row_data.PHONE);
            //     $("#front_rear").val(row_data.LOCA);
            //     $("#house").val(row_data.HOUSENUM);
            //     $("#street").val(row_data.STREET);
            //     $("#side_street").val(row_data.SIDEST);
            //     $("#driver").val(row_data.DRIVER);
            //     $("#department").val(row_data.DEPARTMENT);
            //     // $("#department").val(row_data.EXPECTEDITEMS);
            //     // $("#department").val(row_data.ACTUALITEMS);
            //     $("#property_owner").val(row_data.PROPOWNER);
            //     $("#additional_details").val(row_data.ADDINFO);
            //     $("#origin").val(row_data.ORIGIN);
            
            //     $(".create").show();
            //     let exportPDF = document.getElementsByClassName('create')[0];
            //     //exportPDF.onclick = (e) => 
            //     html2pdf(exportPDF);
            //     //i = rows.length;
            //     //location.reload();
            // }
            // $(".create").hide();
        //location.reload();
        
         
       
    
    });

    $("#zone_export, #date_scheduled_export").change(function() {
        var table = Tabulator.findTable(".view")[0];

        let zone = $("#zone_export").val();
        let date = $("#date_scheduled_export").val();

        switch (true) {
            // show all requests
            case (zone == "all" && date == ""):
                reset_filter();
                break;
            // show all matching zone requests
            case (zone != "all" && date == ""):
                $("#view_status").text("Filtering for zone " + zone + "...");
                table.addFilter([
                    {field:"ZON", type:"=", value:zone},
                    // {field:"DATEPICK", type:"=", value:""},
                ]);
                break;
            // show all matching date requests
            case (zone == "all" && date != ""):
                $("#view_status").text("Filtering for scheduled date " + date + "...");
                table.addFilter([
                    {field:"DATESCHED", type:"=", value:date},
                    // {field:"DATEPICK", type:"=", value:""},
                ]);
                break;
            // show all matching zone and date requests
            case (zone != "all" && date != ""):
                $("#view_status").text("Filtering for zone " + zone + " with scheduled date " + date + "...");
                table.addFilter([
                    {field:"ZON", type:"=", value:zone},
                    {field:"DATESCHED", type:"=", value:date},
                    // {field:"DATEPICK", type:"=", value:""},
                ]);
                break;
            // show all requests
            // default:
                // reset_filter();
                // table.setFilter([
                //     {field:"DATEPICK", type:"=", value:""},
                // ]);

        }
    });


    $("#incomplete_toggle").click(function() {
        $("#incomplete_toggle").toggleClass("active");

        reset_filter();
    });


    function output_to_html(data) {

        // $("#view_status").text("Displaying all requests....");
        reset_filter();

        // update data
        var table = Tabulator.findTable(".view")[0];
        table.replaceData(data);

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

});

// //delete item
// function del_item(num){
//     document.getElementById("item"+num).remove();
//     // alert("Item Removed");
// }

// Request Function Definitions



// function zoneChange() {
//     currentDate = new Date();
//     startDate = new Date(currentDate.getFullYear(), 0, 1);
//     var days = Math.floor((currentDate - startDate) /
//         (24 * 60 * 60 * 1000));
          
//     var weekNumber = Math.ceil(days / 7);
    
//     // var day_of_week = 
  
//     // Display the calculated result       
//     //alert("Week number of " + currentDate +" is :   " + weekNumber);
//     request = {
//         MAT: localStorage.getItem("mode"),
//         ZON: $("#zoneExp").val()
//         //WEEKRANGE:  
//     }

//     $.post("/export", request, function(data, status) {
//         // alert("post fired");
//         console.log(data);

//         output_to_html(data);
//     }); 
// }