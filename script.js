
// Name Typing

const nameText = "Toluwanimi Emmanuel Durosomo";
const typingElement = document.getElementById("typing-name");

let index = 0;

function typeName(){
    if(index < nameText.length){
        typingElement.innerHTML += nameText.charAt(index);
        index++;
        setTimeout(typeName, 100); // speed control
    }
}

// Start typing when page loads
window.addEventListener("load", typeName);


// Role Switch

const roles = [
    "Frontend Developer ",
    "Cybersecurity Student ",
    "System Analyst ",
    "Tech Enthusiast ",
    "Problem Solver "
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const roleElement = document.getElementById("role-text");

function typeRole(){

    const currentRole = roles[roleIndex];

    if(isDeleting){

        roleElement.textContent =
        currentRole.substring(0, charIndex--);

    } else {

        roleElement.textContent =
        currentRole.substring(0, charIndex++);

    }

    let speed = isDeleting ? 60 : 100;

    if(!isDeleting && charIndex === currentRole.length){
        speed = 1200; // pause before deleting
        isDeleting = true;
    }

    if(isDeleting && charIndex === 0){
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 500;
    }

    setTimeout(typeRole, speed);
}

// Start after page load
window.addEventListener("load", typeRole);


// THEME SWITCHER

// function setTheme(theme){

// document.body.className = theme;

// localStorage.setItem(
// "theme",
// theme
// );

// }

// window.onload=()=>{

// const saved=
// localStorage.getItem(
// "theme"
// )||"light";

// document.body.className=
// saved;

// };

// THEME SWITCHER
const themes=[

{
name:"Light",
icon:"☀️",
class:"light"
},

{
name:"Dark",
icon:"🌙",
class:"dark"
},

{
name:"Lilac",
icon:"💜",
class:"lilac"
},

{
name:"Sky",
icon:"🌤",
class:"sky"
},

{
name:"Beige",
icon:"🏜"
,class:"beige"
},

{
name:"Olive",
icon:"🫒",
class:"olive"
}

];

let current=0;
const btn=
document.getElementById("themeBtn");
const icon= document.getElementById("themeIcon");
const text= document.getElementById("themeText");


function applyTheme(index){
current=index;
document.body.className=themes[index].class;
icon.textContent=themes[index].icon;
text.textContent=themes[index].name;
localStorage.setItem("themeIndex",index);
}


btn.addEventListener("click",()=>{current++;

if(current>=themes.length){
current=0;}
applyTheme(current);
}
);


window.onload=()=>{
const saved= Number(localStorage.getItem("themeIndex"));
applyTheme(isNaN(saved)?0:saved);

};