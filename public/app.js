
$(document).ready(function() {
    
    $("#create").click(function() {
        request = {
            LNAME: $(".lname").val()
        }

        $.post("/create", request, function(data, status) {
            console.log("create request fired");
        });
    });

    $("#display").click(function() {
        // alert("clicked");
        $.post("/view", function(data, status) {
            // alert("post fired");
            // console.log(data);

            $(".output > tr").remove();
            for (let i = 0; i < data.length; i++) {
                // console.log(data[i]);

                if (data[i].LNAME == null) {
                    data[i].LNAME = "";
                } else if (data[i].PHONE == null) {
                    data[i].PHONE = "";
                } else if (data[i].HOUSE == null) {
                    data[i].HOUSE = "";
                } else if (data[i].STREET == null) {
                    data[i].STREET = "";
                } else if (data[i].DRIVER == null) {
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
    });


    // $.post('/jquery/submitData',   // url
    //    { myData: 'This is my data.' }, // data to be submit
    //    function(data, status, jqXHR) {// success callback
    //             $('p').append('status: ' + status + ', data: ' + data);
    //     })
});