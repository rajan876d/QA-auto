import {test, expect } from '@playwright/test';
import { LoginPage } from '../pageobject/login.po.js'; 

const testData = require('../fixtures/login.json');

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    
})

test.describe('valid login tests',() => {
    test('Login using valid credentials', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login(testData.validUser.name, testData.validUser.password);
        await login.verifyValidLogin();
    });
})

test.describe('invalid login tests', () => {
    test('Login using invalid credentials', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login(testData.invalidUser.name, testData.invalidUser.password);
        await login.verifyInvalidLogin();
        
    });

       test('Login using valid username and invalid password', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login(testData.validUser.name, testData.invalidUser.password);
        await login.verifyInvalidLogin();
    });

         test('Login using invalid username and valid password', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login(testData.invalidUser.name, testData.validUser.password);
        await login.verifyInvalidLogin();
    });

        test('Login using empty username and password', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login("","");
        await login.verifyInvalidLogin();
    });

        test('Login using valid username and empty password', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login(testData.validUser.name,"");
        await login.verifyInvalidLogin();
    });

        test('Logining using empty username and valid password', async ({ page }) => {
        const login = new LoginPage(page);
        await login.login("", testData.validUser.password);
        await login.verifyInvalidLogin();
    });
})

