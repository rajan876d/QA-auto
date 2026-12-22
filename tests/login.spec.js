import { test, expect } from '@playwright/test';


// test.beforeEach(async ({ page }) => {
//   await page.goto('https://thinking-tester-contact-list.herokuapp.com');
// })

test('login test', async ({ page }) => {
  
  await page.goto('https://thinking-tester-contact-list.herokuapp.com');

    await page.getByPlaceholder('Email').fill('rajandongol123@gmail.com');
    await page.getByPlaceholder('Password').fill('@Dmin123');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/contactList');
});

test('click on APi document', async ({page}) =>{
  await page.goto('https://thinking-tester-contact-list.herokuapp.com');
  await page.getByRole('link', { name: 'here' }).click();
  await expect(page).toHaveURL('https://documenter.getpostman.com/view/4012288/TzK2bEa8');
});

