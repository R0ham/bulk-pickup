//- CLIENT-SIDE JAVASCRIPT -//

$(document).ready(function() {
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
        // $("#brush").css("background-color", "var(--brush-active-bg-color)");
    });

    let current_mode = localStorage.getItem("mode");
    if (current_mode == "trash") {
        activate_trash();
    } else if (current_mode == "brush") {
        activate_brush();
    } else {
        // activate_trash();
    }

    // Navbar Tabs //
    function reset_tabs() {
        $(".create").hide();
        $(".search").hide();
        // $("#search").val(""); //clears search bar
        $(".export").hide();
        $(".nav_buttons li").css("background-color", "#fff");
        $(".nav_buttons li").css("color", "var(--text-color)");
    }

    function activate_create() {
        reset_tabs();
        $(".create").show();
        $("#nav_create").css("background-color", "var(--active-bg-color)");
        $("#nav_create").css("color", "var(--active-text-color)");
        $(".output > tr").show();
        localStorage.setItem("tab", "create");
        view();
        // console.log(localStorage.getItem("tab"));
    }

    function activate_search() {
        reset_tabs();
        $(".search").show();
        $("#nav_search").css("background-color", "var(--active-bg-color)");
        $("#nav_search").css("color", "var(--active-text-color)");
        localStorage.setItem("tab", "search");
        view();
        // console.log(localStorage.getItem("tab"));
    }

    function activate_export() {
        reset_tabs();
        $(".export").show();
        $("#nav_export").css("background-color", "var(--active-bg-color)");
        $("#nav_export").css("color", "var(--active-text-color)");
        $(".output > tr").show();
        localStorage.setItem("tab", "export");
        zoneChange();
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
    var item_num = 0;
    $("#add_item").click(function() {
        if ($("#item_desc").val() != "") {
            let output_string =
                "<li id='item" + item_num + "'>" +
                    "<div class='input-group'>" +
                        "<button class='btn close_item' type='button'><span class='fa fa-times' id='" + item_num + "' onclick='del_item(" + item_num + ")'></span></button>" +
                        "<input type='text' class='form-control item' value='" + $("#item_desc").val() + "'>" +
                        "<input type='number' class='form-control item' min='1' value='1'>" +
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

    

    $(".close_item").click(function() {
        // $(this).css("background-color", "red");
        // alert("hi");

    });


    // $(".output > tr").remove();



    // Requests //

    view();

    //function to convert item list to string for table
    function stringifyItems(){
        item_list = document.getElementsByClassName("item");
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

        return items;
    }
    
    $("#create").click(function() {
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
        if(valid_input == true){
            item_desc = stringifyItems();
            let request = {
                MAT: localStorage.getItem("mode").toLowerCase(),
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
                DESC: item_desc,
                PROPOWNER: $("#property_owner").val().toLowerCase(),
                ADDINFO: $("#additional_details").val()
            }

            $.post("/create", request, function(data, status) {
                if(data["error"]){
                    alert("Request not created.");
                }
                console.log("create request fired");

            });
        }
    });

    // $("#display").click(function() {
    $("#create").click(function() {
        view();
        $("#item_list > li").remove();
            // alert("clicked");

    });

    let past_query = "";
    $("#search").keyup(function() {

        let query = $.trim($(this).val());
        if (past_query != query && query != "") {
            let request = {
                query: query
            }
            console.log(request);
            past_query = query;
    
            $.post("/search", request, function(data, status) {
                // console.log("SEARCH request fired");
    
                $(".output > tr").hide();
                if (data[0]) {
                    for (let i = 0; i < data.length; i++) {
                        console.log(data[i]);
                        // $("." + data[i].ref).css("background-color", "red");
                        $("." + data[i].ref).show();
                    }
                }
    
            });
        } else if (query == "") {
            $(".output > tr").show();
        }


    });


    $("#exportPDF").click(function() {
        //source: aspsnippets.com/Articles/Convert-Export-HTML-Table-to-PDF-file-using-JavaScript.aspx
        html2canvas(document.getElementById('exportTable'), {
            onrendered: function (canvas) {
                var data = canvas.toDataURL();
                var docDefinition = {
                    content: [{
                        image: data,
                        width: 500,
                        length: 500
                    }]
                };
                pdfMake.createPdf(docDefinition).download($("#zoneExp").val() + 'Requests.pdf');
            }
        });
    });

    



    // $.post('/jquery/submitData',   // url
    //    { myData: 'This is my data.' }, // data to be submit
    //    function(data, status, jqXHR) {// success callback
    //             $('p').append('status: ' + status + ', data: ' + data);
    //     })
});

//delete item
function del_item(num){
    document.getElementById("item"+num).remove();
    // alert("Item Removed");
}

// Request Function Definitions
function output_to_html(data) {
    $(".output > tr").remove();
    for (let i = 0; i < data.length; i++) {
        // console.log(data[i]);


        if (data[i].ZON == null) {
            data[i].ZON = "";
        } if (data[i].DATESCHED == null) {
            data[i].DATESCHED = "";
        } if (data[i].DATEPICK == null) {
            data[i].DATEPICK = "";
        } if (data[i].LNAME == null) {
            data[i].LNAME = "";
        } if (data[i].PHONE == null) {
            data[i].PHONE = "";
        } if (data[i].LOCA == null) {
            data[i].LOCA = "";
        } if (data[i].HOUSENUM == null) {
            data[i].HOUSENUM = "";
        } if (data[i].STREET == null) {
            data[i].STREET = "";
        } if (data[i].SIDEST == null) {
            data[i].SIDEST = "";
        } if (data[i].DRIVER == null) {
            data[i].DRIVER = "";
        } if (data[i].DESC == null) {
            data[i].DESC = "";
        } if (data[i].PROPOWNER == null) {
            data[i].PROPOWNER = "";
        } if (data[i].DEPARTMENT == null) {
            data[i].DEPARTMENT = "";
        } if (data[i].ADDINFO == null) {
            data[i].ADDINFO = "";
        }

        let output_string =
            "<tr class='" + data[i].ID + "'>" +
                "<td>" + data[i].DATESCHED + "</td>" +
                "<td>" + data[i].DATEPICK + "</td>" +
                "<td>" + data[i].DEPARTMENT + "</td>" +
                "<td>" + data[i].ZON + "</td>" +
                "<td>" + data[i].LNAME + "</td>" +
                "<td>" + data[i].PHONE + "</td>" +
                "<td>" + data[i].LOCA + "</td>" +
                "<td>" + data[i].HOUSENUM + "</td>" +
                "<td>" + data[i].STREET + "</td>" +
                "<td>" + data[i].SIDEST + "</td>" +
                "<td>" + data[i].DRIVER + "</td>" +
                "<td>" + data[i].DESC + "</td>" +
                "<td>" + data[i].PROPOWNER + "</td>" +
                "<td>" + data[i].ADDINFO + "</td>" +
            "</tr>"
        ;

        $(".output").append(output_string);

        if (i == 100) break;
    }
}


function view() {

    request = {
        MAT: localStorage.getItem("mode")
    }

    $.post("/view", request, function(data, status) {
        // alert("post fired");
        // console.log(data);

        output_to_html(data);
    });
}

function zoneChange() {
    
    request = {
        MAT: localStorage.getItem("mode"),
        ZON: $("#zoneExp").val()
    }

    $.post("/export", request, function(data, status) {
        // alert("post fired");
        // console.log(data);

        output_to_html(data);
    }); 
}