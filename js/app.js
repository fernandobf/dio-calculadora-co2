
document.addEventListener("DOMContentLoaded", () => {
  const origin = document.getElementById("origin");
  const destination = document.getElementById("destination");
  const distanceInput = document.getElementById("distance");
  const manual = document.getElementById("manual");
  const result = document.getElementById("result");
  const trees = document.getElementById("trees");

  let transport = "bicicleta";

  Object.keys(CAPITALS).forEach(city => {
    origin.innerHTML += `<option>${city}</option>`;
    destination.innerHTML += `<option>${city}</option>`;
  });

  document.querySelectorAll(".transport").forEach(card => {
    card.addEventListener("click", () => {
      document.querySelectorAll(".transport").forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      transport = card.dataset.type;
      update();
    });
  });

  function update() {
    let km = 0;

    if (manual.checked) {
      km = Number(distanceInput.value);
    } else if (origin.value && destination.value) {
      km = calculateDistance(CAPITALS[origin.value], CAPITALS[destination.value]);
      distanceInput.value = km.toFixed(1);
    }

    if (km > 0) {
      const co2 = calculateCO2(km, transport);
      const treeCount = calculateTrees(co2);
      result.textContent = `${co2.toFixed(2)} kg de CO₂ emitidos`;
      trees.textContent = `Equivalente a ${treeCount.toFixed(1)} árvores absorvendo CO₂ por ano`;
    }
  }

  [origin, destination, distanceInput, manual].forEach(el =>
    el.addEventListener("change", update)
  );
});
