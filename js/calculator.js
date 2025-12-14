
function toRad(v) { return v * Math.PI / 180; }

window.calculateDistance = function(c1, c2) {
  const R = 6371;
  const dLat = toRad(c2.lat - c1.lat);
  const dLon = toRad(c2.lon - c1.lon);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(c1.lat)) *
    Math.cos(toRad(c2.lat)) *
    Math.sin(dLon / 2) ** 2;

  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
};

window.calculateCO2 = (km, type) => km * CO2_FACTORS[type];
window.calculateTrees = co2 => co2 / CO2_PER_TREE;
