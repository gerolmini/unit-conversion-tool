function ConvertHandler() {

  this.getNum = function (input) {
    let result;
    // Split input into number and unit
    // Regex to find the index where the unit starts (first letter)
    let unitIndex = input.search(/[a-zA-Z]/);

    if (unitIndex === -1) {
      // No unit found, treat whole input as number (though getUnit will fail later)
      // Actually, if no unit, getUnit returns invalid, but getNum might still be valid number?
      // Requirement says: "If the input is invalid, returned will be 'invalid number'."
      // But let's extract what looks like a number first.
      // If no letters, maybe it's just a number.
      result = input;
    } else if (unitIndex === 0) {
      // No number provided, default to 1
      result = 1;
      return result;
    } else {
      result = input.slice(0, unitIndex);
    }

    // Check for double fractions
    if ((result.toString().match(/\//g) || []).length > 1) {
      return 'invalid number';
    }

    // Evaluate fraction
    if (result.toString().includes('/')) {
      let values = result.toString().split('/');
      if (values.length === 2) {
        result = parseFloat(values[0]) / parseFloat(values[1]);
      }
    } else {
      result = parseFloat(result);
    }

    if (isNaN(result)) {
      return 'invalid number';
    }

    return result;
  };

  this.getUnit = function (input) {
    let result;
    let unitIndex = input.search(/[a-zA-Z]/);

    if (unitIndex === -1) {
      // No unit found
      return 'invalid unit';
    }

    result = input.slice(unitIndex);

    const validUnits = ['gal', 'l', 'mi', 'km', 'lbs', 'kg'];

    if (validUnits.includes(result.toLowerCase())) {
      if (result.toLowerCase() === 'l') {
        return 'L';
      }
      return result.toLowerCase();
    }

    return 'invalid unit';
  };

  this.getReturnUnit = function (initUnit) {
    let result;
    const unitMap = {
      'gal': 'L',
      'L': 'gal',
      'l': 'gal', // Handle lowercase l
      'mi': 'km',
      'km': 'mi',
      'lbs': 'kg',
      'kg': 'lbs'
    };

    result = unitMap[initUnit];

    return result || 'invalid unit';
  };

  this.spellOutUnit = function (unit) {
    let result;
    const spellOutMap = {
      'gal': 'gallons',
      'L': 'liters',
      'l': 'liters', // Handle lowercase l
      'mi': 'miles',
      'km': 'kilometers',
      'lbs': 'pounds',
      'kg': 'kilograms'
    };

    result = spellOutMap[unit];

    return result || 'invalid unit';
  };

  this.convert = function (initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;
    let result;

    switch (initUnit) {
      case 'gal':
        result = initNum * galToL;
        break;
      case 'L':
        result = initNum / galToL;
        break;
      case 'lbs':
        result = initNum * lbsToKg;
        break;
      case 'kg':
        result = initNum / lbsToKg;
        break;
      case 'mi':
        result = initNum * miToKm;
        break;
      case 'km':
        result = initNum / miToKm;
        break;
      default:
        return 'invalid unit'; // Should be caught before this
    }

    return parseFloat(result.toFixed(5));
  };

  this.getString = function (initNum, initUnit, returnNum, returnUnit) {
    let result;

    result = `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)} `;

    return result;
  };

}

module.exports = ConvertHandler;
