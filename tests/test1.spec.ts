// import{test, expect} from '@playwright/test'

// test('Login', async({ page }) => {
//     await page.goto('https://www.tecsys.com/');
//    await page.locator('a[href*="speak-to-an-expert"]').filter({visible: true}).first().click();
//    console.log("Hello from Playwright!");
// //    await page.getByRole('link' , { name :'Speak to an expert' }).filter({visible: true}).first().click();
//    console.log("Hello from other world!");
//     await page.locator('input[id*="firstname"]').fill('John');
//     await page.locator('input[id*="lastname"]').fill('Doe');
//     await page.locator('input[id*="email"]').fill('johndoe@dfgdfg.com');
//     await page.getByText(/I agree/i).check();
//     // await page.getByLabel('Submit');
//     await expect(page).toHaveTitle(/Supply/);
//     await expect(page). toHaveURL(/tecsys/) ;
//     await page.screenshot({path: 'screenshot.png'})
// } )

// import {test, expect} from '@playwright/test'

// test('test2' , async({ page }) => {

//     await page.goto('https://www.tecsys.com/');
//     await page.locator('a[href*="https://www.tecsys.com/platform/overview?hsLang=en"]').filter({visible:true}).first().hover();
//     await page.getByText('Platform overview').filter({visible:true}).first().waitFor({ state: 'visible' })
//     await page.getByText('Platform overview').filter({visible:true}).first().click();
//     const Heading = await page.getByText('Tecsys Elite').first().filter({visible:true});
//     await expect(Heading).toContainText('Tecsys Elite');

// })


// import {test, expect} from'@playwright/test'

// test('Careers', async({ page }) => {

// await page.goto('https://www.tecsys.com/')
// await page.locator('li.menu_link_item.item-has-children mega_menu_parent', {hasText : "About us"}).filter({visible:true}).first().click();
// await page.getByText('Careers').filter({visible:true}).first().waitFor({state:'visible'})
// await page.getByText('Careers').filter({visible:true}).first().click();
// await page.getByText(/Join our team/i).filter({visible:true}).first().click();
// await page.locator('//input[@type="search"]').filter({visible:true}).first().fill('QA Analyst');

// await expect(page).toHaveTitle(/Careers/i);
// await expect(page).toHaveURL(/career-opportunities/i);

// await page.locator('//li[@data-job="QAAnalyst"]' , {hasText: 'QA Analyst'}).filter({visible:true}).first().click();

// await newPage.waitForLoadState();

// await expect(newpage).toHaveTitle(/QA Analyst/i);


// });