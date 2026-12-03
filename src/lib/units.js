// Unit conversion. Each unit is a factor to the category's base unit (temperature uses functions).
// Nepali land units follow the Survey Department relations: 1 ropani = 16 aana = 64 paisa = 256 daam,
// 1 ropani = 74 ft x 74 ft = 5,476 sq ft; 1 bigha = 20 kattha = 400 dhur = 72,900 sq ft (270 ft x 270 ft).
// Tola and dharni are customary market units: 1 tola = 11.6638 g; 1 dharni = 2.3943 kg = 12 pau.

const SQFT = 0.09290304; // square metres in a square foot

export const UNIT_GROUPS = [
  { id: 'area', title: 'Area and land', base: 'm²', units: [
    ['m2', 'Square metre', 1], ['ft2', 'Square foot', SQFT], ['in2', 'Square inch', 0.00064516], ['yd2', 'Square yard', 0.83612736],
    ['ropani', 'Ropani', 5476 * SQFT], ['aana', 'Aana', 5476 * SQFT / 16], ['paisa', 'Paisa', 5476 * SQFT / 64], ['daam', 'Daam', 5476 * SQFT / 256],
    ['bigha', 'Bigha', 72900 * SQFT], ['kattha', 'Kattha', 72900 * SQFT / 20], ['dhur', 'Dhur', 72900 * SQFT / 400],
    ['ha', 'Hectare', 10000], ['acre', 'Acre', 4046.8564224], ['km2', 'Square kilometre', 1e6], ['mi2', 'Square mile', 2589988.110336],
  ] },
  { id: 'length', title: 'Length', base: 'm', units: [
    ['mm', 'Millimetre', 0.001], ['cm', 'Centimetre', 0.01], ['m', 'Metre', 1], ['km', 'Kilometre', 1000],
    ['in', 'Inch', 0.0254], ['ft', 'Foot', 0.3048], ['yd', 'Yard', 0.9144], ['mi', 'Mile', 1609.344], ['nmi', 'Nautical mile', 1852], ['haat', 'Haat (18 inches)', 0.4572],
  ] },
  { id: 'mass', title: 'Weight', base: 'kg', units: [
    ['mg', 'Milligram', 1e-6], ['g', 'Gram', 0.001], ['kg', 'Kilogram', 1], ['quintal', 'Quintal (100 kg)', 100], ['t', 'Tonne', 1000],
    ['tola', 'Tola', 0.0116638], ['lal', 'Lal (1/100 tola)', 0.000116638], ['pau', 'Pau', 2.3943 / 12], ['dharni', 'Dharni', 2.3943],
    ['ct', 'Carat', 0.0002], ['oz', 'Ounce', 0.028349523125], ['ozt', 'Troy ounce', 0.0311034768], ['lb', 'Pound', 0.45359237],
  ] },
  { id: 'volume', title: 'Volume', base: 'L', units: [
    ['ml', 'Millilitre', 0.001], ['l', 'Litre', 1], ['m3', 'Cubic metre', 1000], ['ft3', 'Cubic foot', 28.316846592],
    ['galus', 'US gallon', 3.785411784], ['galuk', 'UK gallon', 4.54609], ['floz', 'US fluid ounce', 0.0295735295625],
    ['cup', 'Cup (US)', 0.2365882365], ['tbsp', 'Tablespoon', 0.01478676478125], ['tsp', 'Teaspoon', 0.00492892159375], ['mana', 'Mana (about 0.57 L)', 0.568], ['pathi', 'Pathi (8 mana)', 4.544],
  ] },
  { id: 'temp', title: 'Temperature', base: '°C', units: [['c', 'Celsius'], ['f', 'Fahrenheit'], ['k', 'Kelvin']] },
  { id: 'time', title: 'Time', base: 's', units: [
    ['s', 'Second', 1], ['min', 'Minute', 60], ['h', 'Hour', 3600], ['d', 'Day', 86400], ['wk', 'Week', 604800], ['mo', 'Month (average)', 2629800], ['yr', 'Year (365.25 days)', 31557600],
  ] },
  { id: 'speed', title: 'Speed', base: 'm/s', units: [['ms', 'Metre a second', 1], ['kmh', 'Kilometre an hour', 1 / 3.6], ['mph', 'Mile an hour', 0.44704], ['kn', 'Knot', 1852 / 3600]] },
  { id: 'data', title: 'Data', base: 'B', units: [
    ['bit', 'Bit', 0.125], ['B', 'Byte', 1], ['KB', 'Kilobyte (1000)', 1e3], ['MB', 'Megabyte', 1e6], ['GB', 'Gigabyte', 1e9], ['TB', 'Terabyte', 1e12],
    ['KiB', 'Kibibyte (1024)', 1024], ['MiB', 'Mebibyte', 1024 ** 2], ['GiB', 'Gibibyte', 1024 ** 3], ['TiB', 'Tebibyte', 1024 ** 4],
  ] },
  { id: 'energy', title: 'Energy and electricity', base: 'J', units: [['J', 'Joule', 1], ['kJ', 'Kilojoule', 1000], ['cal', 'Calorie', 4.184], ['kcal', 'Kilocalorie', 4184], ['Wh', 'Watt hour', 3600], ['kWh', 'Kilowatt hour (unit)', 3.6e6], ['BTU', 'BTU', 1055.05585262]] },
  { id: 'power', title: 'Power', base: 'W', units: [['W', 'Watt', 1], ['kW', 'Kilowatt', 1000], ['MW', 'Megawatt', 1e6], ['hp', 'Horsepower (mechanical)', 745.69987158], ['ps', 'Horsepower (metric)', 735.49875], ['kva', 'kVA at power factor 1', 1000]] },
  { id: 'pressure', title: 'Pressure', base: 'Pa', units: [['Pa', 'Pascal', 1], ['kPa', 'Kilopascal', 1000], ['bar', 'Bar', 1e5], ['atm', 'Atmosphere', 101325], ['psi', 'Pound per square inch', 6894.757293168], ['mmHg', 'Millimetre of mercury', 133.322387415]] },
  { id: 'angle', title: 'Angle', base: '°', units: [['deg', 'Degree', 1], ['rad', 'Radian', 180 / Math.PI], ['grad', 'Gradian', 0.9], ['turn', 'Turn', 360]] },
  { id: 'fuel', title: 'Fuel economy', base: 'km/L', units: [['kml', 'Kilometre a litre'], ['l100', 'Litre per 100 km'], ['mpgus', 'Mile per US gallon'], ['mpguk', 'Mile per UK gallon']] },
];

