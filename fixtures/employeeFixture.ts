import { test as base, expect } from '@playwright/test';

type Employee = {
    name: string;
    email: string;
    department: string;
};

export const test = base.extend<{
    employee: Employee;
}>({

    employee: async ({}, use) => {

        // Setup: Prepare test data

        const employee = {
            name: 'John',
            email: 'john@gmail.com',
            department: 'QA'
        };

        await use(employee);

        // Teardown

        console.log('Employee fixture completed');

    }

});

export { expect };