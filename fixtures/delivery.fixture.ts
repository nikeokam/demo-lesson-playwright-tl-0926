import { expect, test as base } from '@playwright/test'
import { USERNAME, PASSWORD, BASE_API, loginPath, orderPath } from '../config/env-data'
import { OrderPage } from '../pom/pages/OrderPage'


type Fixtures = {
  testFixture: {result: number}
  OrderCreation: OrderPage
  auth: { jwt: string }
  orderId: string
}

export const test = base.extend<Fixtures>({
  //  testFixture: async (_, use)=>{
  //    console.log('fixture used!')
  //
  //    const result = 1+1;
  //    await use({result})
  //  },

  auth: async ({ request }, use) => {
    const response = await request.post(`${BASE_API}${loginPath}`, {
      data: {
        username: USERNAME,
        password: PASSWORD,
      },
    })

    const jwt = await response.text()

    await use({ jwt })
  },

  OrderCreation: async ({ context, auth }, use) => {
    await context.addInitScript(
      ({ jwt, lang }) => {
        localStorage.setItem('jwt', jwt)
        localStorage.setItem('i18nextLng', lang)
      },
      { jwt: auth.jwt, lang: 'et' },
    )

    const page = await context.newPage()
    const OrderCreation = new OrderPage(page);
    await OrderCreation.goto();

    await use(OrderCreation)
  },

  orderId: async ({ auth, request }, use) => {
    // Order ID fixture: Create an order and expose the orderId
    const response = await request.post(`${BASE_API}${orderPath}`, {
      data: {
        status: 'OPEN',
        customerName: 'ab',
        customerPhone: 'denego',
        comment: 'cruentus',
        id: 20834,
      },
      headers: {
        Authorization: `Bearer ${auth.jwt}`,
      },
    })

    const responseData = await response.json()
    const orderId = responseData.id


    expect(response.ok()).toBeTruthy()
    expect(orderId).toBeTruthy()
    await use(orderId)
    console.log('order created with id: ', orderId)
  },
})


