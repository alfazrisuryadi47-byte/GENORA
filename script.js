window.addEventListener("scroll",function(){

const header=document.querySelector("header");

header.style.background=window.scrollY>100
?"rgba(11,61,46,.95)"
:"rgba(0,0,0,.45)";

});
window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").classList.add("hide");

},1800);

});
const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

const update=()=>{

const target=+counter.getAttribute("data-target");

const c=+counter.innerText;

const increment=target/100;

if(c<target){

counter.innerText=Math.ceil(c+increment);

setTimeout(update,20);

}else{

counter.innerText=target+"+";

}

}

update();

});