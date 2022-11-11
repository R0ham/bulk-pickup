
$(document).ready(function(){
    $.get("/view", function(data, status){
        alert("Data: " + data + "\nStatus: " + status);
    });

    


    // $("button").click(function(){
    //   $.get("demo_test.asp", function(data, status){
    //     alert("Data: " + data + "\nStatus: " + status);
    //   });
    // });
});