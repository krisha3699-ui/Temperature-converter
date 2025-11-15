document.getElementById("convertBtn").addEventListener("click", convertTemp);

function convertTemp() {
  const input = document.getElementById("tempInput").value.trim();
  const unit = document.getElementById("unitSelect").value;
  const resultDiv = document.getElementById("result");
  const errorDiv = document.getElementById("error");

  resultDiv.textContent = "";
  errorDiv.textContent = "";

  if (input === "" || isNaN(input)) {
    errorDiv.textContent = "⚠️ Please enter a valid number!";
    return;
  }

  const temp = parseFloat(input);
  let celsius, fahrenheit, kelvin;

  if (unit === "C") {
    celsius = temp;
    fahrenheit = (temp * 9/5) + 32;
    kelvin = temp + 273.15;
  } else if (unit === "F") {
    fahrenheit = temp;
    celsius = (temp - 32) * 5/9;
    kelvin = celsius + 273.15;
  } else if (unit === "K") {
    kelvin = temp;
    celsius = temp - 273.15;
    fahrenheit = (celsius * 9/5) + 32;
  }

  resultDiv.innerHTML = `
    <p>${celsius.toFixed(2)} °C</p>
    <p>${fahrenheit.toFixed(2)} °F</p>
    <p>${kelvin.toFixed(2)} K</p>
  `;
}