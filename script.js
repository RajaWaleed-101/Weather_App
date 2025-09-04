// DOM Elements
const cityInput = document.getElementById('city-input');
const searchButton = document.getElementById('search-btn');
const cityElement = document.getElementById('city');
const countryElement = document.getElementById('country');
const temperatureElement = document.getElementById('temperature');
const descriptionElement = document.getElementById('description');
const weatherIconElement = document.getElementById('weather-icon');
const humidityElement = document.getElementById('humidity');
const windSpeedElement = document.getElementById('wind-speed');
const weatherBody = document.querySelector('.weather-body');
const errorContainer = document.getElementById('error-container');

// API Key for OpenWeatherMap
// Note: In a production environment, this should be secured and not exposed in client-side code
const apiKey = '4d8fb5b93d4af21d66a2948710284366';

/**
 * Event listener for the search button
 * Triggers the weather data fetch when clicked
 */
searchButton.addEventListener('click', () => {
    const cityName = cityInput.value.trim();
    if (cityName === '') return;
    fetchWeatherData(cityName);
});

/**
 * Event listener for the Enter key in the input field
 * Allows users to press Enter instead of clicking the search button
 */
cityInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        const cityName = cityInput.value.trim();
        if (cityName === '') return;
        fetchWeatherData(cityName);
    }
});

/**
 * Fetches weather data from the OpenWeatherMap API
 * @param {string} cityName - The name of the city to get weather data for
 */
function fetchWeatherData(cityName) {
    // Show loading state (could add a spinner here)
    weatherBody.style.display = 'none';
    errorContainer.style.display = 'none';
    
    // Construct the API URL
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${apiKey}`;
    
    // Fetch data from the API
    fetch(url)
        .then(response => {
            // Check if the response is ok (status in the range 200-299)
            if (!response.ok) {
                throw new Error('City not found');
            }
            return response.json();
        })
        .then(data => {
            // Process and display the weather data
            displayWeatherData(data);
        })
        .catch(error => {
            // Show error message
            console.error('Error fetching weather data:', error);
            showError();
        });
}

/**
 * Displays the weather data in the UI
 * @param {Object} data - The weather data from the API
 */
function displayWeatherData(data) {
    // Extract relevant data from the API response
    const city = data.name;
    const country = data.sys.country;
    const temperature = Math.round(data.main.temp); // Round to nearest integer
    const description = data.weather[0].description;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;
    const weatherId = data.weather[0].id;
    
    // Update the DOM elements with the weather data
    cityElement.textContent = city;
    countryElement.textContent = country;
    temperatureElement.textContent = `${temperature} °C`;
    descriptionElement.textContent = description;
    humidityElement.textContent = `${humidity}%`;
    windSpeedElement.textContent = `${windSpeed} m/s`;
    
    // Set the appropriate weather icon based on the weather condition code
    setWeatherIcon(weatherId);
    
    // Show the weather information
    weatherBody.style.display = 'flex';
    errorContainer.style.display = 'none';
}

/**
 * Sets the appropriate weather icon based on the weather condition code
 * @param {number} weatherId - The weather condition code from the API
 */
function setWeatherIcon(weatherId) {
    // Clear previous icon
    weatherIconElement.innerHTML = '';
    
    // Create new icon element
    const iconElement = document.createElement('i');
    
    // Set the appropriate icon class based on the weather condition code
    // Weather condition codes: https://openweathermap.org/weather-conditions
    if (weatherId >= 200 && weatherId < 300) {
        // Thunderstorm
        iconElement.className = 'fas fa-bolt';
    } else if (weatherId >= 300 && weatherId < 400) {
        // Drizzle
        iconElement.className = 'fas fa-cloud-rain';
    } else if (weatherId >= 500 && weatherId < 600) {
        // Rain
        iconElement.className = 'fas fa-cloud-showers-heavy';
    } else if (weatherId >= 600 && weatherId < 700) {
        // Snow
        iconElement.className = 'fas fa-snowflake';
    } else if (weatherId >= 700 && weatherId < 800) {
        // Atmosphere (fog, mist, etc.)
        iconElement.className = 'fas fa-smog';
    } else if (weatherId === 800) {
        // Clear sky
        iconElement.className = 'fas fa-sun';
    } else if (weatherId > 800) {
        // Clouds
        iconElement.className = 'fas fa-cloud';
    }
    
    // Add the icon to the DOM
    weatherIconElement.appendChild(iconElement);
}

/**
 * Shows an error message when the city is not found
 */
function showError() {
    weatherBody.style.display = 'none';
    errorContainer.style.display = 'block';
}