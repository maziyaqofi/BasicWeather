// SELECT ELEMENT
let temperatureField = document.querySelector('.temp p');
let locationField = document.querySelector('.location p');
let dateField = document.querySelector('.date p');
let weatherField = document.querySelector('.condition p');
let searchField = document.querySelector('.search_area');
let weatherIcon = document.querySelector('.weather_icon img');

const form = document.querySelector('form');

let target = 'semarang';

form.addEventListener('submit', searchForLocation);

// FETCH WEATHER DATA
const fetchResults = async (targetLocation) => {

    try {

        let url = `https://api.weatherapi.com/v1/current.json?key=84e59391c25740b9b4f91112260605&q=${targetLocation}&aqi=no`;

        const res = await fetch(url);

        const data = await res.json();

        console.log(data);

        let locationName = data.location.name;
        let time = data.location.localtime;
        let temp = data.current.temp_c;
        let condition = data.current.condition.text;

        let icon = data.current.condition.icon;

        updateDetails(temp, locationName, time, condition, icon);

    } catch (error) {

        alert("City not found");

    }
}

// UPDATE HTML
function updateDetails(temp, locationName, time, condition, icon) {

    temperatureField.innerText = `${temp}°C`;

    locationField.innerText = locationName;

    dateField.innerText = time;

    weatherField.innerText = condition;

    weatherIcon.src = "https:" + icon;
}

// SEARCH FORM
function searchForLocation(e) {
    e.preventDefault();

    let searchValue = searchField.value.trim();

    if (searchValue === "") return;

    fetchResults(searchValue);
}

// DEFAULT CITY
fetchResults(target);