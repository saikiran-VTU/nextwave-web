let userInput = document.getElementById("userInput");
let buttonClick = document.getElementById("buttonClick");
let temp = document.getElementById("temp");

buttonClick.onclick = function() {
    let apiKey = "f5a50bdb45a91911041a98cf7cdeb129";
    let cityName = userInput.value.toUpperCase();

    if (cityName === "") {
        temp.textContent = "Please enter a city name.";
        return;
    }


    let url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("City not found");
            }
            return response.json();
        })
        .then(data => {
            let temperature = data.main.temp;
            temp.textContent = `Temperature in ${cityName}: ${temperature}°C`;
        })
        .catch(error => {
            temp.textContent = `Error: ${error.message}`;
            console.error("Error fetching weather:", error.message);
        });
};