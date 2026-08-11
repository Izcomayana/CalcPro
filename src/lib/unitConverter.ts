import { UnitCategory } from '../types';

export const UNIT_CATEGORIES: UnitCategory[] = [
  {
    id: 'length',
    name: 'Length',
    units: [
      { id: 'm', name: 'Meters', symbol: 'm', ratio: 1 },
      { id: 'km', name: 'Kilometers', symbol: 'km', ratio: 1000 },
      { id: 'cm', name: 'Centimeters', symbol: 'cm', ratio: 0.01 },
      { id: 'mm', name: 'Millimeters', symbol: 'mm', ratio: 0.001 },
      { id: 'um', name: 'Micrometers', symbol: 'µm', ratio: 1e-6 },
      { id: 'nm', name: 'Nanometers', symbol: 'nm', ratio: 1e-9 },
      { id: 'mi', name: 'Miles', symbol: 'mi', ratio: 1609.344 },
      { id: 'yd', name: 'Yards', symbol: 'yd', ratio: 0.9144 },
      { id: 'ft', name: 'Feet', symbol: 'ft', ratio: 0.3048 },
      { id: 'in', name: 'Inches', symbol: 'in', ratio: 0.0254 },
      { id: 'nmi', name: 'Nautical Miles', symbol: 'nmi', ratio: 1852 },
    ],
  },
  {
    id: 'mass',
    name: 'Weight / Mass',
    units: [
      { id: 'kg', name: 'Kilograms', symbol: 'kg', ratio: 1 },
      { id: 'g', name: 'Grams', symbol: 'g', ratio: 0.001 },
      { id: 'mg', name: 'Milligrams', symbol: 'mg', ratio: 1e-6 },
      { id: 'lb', name: 'Pounds', symbol: 'lbs', ratio: 0.45359237 },
      { id: 'oz', name: 'Ounces', symbol: 'oz', ratio: 0.028349523125 },
      { id: 't', name: 'Metric Tons', symbol: 't', ratio: 1000 },
      { id: 'st', name: 'Stone', symbol: 'st', ratio: 6.35029 },
    ],
  },
  {
    id: 'temperature',
    name: 'Temperature',
    units: [
      { id: 'c', name: 'Celsius', symbol: '°C', ratio: 1 },
      { id: 'f', name: 'Fahrenheit', symbol: '°F', ratio: 1 },
      { id: 'k', name: 'Kelvin', symbol: 'K', ratio: 1 },
    ],
  },
  {
    id: 'area',
    name: 'Area',
    units: [
      { id: 'sqm', name: 'Square Meters', symbol: 'm²', ratio: 1 },
      { id: 'sqkm', name: 'Square Kilometers', symbol: 'km²', ratio: 1e6 },
      { id: 'sqft', name: 'Square Feet', symbol: 'ft²', ratio: 0.09290304 },
      { id: 'sqin', name: 'Square Inches', symbol: 'in²', ratio: 0.00064516 },
      { id: 'ac', name: 'Acres', symbol: 'ac', ratio: 4046.8564224 },
      { id: 'ha', name: 'Hectares', symbol: 'ha', ratio: 10000 },
    ],
  },
  {
    id: 'volume',
    name: 'Volume',
    units: [
      { id: 'l', name: 'Liters', symbol: 'L', ratio: 1 },
      { id: 'ml', name: 'Milliliters', symbol: 'mL', ratio: 0.001 },
      { id: 'cum', name: 'Cubic Meters', symbol: 'm³', ratio: 1000 },
      { id: 'gal', name: 'US Gallons', symbol: 'gal', ratio: 3.785411784 },
      { id: 'qt', name: 'US Quarts', symbol: 'qt', ratio: 0.946352946 },
      { id: 'pt', name: 'US Pints', symbol: 'pt', ratio: 0.473176473 },
      { id: 'cup', name: 'US Cups', symbol: 'cup', ratio: 0.2365882365 },
      { id: 'fl_oz', name: 'US Fluid Ounces', symbol: 'fl oz', ratio: 0.0295735295625 },
    ],
  },
  {
    id: 'speed',
    name: 'Speed',
    units: [
      { id: 'mps', name: 'Meters per second', symbol: 'm/s', ratio: 1 },
      { id: 'kph', name: 'Kilometers per hour', symbol: 'km/h', ratio: 0.2777777777777778 },
      { id: 'mph', name: 'Miles per hour', symbol: 'mph', ratio: 0.44704 },
      { id: 'knot', name: 'Knots', symbol: 'kn', ratio: 0.5144444444444445 },
      { id: 'fps', name: 'Feet per second', symbol: 'ft/s', ratio: 0.3048 },
    ],
  },
  {
    id: 'time',
    name: 'Time',
    units: [
      { id: 'sec', name: 'Seconds', symbol: 's', ratio: 1 },
      { id: 'ms', name: 'Milliseconds', symbol: 'ms', ratio: 0.001 },
      { id: 'min', name: 'Minutes', symbol: 'min', ratio: 60 },
      { id: 'hr', name: 'Hours', symbol: 'hr', ratio: 3600 },
      { id: 'day', name: 'Days', symbol: 'd', ratio: 86400 },
      { id: 'wk', name: 'Weeks', symbol: 'wk', ratio: 604800 },
      { id: 'yr', name: 'Years (365 days)', symbol: 'yr', ratio: 31536000 },
    ],
  },
  {
    id: 'data',
    name: 'Data Storage',
    units: [
      { id: 'b', name: 'Bytes', symbol: 'B', ratio: 1 },
      { id: 'kb', name: 'Kilobytes', symbol: 'KB', ratio: 1024 },
      { id: 'mb', name: 'Megabytes', symbol: 'MB', ratio: 1048576 },
      { id: 'gb', name: 'Gigabytes', symbol: 'GB', ratio: 1073741824 },
      { id: 'tb', name: 'Terabytes', symbol: 'TB', ratio: 1099511627776 },
      { id: 'pb', name: 'Petabytes', symbol: 'PB', ratio: 1125899906842624 },
    ],
  },
];

export function convertUnits(
  categoryId: string,
  fromUnitId: string,
  toUnitId: string,
  value: number
): number {
  if (isNaN(value)) return 0;
  if (fromUnitId === toUnitId) return value;

  if (categoryId === 'temperature') {
    // Special temperature handling
    let celsius: number;
    if (fromUnitId === 'c') celsius = value;
    else if (fromUnitId === 'f') celsius = (value - 32) * (5 / 9);
    else celsius = value - 273.15; // Kelvin

    if (toUnitId === 'c') return celsius;
    if (toUnitId === 'f') return celsius * (9 / 5) + 32;
    return celsius + 273.15; // Kelvin
  }

  const category = UNIT_CATEGORIES.find((c) => c.id === categoryId);
  if (!category) return value;

  const fromUnit = category.units.find((u) => u.id === fromUnitId);
  const toUnit = category.units.find((u) => u.id === toUnitId);

  if (!fromUnit || !toUnit) return value;

  const baseValue = value * fromUnit.ratio;
  return baseValue / toUnit.ratio;
}
