const { determinarEstado } = require('./logic');

test('Nota mayor o igual a 70 aprueba', () => {
  expect(determinarEstado(80)).toBe("APROBADO");
});

test('Nota menor a 70 reprueba', () => {
  expect(determinarEstado(50)).toBe("REPROBADO");
});

test('Nota inválida mayor a 100', () => {
  expect(determinarEstado(150)).toBe("ERROR: Nota inválida");
});

test('Nota inválida negativa', () => {
  expect(determinarEstado(-10)).toBe("ERROR: Nota inválida");
});

test('Entrada no numérica (NaN)', () => {
  expect(determinarEstado(NaN)).toBe("ERROR: Debe ser un número");
});
