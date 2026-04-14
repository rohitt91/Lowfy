const header = document.querySelector("header");

window.addEventListener("scroll", function(){
  header.classList.toggle("sticky",window.scrollY > 0);
})

/*counter*/


document.querySelectorAll(".count-percent").forEach(counter => {
   var count = 0;
   var max = counter.getAttribute("data-max");

   let timer = setInterval(()=> {
     count++;
     counter.innerText = count;

     if(count == max ) clearInterval(timer);

   },100)
})