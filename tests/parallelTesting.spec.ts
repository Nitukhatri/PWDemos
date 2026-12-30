import { test, expect } from '@playwright/test';

// in serial mode only 1 worker execute the test in serial wise,test1,test2,test3,test4,test5
test.describe.configure({ mode: 'serial' })

// in parallel mode worker will assign as per config and test will execute parallely  
//test.describe.configure({mode : 'parallel'})

test.describe('Group1', async () => {

    test('Test1', async () => {

        console.log('Test 1.....');

    });

    test('Test3', async () => {

        console.log('Test 2.....');

    });

    test('Test4', async () => {

        console.log('Test 3.....');

    });

    test('Test5', async () => {

        console.log('Test 4.....');

    });

    test('Test2', async () => {

        console.log('Test 5.....');

    });

});

