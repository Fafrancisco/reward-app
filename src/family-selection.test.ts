import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initialFamily } from './family-selection';

test('abre automaticamente a única família, mesmo sem escolha guardada', () => {
 assert.equal(initialFamily([{id:'a'}], null), 'a');
});
test('lembra a escolha quando ainda pertence à conta', () => {
 assert.equal(initialFamily([{id:'a'}, {id:'b'}], 'b'), 'b');
});
test('não abre uma família à qual a conta deixou de ter acesso', () => {
 assert.equal(initialFamily([{id:'a'}, {id:'b'}], 'c'), '');
 assert.equal(initialFamily([], 'c'), '');
 assert.equal(initialFamily([{id:'a'}], 'c'), 'a');
});
test('pede escolha quando existem várias famílias e nenhuma está guardada', () => {
 assert.equal(initialFamily([{id:'a'}, {id:'b'}], null), '');
});
