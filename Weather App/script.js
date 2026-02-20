// http://api.weatherapi.com/v1/current.json?key=28f9b0e19c5e433d801150410261402&q=karachi&aqi=no

const temperature = document.querySelector(".temp");
const locationname = document.querySelector(".location");
const currenttime = document.querySelector(".time");
const cond = document.querySelector(".condition");
const search = document.querySelector(".search-area");
const form = document.querySelector("form");



form.addEventListener("submit", searchforlocation);



let loc = "peshawar";

const apiKey = async() => {
    let url = `http://api.weatherapi.com/v1/current.json?key=28f9b0e19c5e433d801150410261402&q=${loc}&aqi=no`
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);

    let locationname = data.location.name;
    console.log(locationname);
    let time = data.location.localtime;
    console.log(time);
    let temp = data.current.temp_c;
    console.log(temp);
    let condition = data.current.condition.text;
    console.log(condition);

updatedetails(temp, locationname, time, condition);

}

function updatedetails(temp, location, time, condition) {

let splitdate = time.split("    ")[0];
let splittime = time.split("    ")[1];

let newdate = getdayname(new Date(splitdate).getDay());

temperature.innerHTML = temp + "°C";
locationname.innerHTML = location;
currenttime.innerHTML = `${splitdate} ${newdate} ${splittime}`;
cond.innerHTML = condition;
}



function searchforlocation(e) {
    e.preventDefault();
    loc = search.value;
    apiKey(loc);
}

apiKey(loc);

function getdayname(num) {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    return days[num];
}
