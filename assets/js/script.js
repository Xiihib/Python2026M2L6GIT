$(document).ready(function() {
    $("#colorBtn").click(function() {
        $("#myList li").css("color", "red");
    });
});


$(document).ready(function() {
    $("#toggleBtn").click(function() {
        $("#myList").toggle();

        if ($(this).text() === "Ocultar lista") {
            $(this).text("Mostrar lista");
        } else {
            $(this).text("Ocultar lista");
        }
    });
});


$(document).ready(function() 
    {  $("#myList").append("<li>Item 4</li>");
});




