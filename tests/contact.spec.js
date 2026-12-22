import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageobject/login.po.js';
const testData = require('../fixtures/login.json');
import { ContactPage } from '../pageobject/contact.po.js';
const contactTestData = require('../fixtures/contact.json');
const { authenticateUser, createEntity, getEntity, deleteEntity } = require('../utils/helper.spec.js');

test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await page.goto('/');
    await login.login(testData.validUser.Email, testData.validUser.Password);
    await login.verifyValidLogin();

});
test.describe('Contact testcases', () => {
    test('Contact Add Test', async ({ page }) => {
        const contactData = contactTestData.contactData;
        const contact = new ContactPage(page);
        await contact.contactAdd(
            contactData.firstName,
            contactData.lastName,
            contactData.dateOfBirth,
            contactData.email,
            contactData.phone,
            contactData.address,
            contactData.city,
            contactData.state,
            contactData.postal,
            contactData.country
        );

        await contact.viewContact(
            contactData.firstName,
            contactData.lastName
        );

        await contact.validateContactCreated(
            contactData.firstName,
            contactData.lastName,
            contactData.dateOfBirth,
            contactData.email,
            contactData.phone,
            contactData.address,
            contactData.city,
            contactData.state,
            contactData.postal,
            contactData.country
        );
        // const id = await getEntity(accessToken, '/contacts', { request });
        // await deleteEntity(accessToken, '/contacts', id, { request });
    });


    test('Contact Edit Test', async ({ page, request }) => {
        const Data = {
            firstName: "Sajan",
            lastName: "Maharjan",
            dob: "2004-01-01",
            email: "rajan@gmail.com",
            phone: "9876512345",
            address: "Kathmandu",
            city: "Kathmandu",
            state: "Bagmati",
            postal: "12345",
            country: "Nepal"
        };

        const contact = new ContactPage(page);

        const accessToken = await authenticateUser(testData.validUser.Email, testData.validUser.Password, { request });
        await createEntity(Data, accessToken, '/contacts', { request });
        await page.reload();

        await contact.viewContact(Data.firstName, Data.lastName);

        await contact.contactEdit({
            ...Data,
            lastName: contactTestData.editContact.lastName
        });

        await contact.validateContactEdited(
            Data.firstName,
            contactTestData.editContact.lastName
        );
    });

test.only('Contact Delete Test', async ({ page, request }) => {
    const data ={
     "firstName": "Rajan",
    "lastName": "Dongol",
    "birthdate": "2005-01-15",
    "email": "rajandongol1@gmail.com",
    "phone": "2025550198",
    "address": "100  Street",
    "address2": "Suite 2",
    "city": "Kathmandu",
    "state": "Dk",
    "postal": "90210",
    "country": "Nepal"
    }
    const contact = new ContactPage(page);
    const accesssToken = await authenticateUser(testData.validUser.Email, testData.validUser.Password, { request });
    const id = await createEntity(data, accesssToken, '/contacts', { request });
    await page.reload();
    await contact.viewContact(data.firstName, data.lastName);
    await deleteEntity(accesssToken, '/contacts', id, 200, { request });
    await page.reload();
    await expect(page.getByRole('row').filter({ hasText: `${data.firstName} ${data.lastName}` })).toHaveCount(0);
});

});
