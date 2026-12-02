const IMG={weather:'images/weather.jpg',light:'images/streetlight.jpg'};
const RES={sw:'images/resume-software.jpg',hw:'images/resume-hardware.jpg'};
const D={
sw:{roles:["Full-Stack Developer","React &amp; Node.js Builder","IoT-Integrated Systems Developer"],
tag:"Building responsive web apps and connecting them to real hardware.",
sum:"Final-year Electronics and Computer Engineering student with hands-on experience in full-stack web development and IoT-integrated systems. Skilled in React.js, Node.js, Express.js and MongoDB, and in connecting web backends with embedded hardware (ESP32). Familiar with REST APIs, WebSockets, payment gateway integration, Git, GitHub, Docker, and basic ML/NLP and AI agent concepts. Seeking an entry-level Software or Full-Stack Developer role.",
skills:[["Programming &amp; Web","HTML, CSS, JavaScript"],["Frontend","React.js, Bootstrap, Tailwind CSS"],["Backend","Node.js, Express.js, Razorpay API"],["Database","MongoDB"],["Embedded / IoT","ESP32, IR Sensors"],["Tools","Git, GitHub, Docker, Telegram Bot API"],["Concepts","REST APIs, WebSockets, Basic ML, NLP, AI Agents"]],
proj:[["Sakhi Care · UPI Sanitary Napkin Vending Machine","Major Project, 2025–26 · ESP32, Node.js, Razorpay, Telegram","Built with a three-member team under faculty guidance; adds UPI payment to coin-based hardware.|Integrated Razorpay with a Node.js backend for UPI initiation and confirmation.|ESP32 with IR sensor verifies a product was dispensed after payment.|Telegram bot alerts for machine and transaction events.|Presented a working prototype with code walkthrough in department evaluation."],
["Her Safety, Our Priority","Full-Stack Web App · React, Node, Express, MongoDB","Responsive women’s safety web application.|Frontend and backend built on the MERN stack.|Modern, intuitive UI across devices."],
["Expense Tracker","Web App · React, JavaScript, Bootstrap","Add, edit, delete and track personal expenses.|Organized, user-friendly transaction interface.|Responsive design with real-time UI updates."]]},
hw:{roles:["Embedded Systems Enthusiast","IoT &amp; Hardware Developer","ESP32 Tinkerer"],
tag:"Sensors, microcontrollers and firmware, wired up to the cloud.",
sum:"Final-year Electronics and Computer Engineering student with hands-on academic project experience in ESP32-based embedded systems, sensor interfacing, hardware-software integration and IoT-enabled automation. Familiar with ESP32, IR sensors, payment integration, Node.js and troubleshooting hardware-to-software workflows. Seeking an entry-level role in Hardware Engineering, Embedded Systems or IoT development.",
skills:[["Embedded &amp; Hardware","ESP32, IR Sensors, sensor interfacing, microcontroller basics, hardware-software integration, motor/actuator interfacing"],["Communication &amp; IoT","Wi-Fi connectivity, IoT concepts, Telegram Bot API, Razorpay"],["Programming","C/C++ fundamentals, JavaScript, HTML5, CSS3"],["Software &amp; Tools","Arduino IDE, VS Code, Git, GitHub, Node.js, Express.js, MongoDB"]],
proj:[["Sakhi Care · UPI-Enabled Sanitary Napkin Vending Machine","Major Engineering Project, 2025–26 · ESP32, IR sensor, coin acceptor, motor dispensing","Three-member team; combines coin-based and UPI payment options.|ESP32 controller and IR sensor for dispensing control and confirmation.|Node.js backend with Razorpay linking transactions to the dispensing process.|Telegram notifications for transaction updates and machine alerts, enabling remote monitoring."],
["IoT-Based Smart Weather Monitoring System","ESP32 / Arduino · DHT11 temperature &amp; humidity sensor · LCD display","Real-time environmental monitoring of temperature and humidity.|DHT11 readings shown live on an LCD display (indoor and outdoor values).|Microcontroller and sensor wired up on a breadboard.","weather",""],
["Automatic Street Light Control System","Arduino Uno · LDR sensor · LED and relay module","LDR senses the light level of the surroundings.|Lights switch on automatically in the dark and off in daylight.|LED and relay module used as the switching output.","light","Reference circuit: microcontrollerslab.com"],
["Embedded Systems &amp; Sensor Interfacing","Academic Practice","STM32 UART communication.|LDR sensor interfacing.|Part of electronics coursework and practical preparation."]]}
};
let mode="sw",ri=0,ci=0,del=false,timer;
const $=s=>document.querySelector(s);
function render(){
const d=D[mode];
$("#tag").textContent=d.tag;
const s=$("#summary");s.textContent=d.sum;s.classList.remove("fade");void s.offsetWidth;s.classList.add("fade");
$("#skillGrid").innerHTML=d.skills.map(k=>`<div class="card fade"><h3>${k[0]}</h3><div class="chips">${k[1].split(", ").map(x=>`<span class="chip">${x}</span>`).join("")}</div></div>`).join("");
$("#projGrid").innerHTML=d.proj.map(p=>`<div class="card fade"><h3>${p[0]}</h3><p class="meta">${p[1]}</p>${p[3]?`<img class="pimg" src="${IMG[p[3]]}" alt="${p[0]}">${p[4]?`<p class="cap">${p[4]}</p>`:""}`:""}<ul>${p[2].split("|").map(x=>`<li>${x}</li>`).join("")}</ul></div>`).join("");
document.querySelectorAll(".mode button").forEach(b=>b.classList.toggle("on",b.dataset.m===mode));
document.querySelectorAll(".rc").forEach(b=>b.classList.toggle("on",b.dataset.m===mode));
$("#resImg").src=RES.sw;$("#resImg2").src=RES.hw;
ri=0;ci=0;del=false;
}
function type(){
const t=D[mode].roles[ri].replace(/&amp;/g,"&");
$("#typed").textContent=t.slice(0,ci);
let sp=del?35:70;
if(!del&&ci===t.length){del=true;sp=1500}
else if(del&&ci===0){del=false;ri=(ri+1)%D[mode].roles.length;sp=300}
else ci+=del?-1:1;
timer=setTimeout(type,sp);
}
function setMode(m){mode=m;clearTimeout(timer);render();type()}
document.addEventListener("contextmenu",e=>{if(e.target.closest(".viewer"))e.preventDefault()});
document.querySelectorAll(".mode button,.rc").forEach(b=>b.addEventListener("click",()=>{setMode(b.dataset.m);}));
$("#theme").addEventListener("click",()=>{const r=document.documentElement;const dark=getComputedStyle(r).colorScheme==="dark";r.dataset.theme=dark?"light":"dark"});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(e=>io.observe(e));
render();type();
