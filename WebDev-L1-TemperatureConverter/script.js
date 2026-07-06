function convertTemperature() {

    let temp = parseFloat(document.getElementById("temperature").value);
    let unit = document.getElementById("unit").value;
    let output = document.getElementById("output");

    if (isNaN(temp)) {
        output.innerHTML = "❌ Please enter a valid temperature.";
        output.style.color = "red";
        return;
    }

    let celsius, fahrenheit, kelvin;

    if (unit === "celsius") {

        if (temp < -273.15) {
            output.innerHTML = "❌ Temperature cannot be below Absolute Zero (-273.15°C).";
            output.style.color = "red";
            return;
        }

        celsius = temp;
        fahrenheit = (temp * 9 / 5) + 32;
        kelvin = temp + 273.15;

    }

    else if (unit === "fahrenheit") {

        celsius = (temp - 32) * 5 / 9;

        if (celsius < -273.15) {
            output.innerHTML = "❌ Temperature cannot be below Absolute Zero.";
            output.style.color = "red";
            return;
        }

        fahrenheit = temp;
        kelvin = celsius + 273.15;

    }

    else {

        if (temp < 0) {
            output.innerHTML = "❌ Kelvin cannot be less than 0.";
            output.style.color = "red";
            return;
        }

        kelvin = temp;
        celsius = temp - 273.15;
        fahrenheit = (celsius * 9 / 5) + 32;

    }

    output.style.color = "#0077ff";

    output.innerHTML =

        "🌡 Celsius : <b>" + celsius.toFixed(2) + " °C</b><br><br>" +

        "🔥 Fahrenheit : <b>" + fahrenheit.toFixed(2) + " °F</b><br><br>" +

        "❄ Kelvin : <b>" + kelvin.toFixed(2) + " K</b>";

}

function resetFields() {

    document.getElementById("temperature").value = "";
    document.getElementById("unit").value = "celsius";

    document.getElementById("output").innerHTML =
        "Enter a value and click Convert.";

    document.getElementById("output").style.color = "black";

}