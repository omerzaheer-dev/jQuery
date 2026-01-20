$(document).ready(function () {
  //   $("body").html("<h1>Hello, jQuery!</h1>");

  a = $("#ta").val(); //se val of text area to
  $("#ta").val("setted to this"); //set bvalue of text area
  console.log("a", a);
  $("#txt").text("Hello, jQuery!"); //sets the text of div with id txt
  //   $("#txt").empty(); //empties the div with id txt
  $("#txt").addClass("myClass"); //adds class myClass to div with id txt
  $("#txt").removeClass("myClass");
  //   $("#txt").css("color", "blue"); //sets css color property to blue
  //   $("#txt").css("color"); //to see value of css property
  $("#txt").css({ color: "red", backgroundColor: "yellow" }); //sets multiple css properties

  //req
  //   $.get("", function (data, status) {
  //     console.log(data);
  //   });
  //   $.post("", { name: "John", age: 30 }, function (data, status) {
  //     console.log(data,status);
  //   });
});
