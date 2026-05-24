const apiKey = "cfe445c6dbc7a297e8019ec57e1c5bce"; 
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search-btn");

async function checkWeather(city) {
    if (!city) {
        alert("Please enter a city name!");
        return;
    }

    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        
        if (response.status == 404) {
            alert("City not found! Please check the spelling.");
            return;
        }

        const data = await response.json();

        // সহজ ক্লাসের নাম ধরে ডাটা পুশ করা হচ্ছে যেন কোনো ভুল না হয়
        document.querySelector(".city").innerHTML = data.name + ", " + data.sys.country;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        
        const desc = data.weather[0].description;
        document.querySelector(".description").innerHTML = desc.charAt(0).toUpperCase() + desc.slice(1);
        
        // এখানে সরাসরি সরল ক্লাসগুলো সিলেক্ট করা হয়েছে
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = Math.round(data.wind.speed * 3.6) + " km/h";

    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value.trim());
});

searchBox.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkWeather(searchBox.value.trim());
    }
});