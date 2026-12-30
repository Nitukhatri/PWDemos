import { test, expect } from '@playwright/test';


test.beforeEach('BeforeEach', async () => {
    console.log('This is Before Each.....');
});

test.afterEach('AfterEach', async () => {
    console.log('This is After Each.....');

});

test.beforeAll('BeforeAll', async () => {
    console.log('This is Before All.....');
});

test.afterAll('AfterAll', async () => {
    console.log('This is After All.....');

});


test('Test1', async () => {

    console.log('Test 1.....');

});

test('Test2', async () => {

    console.log('Test 2.....');

});

test('Test3', async () => {

    console.log('Test 3.....');

});

test('Test4', async () => {

    console.log('Test 4.....');

});

test('Test5', async () => {

    console.log('Test 5.....');

});

