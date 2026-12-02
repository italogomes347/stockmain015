import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateInventory,
  createProductId,
  formatCurrency,
  getProductStatus,
  validateProduct
} from './inventory.js';

test('calcula o valor total do estoque', () => {
  assert.equal(calculateInventory([
    { quantity: 3, price: 12.5 },
    { quantity: 2, price: 10 }
  ]), 57.5);
});

test('classifica corretamente os níveis de estoque', () => {
  assert.equal(getProductStatus({ quantity: 0, minimum: 5 }), 'Sem estoque');
  assert.equal(getProductStatus({ quantity: 5, minimum: 5 }), 'Estoque baixo');
  assert.equal(getProductStatus({ quantity: 8, minimum: 5 }), 'Disponível');
});

test('gera o próximo identificador de produto', () => {
  assert.equal(createProductId([{ id: 'PRD-001' }, { id: 'PRD-009' }]), 'PRD-010');
});

test('valida campos obrigatórios e quantidades', () => {
  assert.equal(validateProduct({
    id: 'PRD-010',
    name: '',
    category: 'Eletrônicos',
    quantity: 2,
    minimum: 1,
    price: 10
  }, []), 'Informe o nome do produto.');
});

test('impede códigos de produto duplicados', () => {
  assert.equal(validateProduct({
    id: 'prd-001',
    name: 'Teclado',
    category: 'Periféricos',
    quantity: 2,
    minimum: 1,
    price: 89.9
  }, [{ id: 'PRD-001' }]), 'Esse código já está sendo utilizado por outro produto.');
});

test('permite manter o próprio código durante a edição', () => {
  assert.equal(validateProduct({ id: 'PRD-001', name: 'Teclado atualizado', category: 'Periféricos', quantity: 2, minimum: 1, price: 89.9 }, [{ id: 'PRD-001' }], 'PRD-001'), '');
});

test('impede alterar para o código de outro produto', () => {
  assert.equal(validateProduct({ id: 'PRD-002', name: 'Teclado', category: 'Periféricos', quantity: 2, minimum: 1, price: 89.9 }, [{ id: 'PRD-001' }, { id: 'PRD-002' }], 'PRD-001'), 'Esse código já está sendo utilizado por outro produto.');
});

test('formata valores em reais', () => {
  assert.match(formatCurrency(1250), /1\.250,00/);
});
