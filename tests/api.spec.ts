// import {test, expect} from '@playwright/test'

// const BASE_URL = 'https://your-real-api.com'

// test.describe('CRUD',() => {

// test('POST', async({ request }) => {

// const response = await request.post('${BASE_URL}/posts', {
//     data: {
//         title: 'chained post',
//       body: 'lifecycle test',
//       userId: 1,
//     },
// });
// expect(response.status()).toBe(201)
// const body = await response.json()
// expect(body.title()).toContainText('chained post')

// });

// });


// import { test, expect} from '@playwright/test'

// const BASE_URL = 'https://your-real-api.com'

// test('post', async({ request }) => {

// const response = await request.post('${BASE_URL}/posts' , {
//     data: {
//         name: 'John',
//         id : 1,

//     }
// });

// expect(response.status()).toBe(201)
// const body = await response.json()
// expect(body.name()).toContainText('John')
// let respid : String

// respid = body.id;

// })