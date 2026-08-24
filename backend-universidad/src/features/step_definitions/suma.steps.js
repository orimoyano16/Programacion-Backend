// features/step_definitions/suma.steps.js
import { Given, When, Then } from '@cucumber/cucumber';
import assert from 'node:assert';
import { suma } from '../../suma.js';

let num1, num2;
let resultado;
let errorLanzado;

// --- Pasos para casos válidos ---

Given('que tengo el primer número {int}', function (valor) {
  num1 = valor;
});

Given('tengo el segundo número {int}', function (valor) {
  num2 = valor;
});

When('ejecuto la función suma', function () {
  resultado = suma(num1, num2);
});

Then('el resultado debe ser {int}', function (esperado) {
  assert.strictEqual(resultado, esperado);
});

// --- Pasos para casos de error ---

Given('que tengo el primer valor {string} de tipo texto', function (valor) {
  num1 = valor; // Se asigna como String
});

When('intento ejecutar la función suma', function () {
  try {
    suma(num1, num2);
  } catch (error) {
    errorLanzado = error;
  }
});

Then('se debe lanzar un error con el mensaje {string}', function (mensajeEsperado) {
  assert.ok(errorLanzado, 'Se esperaba que la función lanzara un error');
  assert.strictEqual(errorLanzado.message, mensajeEsperado);
});