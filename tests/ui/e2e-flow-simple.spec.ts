import { test } from '../../fixtures/delivery.fixture'
import { LoginPage } from '../../pom/pages/LoginPage'
import { faker } from '@faker-js/faker/locale/en'
import { PASSWORD, USERNAME } from '../../config/env-data'
import { OrderPage } from '../../pom/pages/OrderPage'
import { FoundPage } from '../../pom/pages/FoundPage'

test('TL-17-1 signIn button disabled when incorrect data inserted', async ({ page }) => {
  const loginPage = new LoginPage(page)
  await loginPage.open()
  await loginPage.usernameField.fill(faker.lorem.word(2))
  await loginPage.passwordField.fill(faker.lorem.word(7))
  await loginPage.signInButton.checkVisible()
  await loginPage.signInButton.checkEnabled(false)
})

test('TL-17-2 login with correct credentials and verify order creation page', async ({ page }) => {
  const loginPage = new LoginPage(page)
  const orderCreationPage = new OrderPage(page)

  await loginPage.open()
  await loginPage.signIn(USERNAME, PASSWORD)
  await orderCreationPage.statusButton.checkVisible()
  await orderCreationPage.usernameField.checkVisible()
  await orderCreationPage.phoneField.checkVisible()
  await orderCreationPage.commentField.checkVisible()
})

test('TL-23-1 verify created order', async ({ OrderCreation }) => {
  await OrderCreation.statusButton.checkVisible()
  await OrderCreation.usernameField.checkVisible()
  await OrderCreation.phoneField.checkVisible()
  await OrderCreation.commentField.checkVisible()

  await OrderCreation.usernameField.fill(faker.lorem.word(2))
  await OrderCreation.phoneField.fill(faker.lorem.word(7))
  await OrderCreation.commentField.fill(faker.lorem.word(7))
  await OrderCreation.createOrder()

  await OrderCreation.popupButton.checkVisible()
})

test('TL-23-2 search created order by ID', async ({ OrderCreation, orderId }) => {
  await OrderCreation.statusButton.click()
  await OrderCreation.searchOrderInput.fill(orderId)
  await OrderCreation.searchButton.click()

  const foundPage = new FoundPage(OrderCreation.page)

  await foundPage.customerName.toHaveText('ab')
  await foundPage.customerPhone.toHaveText('denego')
  await foundPage.comment.toHaveText('cruentus')
})
