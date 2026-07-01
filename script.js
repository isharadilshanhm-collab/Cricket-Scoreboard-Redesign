// 1) Set the target date. Change the year if needed. 
//    Avurudu is around April 14. Format: "Month Day, Year HH:MM:SS" 
const target = new Date("April 14, 2027 06:00:00").getTime();
const target2 = new Date("April 14, 2028 06:00:00").getTime();


// 2) Find the places on the page where numbers will appear 
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const messageEl = document.getElementById("message");

// new vars
const daysEl2 = document.getElementById("days2");
const hoursEl2 = document.getElementById("hours2");
const minutesEl2 = document.getElementById("minutes2");
const secondsEl2 = document.getElementById("seconds2");
const messageEl2 = document.getElementById("message2");



// 3) This function runs every second 
function updateTimer() {
    const now = new Date().getTime();
    const distance = target - now;
    const distance2 = target2 - now;
    // milliseconds left 
    if (distance < 0) {
        clearInterval(timer);
        messageEl.textContent = "Subha Aluth Avuruddak! Happy New Year!";
        return;
    }
    // Convert milliseconds into days/hours/minutes/seconds 
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);


    // Show the numbers on the page 
    daysEl.textContent = days;
    hoursEl.textContent = hours;
    minutesEl.textContent = minutes;
    secondsEl.textContent = seconds;

    const days2 = Math.floor(distance2 / (1000 * 60 * 60 * 24));
    const hours2 = Math.floor((distance2 % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes2 = Math.floor((distance2 % (1000 * 60 * 60)) / (1000 * 60));
    const seconds2 = Math.floor((distance2 % (1000 * 60)) / 1000);

    
    // new meth daysEl2.textContent = days;
    daysEl2.textContent = days2;
    hoursEl2.textContent = hours2;
    minutesEl2.textContent = minutes2;
    secondsEl2.textContent = seconds2;
}
updateTimer();
// run once immediately 
const timer = setInterval(updateTimer, 1000);  // then every 1 second

