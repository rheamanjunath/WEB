$(document).ready(function () {
    console.log("Website Loaded Successfully!");

    $("nav a").click(function () {
        $(this).css("color", "lightgreen");
    });
});
