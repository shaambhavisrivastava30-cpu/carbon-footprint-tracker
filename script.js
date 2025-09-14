document.getElementById("footprintForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const car = parseFloat(document.getElementById("car").value) || 0;
  const publicT = parseFloat(document.getElementById("public").value) || 0;
  const electricity = parseFloat(document.getElementById("electricity").value) || 0;
  const meals = parseFloat(document.getElementById("meals").value) || 0;

  // Simple CO2 conversion factors (approximate values)
  const carCO2 = car * 0.21;         // kg CO2 per km
  const publicCO2 = publicT * 0.1;   // kg CO2 per km
  const electricityCO2 = electricity * 0.5; // kg CO2 per kWh
  const mealsCO2 = meals * 2.5;      // kg CO2 per meal

  const total = (carCO2 + publicCO2 + electricityCO2 + mealsCO2).toFixed(2);

  document.getElementById("result").innerText = 
    `Your estimated daily carbon footprint is ${total} kg CO₂.`;

  // Send data to backend
  await fetch("/save", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({car, publicT, electricity, meals, total})
  });
});