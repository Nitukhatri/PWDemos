import { test, expect } from '../fixtures/employeeFixture';

test('Verify employee name', async ({ employee }) => {

    console.log(employee.name);
    expect(employee.name).toBe('John');

});

test('Verify employee email', async ({ employee }) => {

    console.log(employee.email);
    expect(employee.email).toBe('john@gmail.com');

});

test('Verify employee department', async ({ employee }) => {

    console.log(employee.department);
    expect(employee.department).toBe('QA');

});