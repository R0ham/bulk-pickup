//- CLIENT-SIDE JAVASCRIPT -//

$(document).ready(function() {

    // Function Definitions //
    function view() {
        $.post("/view", function(data, status) {
            // alert("post fired");
            // console.log(data);

            $(".output > tr").remove();
            for (let i = 0; i < data.length; i++) {
                // console.log(data[i]);

                if (data[i].LNAME == null) {
                    data[i].LNAME = "";
                } if (data[i].PHONE == null) {
                    data[i].PHONE = "";
                } if (data[i].HOUSE == null) {
                    data[i].HOUSE = "";
                } if (data[i].STREET == null) {
                    data[i].STREET = "";
                } if (data[i].DRIVER == null) {
                    data[i].DRIVER = "";
                }

                let output_string =
                    "<tr>" +
                        "<td>" + data[i].LNAME + "</td>" +
                        "<td>" + data[i].PHONE + "</td>" +
                        "<td>" + data[i].HOUSE + "</td>" +
                        "<td>" + data[i].STREET + "</td>" +
                        "<td>" + data[i].DRIVER + "</td>" +
                    "</tr>"
                ;

                $(".output").append(output_string);

                if (i == 100) break;
            }

        });
    }


    // Navbar Toggle //
    $("#trash").click(function() {
        $(":root").css("--bg-color", "var(--trash-bg-color)");
        $(":root").css("--text-color", "var(--trash-text-color)");
    });
    $("#brush").click(function() {
        $(":root").css("--bg-color", "var(--brush-bg-color)");
        $(":root").css("--text-color", "var(--brush-text-color)");
        // $("#brush").css("background-color", "var(--brush-active-bg-color)");
    });

    $(".search").hide();
    $(".export").hide();

    // Navbar Tabs //
    $("#nav_create").click(function(){
        $(".create").show();
        $(".search").hide();
        $(".export").hide();
    });
    $("#nav_search").click(function(){
        $(".create").hide();
        $(".search").show();
        $(".export").hide();
    });
    $("#nav_export").click(function(){
        $(".create").hide();
        $(".search").hide();
        $(".export").show();
    });

    // Requests //
    view();
    
    $("#create").click(function() {
        request = {
            STREET: $("#street").val(),
            HOUSE: $("#house").val(),
            LNAME: $("#lname").val(),
            DATECALL: $("#date_call").val(),
            PHONE: $("#phone").val()
        }

        $.post("/create", request, function(data, status) {
            console.log("create request fired");
        });
    });

    // $("#display").click(function() {
    $("#create").click(function() {
        view();
            // alert("clicked");

    });


    // $.post('/jquery/submitData',   // url
    //    { myData: 'This is my data.' }, // data to be submit
    //    function(data, status, jqXHR) {// success callback
    //             $('p').append('status: ' + status + ', data: ' + data);
    //     })
});