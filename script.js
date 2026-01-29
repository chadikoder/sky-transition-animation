var btn=document.querySelector(".btn-sun");
var img=document.querySelector(".img-sun");
var container=document.querySelector(".container");



img.addEventListener('click', function(){

if(img.classList.contains("img-sun")){


    img.src="images/moon.png";
    img.classList.remove("img-sun");
    container.classList.add("active");
    img.classList.add("img-moon");
}
else{

    container.classList.remove("active");
    img.src="images/sun.png";
    img.classList.remove("img-moon");
    img.classList.add("img-sun");
}


}
)