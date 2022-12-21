//- CLIENT-SIDE JAVASCRIPT -//

$(document).ready(function() {

    // add an input mask to make filling phone number easier to CREATE form
    $("#phone").inputmask("(999) 999-9999");

    // construct a blank table object using Tabulator package for eventual VIEW
    var table = new Tabulator(".view", {
        data: null,
        layout: "fitColumns",
        pagination: true,
        paginationSize: 25,
        paginationSizeSelector: [10, 25, 50, 100],
        paginationCounter: "rows",

        columns: [
            {title:"Date Received", field:"DATECALL", width:200},
            {
                title:"Request Details",
                columns:[
                    {title:"Last Name", field:"LNAME", width:200},
                    {title:"Phone Number", field:"PHONE", width:200},
                    {title:"House #", field:"HOUSENUM", width:150},
                    {title:"Street", field:"STREET"}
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

    // when a row is clicked, fill form with data, this becomes the EDIT page
    table.on("rowClick", function(e, row){
        var row_data = row.getData();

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
        $(".navbar").hide();
        $(".view_header").hide();
        $(".view").hide();

    });

    // NAVBAR //

    // reset any table filters
    function reset_filter() {
        $("#search_text").val(""); //clears search bar
        $("#zone_export").val("all");
        $("#date_scheduled_export").val("");

        if ($(".view").hasClass("tabulator")) {
            var table = Tabulator.findTable(".view")[0];
            table.clearSort();

            if ($("#incomplete_toggle").hasClass("active")) {
                table.setFilter("DATEPICK", "=", "");
                $("#view_status").text("Displaying all incomplete requests....");
            } else {
                table.clearFilter();
                $("#view_status").text("Displaying all requests....");
            }
        }
    }

    // mode toggle between trash and brush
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
    }

    function activate_brush() {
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

    // change navbar tab - between create, search, export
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
    }

    function activate_create() {
        reset_tabs();
        $(".create").show();
        $("#nav_create").css("background-color", "var(--active-bg-color)");
        $("#nav_create").css("color", "var(--active-text-color)");
        localStorage.setItem("tab", "create");
    }

    function activate_search() {
        reset_tabs();
        $(".search").show();
        $("#nav_search").css("background-color", "var(--active-bg-color)");
        $("#nav_search").css("color", "var(--active-text-color)");
        localStorage.setItem("tab", "search");
    }

    function activate_export() {        
        reset_tabs();
        $(".export").show();
        $("#nav_export").css("background-color", "var(--active-bg-color)");
        $("#nav_export").css("color", "var(--active-text-color)");
        localStorage.setItem("tab", "export");
    }

    $("#nav_create").click(function(){
        activate_create();
    });
    $("#nav_search").click(function(){
        activate_search();
    });
    $("#nav_export").click(function(){
        activate_export();
    });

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

    // -------------------------------------------------

    // function to convert item list to string for table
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

        return [expected, actual];
    }

    // function for exiting EDIT page
    $(".exit").click(function() {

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

    // CREATE and EDIT //
    $("#create_edit").click(function(event) {
        $(".is-invalid").removeClass("is-invalid");

        // INPUT VALIDATION //
        valid_input = true;
        let curr_year = new Date().getFullYear();

        //datecall
        var call_year = $("#date_call").val().split("-");
        if ($("#date_call").val() == "") {
            $("#date_call").addClass("is-invalid");
            valid_input = false;
        } else if (parseInt(call_year[0]) != curr_year) {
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
        for (var i = 0; i < name.length; i++) {
            if (name[i].toUpperCase() == name[i].toLowerCase() && name[i].codePointAt(0) < 127 && name[i] != "-" && name[i] != "'") {
                $("#lname").addClass("is-invalid");
                valid_input = false;
            }
        }
        
        //phone
        var phone = $("#phone").val();
        console.log(phone);
        for (var i = 0; i < phone.length; i++) {
            if (phone[i] == "_") {
                $("#phone").addClass("is-invalid");
                valid_input = false;
            }
        }

        //house
        var house = $.trim($("#house").val());
        if (house.length == 0) {
            $("#house").addClass("is-invalid");
            valid_input = false;
        }
        else {
            for (var i = 0; i < house.length; i++) {
                if(isNaN(house[i])){
                    $("#house").addClass("is-invalid");
                    valid_input = false;
                }
            }
        }

        //street
        var str = $.trim($("#street").val());
        if(str.length == 0){
            $("#street").addClass("is-invalid");
            valid_input = false;
        }


        // if input validation passes, construct data object
        // form data is cleaned up when possible: types and cases are cased and inputs are trimmed of extra spaces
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

            // if CREATE request
            if ($("#create_edit").val() == "create") {
                
                $.post("/create", request, function(data, status) {
                    if(data["error"]){
                        alert("Request not created.");
                    }
                    view();
                });
    
            // if EDIT request
            } else if ($("#create_edit").val() == "edit") {
                $.post("/edit", request, function(data, status) {
                    if(data["error"]){
                        alert("Request not edited.");
                    }
                });
            }

        // if input validation fails, prevent form submit
        } else {
            event.preventDefault();
        }

    });

    // DELETE //
    $("#delete").click(function() {
        let request = {
            ID: parseInt($("#id").val())
        }
        $.post("/delete", request, function(data, status) {
        
        });

    });

    // SEARCH //
    // pressing enter key from search box will trigger search
    $("#search_text").keypress(function(e) {
        if (e.which == 13) {
            $("#search").click();
        }
    });

    // upon search button click, send query to backend, receive response and find matching results from the table
    $("#search").click(function() {
        var table = Tabulator.findTable(".view")[0];
        let query = $.trim($("#search_text").val());
        if (query != "") {
            let request = {
                MAT: localStorage.getItem("mode"),
                query: query
            }
    
            $.post("/search", request, function(data, status) {
                var matching_rows = [];
                for (let i = 0; i < data.length; i++) {
                    matching_rows.push(parseInt(data[i].ref));
                }

                if (matching_rows.length) {
                    $("#view_status").text("Found " + matching_rows.length + " result(s) for " + query);
                    table.setFilter("ID", "in", matching_rows);
                } else {
                    reset_filter();
                    $("#view_status").text("No results found for " + query + ". Restoring table....");
                }
            });
        } else if (query == "") {
            reset_filter();
        }

    });
    
    // EXPORT //
    // filter table based on selected zone, date on EXPORT page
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
                ]);
                break;

            // show all matching date requests
            case (zone == "all" && date != ""):
                $("#view_status").text("Filtering for scheduled date " + date + "...");
                table.addFilter([
                    {field:"DATESCHED", type:"=", value:date},
                ]);
                break;

            // show all matching zone and date requests
            case (zone != "all" && date != ""):
                $("#view_status").text("Filtering for zone " + zone + " with scheduled date " + date + "...");
                table.addFilter([
                    {field:"ZON", type:"=", value:zone},
                    {field:"DATESCHED", type:"=", value:date},
                ]);
                break;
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

    var options = {
        margin: 0.5,
        filename: "myfile.pdf",
        image: { type: "jpeg", quality: 1 },
        html2canvas: { scale: 1.5 },
        pagebreak: { before: ".page_break" },
        jsPDF: { unit: "in", format: "letter", putOnlyUsedFonts: true, orientation: "portrait" },

        // image:        { type: 'jpeg', quality: 0.8 },
        // html2canvas:  { dpi: 96, letterRendering: true },
        // jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    // on click, export results to a PDF
    $("#export_PDF").click(function() {
        
        var all_elements = document.createElement("div");
        var page_break = document.createElement("div");
        page_break.classList.add("page_break");

        var table = Tabulator.findTable(".view")[0];
        var rows = table.getRows("active");

        // console.log(rows);
        for (var i = 0; i < rows.length; i++) {
            // var rdata = rows[i].getData();

            // $("#" + rdata.ID).click();
            var row_element = rows[i].getElement();
            // console.log(row_element);

            // document.getElement(row_element).click();
            $(row_element).click();
            $("#create_edit").hide();
            $("#delete").hide();
            // $(".create input").attr("readonly", true).removeClass("form-control").addClass("form-control-plaintext");

            let element = document.getElementsByClassName("create")[0];
            // element.removeChild(element.lastElementChild);
            // element.removeChild(element.lastChild);
            all_elements.appendChild(element.cloneNode(true));
            all_elements.appendChild(page_break.cloneNode(true));
            // console.log(page_break);

            $(".exit").click();

            // $(".create").hide();

            // console.log(row_data);
            // rows[i].click();
        }    

        html2pdf().from(all_elements).set(options).save();

    });

    // VIEW //
    // on click of "incomplete_toggle" button, add a class "active" to the button
    $("#incomplete_toggle").click(function() {
        $("#incomplete_toggle").toggleClass("active");

        reset_filter();
    });

    // helper function for VIEW
    function output_to_html(data) {
        reset_filter();

        // update VIEW table with data
        var table = Tabulator.findTable(".view")[0];
        table.replaceData(data);

    }

    // send trash or brush to backend, receive data object, and update VIEW
    function view() {
        request = {
            MAT: localStorage.getItem("mode")
        }

        $.post("/view", request, function(data, status) {
            output_to_html(data);
        });

        // fill with static test data
        $.getJSON("testdata_large.json", function(data) {
            output_to_html(data);
        });
    }

});
