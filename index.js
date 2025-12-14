const daysElement = document.querySelector(".days");
const hoursElement = document.querySelector(".hours");
const minutesElement = document.querySelector(".minutes");
const secondsElement = document.querySelector(".seconds");
const heading = document.querySelector("h1");
const counterTimer = document.querySelector(".counterTimer")


const second = 1000;
const minute = 60 * second;
const hour = minute * 60;
const day = hour * 24;


const timerFunction = () => {
    
    const now = new Date();
    let dd = String(now.getDate()).padStart(2, "0");
    let mm = String(now.getMonth() + 1).padStart(2, "0");
    let yyyy = String(now.getFullYear());
    //let hh = String(now.getHours()).padStart(2, "0");
    //let min = String(now.getMinutes() + 1).padStart(2, "0");

    const enteredDay = prompt("Enter Day").padStart(2, "0");
    const enteredMonth = prompt("Enter Month").padStart(2, "0");
    const enteredYear = prompt("Enter Year");
    // const enteredHour = prompt("Enter Hour");
    ///const enteredMin = prompt("Enter Min");
    
    //const enteredYear = prompt("Enter year").padStart(2, "0");
    //console.log(`${enteredMonth} / ${enteredDay}/ ${yyyy}`);

    const targetDate = `${enteredMonth} / ${enteredDay}/ ${enteredYear}`;
    
    const intervalId = setInterval(() => {
    const timer = new Date(targetDate).getTime();
    const today = new Date().getTime();

    const diff = timer - today;
    const leftDay = Math.floor(diff/ day);
    const leftHour = Math.floor((diff % day) / hour);
    const leftMin = Math.floor((diff % hour) / minute);
    const leftSec = Math.floor((diff % minute) / second)

    daysElement.innerText = leftDay;
    hoursElement.innerText = leftHour;
    minutesElement.innerText = leftMin;
    secondsElement.innerText = leftSec;

    if (diff < 0) {
        counterTimer.style.display = "none";
        heading.innerText = "Time's Up"
        clearInterval(intervalId);
    }

   // console.log(`$(leftDay) : ${leftHour} : ${leftMin} : ${leftSec}`);

    }, 0);

};

timerFunction();