
$(document).ready(function() {
    

    $("#display").click(function() {
        $.post("/view", function(data, status) {
            console.log(data);
        });
    });


    // $("button").click(function(){
    //   $.get("demo_test.asp", function(data, status){
    //     alert("Data: " + data + "\nStatus: " + status);
    //   });
    // });


    // $("button").click(function(){
    //     $.post("demo_test.asp", function(data, status){
    //       alert("Data: " + data + "\nStatus: " + status);
    //     });
    //   });
});