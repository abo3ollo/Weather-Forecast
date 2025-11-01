
var searchInput = document.getElementById('search');
var weatherList = [];

// Add event listener for search input
searchInput.addEventListener('input', function(e) {
    const city = e.target.value.trim();
    // console.log(city);
    getWeather(city);
    
});

async function getWeather(city = 'cairo') {
    try {
        var wea = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=ddf02deace214d3ea70161314252910&q=${city}&days=3`);
        weatherList = await wea.json();
        display();
        console.log(weatherList);
        // console.log(weatherList.location.name);
        // console.log(weatherList.current.temp_c);
        

    } catch (error) {
        console.error('Error fetching weather data:', error);
    }
}


getWeather();


function display() {
    var cartona = "";
    
    // Check if we have the forecast data
    if (!weatherList.forecast || !weatherList.forecast.forecastday) {
        cartona = `<div class="col-12"><p class="text-white">Weather data not available</p></div>`;
        document.querySelector("#forecast").innerHTML = cartona;
        return;
    }

    // (current)
    cartona += `
    <div class="col-md-6 col-lg-4 col-sm-12 mb-4">
        <div class="forecast-content  text-white">
            <div class="today-forcast">
                <div class="header">
                    <div class="day">${getDayName(0)}</div>
                    <div class="date">${formatDate(weatherList.forecast.forecastday[0].date)}</div>
                </div>
                <div class="location">${weatherList.location.name}</div>
                <div class="degree">
                    <div class="num">${weatherList.current.temp_c}°C</div>
                    <div class="forecast-icon">
                        <img src="${weatherList.current.condition.icon}" alt="${weatherList.current.condition.text}">
                    </div>
                </div>
                <div class="custom">${weatherList.current.condition.text}</div>
                <div class="other-info d-flex justify-content-between align-items-center mt-4 px-3">
                    <span><i class="fa-solid fa-umbrella"></i> ${weatherList.current.humidity}%</span>
                    <span><i class="fa-solid fa-wind"></i> ${weatherList.current.wind_kph} km/hr</span>
                    <span><i class="fa-solid fa-compass"></i> ${weatherList.current.wind_dir}</span>
                </div>

            </div>
        </div>
    </div>`;

    

    // Tomorrow and day after tomorrow
    for (let i = 1; i < 3; i++) {
        if (weatherList.forecast.forecastday[i]) {
            const day = weatherList.forecast.forecastday[i];
            cartona += `
            <div class="col-md-6 col-lg-4 col-sm-12 mb-4">
                <div class="forecast-content  text-white">
                    <div class="today-forcast">
                        <div class="header2 text-center">
                            <div class="day">${getDayName(i)}</div>
                        </div>
                        <div class="d-flex flex-column justify-content-center align-items-center">
                            <div class="forecast-icon mb-3">
                                <img class="w-75 h-75" src="${day.day.condition.icon}" alt="${day.day.condition.text}">
                            </div>
                            <div class="num fs-3">${day.day.maxtemp_c}°C</div>
                            <p class="fs-6 mb-3">${day.day.mintemp_c}°C</p>
                            <div class="custom mb-5">${day.day.condition.text}</div>
                        </div>
                    </div>
                </div>
            </div>`
        }
    }

    document.querySelector("#forecast").innerHTML = cartona
}





// searched from internet day and date 
// Helper function to get day names
function getDayName(offset) {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = new Date();
    const targetDate = new Date(today);
    targetDate.setDate(today.getDate() + offset);
    return days[targetDate.getDay()];
}

// Helper function to format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { day: 'numeric', month: 'short' };
    return date.toLocaleDateString('en-US', options);
}



