const path = require('path');

function loadConfig(variant = process.env.VARIANT || 'basic') {
  return require(path.join(__dirname, '..', 'config', `${variant}.json`));
}

module.exports = { loadConfig };