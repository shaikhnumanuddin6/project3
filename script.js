<script src="https://cdn.jsdelivr.net/npm/chart.js">
    // ==============================
// NOVA ADMIN DASHBOARD
// script.js
// ==============================

// Theme Toggle
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.innerHTML = "<i class='bx bx-sun'></i>";
        localStorage.setItem("theme","dark");
    }else{
        themeBtn.innerHTML = "<i class='bx bx-moon'></i>";
        localStorage.setItem("theme","light");
    }

});

// Load Theme

window.onload = function(){

    if(localStorage.getItem("theme") === "dark"){

        document.body.classList.add("dark");
        themeBtn.innerHTML="<i class='bx bx-sun'></i>";

    }

}

// ==============================
// Counter Animation
// ==============================

const counters = document.querySelectorAll(".card h1");

counters.forEach(counter=>{

let target = counter.innerText.replace(/[^0-9]/g,'');

let count = 0;

let speed = target/100;

function update(){

count += speed;

if(count < target){

counter.innerText = Math.floor(count);

requestAnimationFrame(update);

}else{

counter.innerText = counter.dataset.original || counter.innerText;

}

}

counter.dataset.original = counter.innerText;

update();

});

// ==============================
// Notification
// ==============================

const bell = document.querySelector(".notification");

if(bell){

bell.addEventListener("click",()=>{

alert("🔔 You have 3 new notifications.");

});

}
// ======================================
// SALES CHART
// ======================================

const chartCanvas = document.getElementById("salesChart");

if(chartCanvas){

new Chart(chartCanvas,{

type:"line",

data:{

labels:["Jan","Feb","Mar","Apr","May","Jun","Jul"],

datasets:[{

label:"Sales",

data:[1200,1900,1500,2500,2200,3200,4100],

borderColor:"#4f46e5",

backgroundColor:"rgba(79,70,229,.15)",

fill:true,

tension:.4,

borderWidth:3,

pointRadius:5,

pointBackgroundColor:"#4f46e5"

}]

},

options:{

responsive:true,

maintainAspectRatio:false,

plugins:{

legend:{
display:false
}

},

scales:{

y:{

beginAtZero:true,

grid:{
color:"rgba(0,0,0,.08)"
}

},

x:{

grid:{
display:false
}

}

}

}

});

}

// ======================================
// ACTIVE SIDEBAR MENU
// ======================================

const menuItems = document.querySelectorAll(".menu li");

menuItems.forEach(item=>{

item.addEventListener("click",()=>{

menuItems.forEach(i=>i.classList.remove("active"));

item.classList.add("active");

});

});

// ======================================
// CARD HOVER EFFECT
// ======================================

const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-10px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});

// ======================================
// SEARCH BAR
// ======================================

const searchInput = document.querySelector(".search-box input");

if(searchInput){

searchInput.addEventListener("keyup",function(){

console.log("Searching:",this.value);

});

}

// ======================================
// PAGE LOADER EFFECT
// ======================================

window.addEventListener("load",()=>{

document.body.style.opacity="0";

setTimeout(()=>{

document.body.style.transition="opacity .6s";

document.body.style.opacity="1";

},100);

});

// ======================================
// PROFILE CLICK
// ======================================

const profile=document.querySelector(".profile");

if(profile){

profile.addEventListener("click",()=>{

alert("👤 Welcome, Shaikh Numan!");

});

}

// ======================================
// SMOOTH SCROLL
// ======================================

document.querySelectorAll("a").forEach(anchor=>{

anchor.addEventListener("click",function(e){

const target=this.getAttribute("href");

if(target && target.startsWith("#")){

e.preventDefault();

document.querySelector(target).scrollIntoView({

behavior:"smooth"

});

}

});

});
</script>