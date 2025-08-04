

$(document).ready(function(){

    $(".menu_btn").on("click", function() {
        $("body").toggleClass("menu_show");
    });
    $(".menu_icon3").on("click", function() {
        $("body").removeClass("menu_show");
    });

    $(".testimonial_inner").slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        autoplay: true,
        autoplaySpeed: 1000,
        infinite: true,
        speed : 500
    });
});


setTimeout(function(){
    document.getElementById("loader_image").style.display = "none";
},1000);
