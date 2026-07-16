const menuBtn =
document.getElementById("menuBtn");

const sidebar =
document.getElementById("sidebar");

menuBtn.addEventListener("click",()=>{

sidebar.classList.toggle("show");

if(sidebar.classList.contains("show")){
menuBtn.innerHTML =
'<i class="fa-solid fa-xmark"></i>';
}
else{
menuBtn.innerHTML =
'<i class="fa-solid fa-bars"></i>';
}

});

/* PRINT RECEIPT */

const printBtn =
document.getElementById("printBtn");

printBtn.addEventListener("click",()=>{
window.print();
});

/* ADD TO CALENDAR */

const calendarBtn =
document.getElementById("calendarBtn");

calendarBtn.addEventListener("click",()=>{

const icsContent =
`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Maison Soleil//Booking//EN
BEGIN:VEVENT
SUMMARY:Maison Soleil - La Garrigue
DTSTART:20260425T150000
DTEND:20260429T110000
LOCATION:12 Rue des Oliviers, Cassis
DESCRIPTION:Booking confirmed for Lucia at Maison Soleil.
END:VEVENT
END:VCALENDAR`;

const blob =
new Blob([icsContent],{type:"text/calendar"});

const link =
document.createElement("a");

link.href =
URL.createObjectURL(blob);

link.download =
"maison-soleil-booking.ics";

link.click();

URL.revokeObjectURL(link.href);

});

document.querySelectorAll(".menu li").forEach(item=>{
 item.addEventListener("click",function(){
  document.querySelectorAll(".menu li").forEach(li=>li.classList.remove("active"));
  this.classList.add("active");
  if(window.innerWidth<900){sidebar.classList.remove("show");menuBtn.innerHTML='<i class="fa-solid fa-bars"></i>';}
 });
});