const TEMP = {
  c: [(v) => v, (v) => v], f: [(v) => (v - 32) * 5 / 9, (v) => v * 9 / 5 + 32], k: [(v) => v - 273.15, (v) => v + 273.15],
};
const FUEL = {
  kml: [(v) => v, (v) => v], l100: [(v) => 100 / v, (v) => 100 / v],
  mpgus: [(v) => v * 1.609344 / 3.785411784, (v) => v * 3.785411784 / 1.609344], mpguk: [(v) => v * 1.609344 / 4.54609, (v) => v * 4.54609 / 1.609344],
};

export const groupById = (id) => UNIT_GROUPS.find((g) => g.id === id);

/** Converts value from one unit to another within a group. */
export function convertUnit(groupId, value, from, to) {
  if (groupId === 'temp') return TEMP[to][1](TEMP[from][0](value));
  if (groupId === 'fuel') return FUEL[to][1](FUEL[from][0](value));
  const g = groupById(groupId);
  const f = g.units.find((u) => u[0] === from)?.[2];
  const t = g.units.find((u) => u[0] === to)?.[2];
  if (!f || !t) throw new Error('Unknown unit');
  return value * f / t;
}

/** Breaks an area in square metres into ropani-aana-paisa-daam and bigha-kattha-dhur. */
export function landBreakdown(m2) {
  const daam = m2 / (5476 * SQFT / 256);
  let d = Math.round(daam * 100) / 100;
  const r = Math.floor(d / 256); d -= r * 256;
  const a = Math.floor(d / 16); d -= a * 16;
  const p = Math.floor(d / 4); d -= p * 4;
  let dh = Math.round((m2 / (72900 * SQFT / 400)) * 100) / 100;
  const b = Math.floor(dh / 400); dh -= b * 400;
  const k = Math.floor(dh / 20); dh -= k * 20;
  return { ropani: [r, a, p, +d.toFixed(2)], bigha: [b, k, +dh.toFixed(2)] };
}
