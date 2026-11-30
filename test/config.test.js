const basic = require('../config/basic.json');
const premium = require('../config/premium.json');

const claves = ['reportes', 'descuentos', 'exportacion'];

test.each([['basic', basic], ['premium', premium]])(
  'config %s tiene todas las características definidas como booleanos',
  (_, cfg) => {
    claves.forEach((k) => expect(typeof cfg.features[k]).toBe('boolean'));
  }
);

test('premium habilita todo lo opcional y básica nada', () => {
  claves.forEach((k) => {
    expect(basic.features[k]).toBe(false);
    expect(premium.features[k]).toBe(true);
  });
});