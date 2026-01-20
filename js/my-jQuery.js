$(document).ready(function () {
  console.log("Document is ready!");
  // $("p").click(); //clicked p
  //   $("p").click(function () {
  //     console.log("Paragraph clicked!", this);
  //     //   $("p").hide();
  //     // $(this).hide();
  //   });

  //   $("p").click();
  //   $("#second").click();
  //   $(".second").click();
  //   $("*").click(); //clicks on all the elements
  // $("p.odd").click(); //clicks on odd class paragraphs
  //   $("p:first").click(); //clicks on first paragraph

  $("p").on({
    mouseenter: function () {
      console.log("Mouse entered paragraph!", this);
    },
    mouseleave: function () {
      console.log("Mouse left paragraph!", this);
    },
    click: function () {
      console.log("Paragraph clicked using on method!", this);
    },
  });
  //   $("#txt").hide(1000, function () {
  //     console.log("Hidden!");
  //   });
  $("#toggle").on("click", function () {
    $("#txt").toggle(1000);
    // fadeIn
    // fadeOut
    // hide
    // show
    // fadeToggle
    // slideUp
    // slideDown
    // slideToggle
  });
  $("#txt").animate(
    { opacity: 0.5, height: "150px", width: "150px" },
    6000,
    function () {
      console.log("Animation complete!");
    },
  );
  //   $("#txt").text();
  //   $("#txt").text("This is now text");
});
