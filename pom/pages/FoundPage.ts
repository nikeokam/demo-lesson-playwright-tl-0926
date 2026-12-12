import { Locator, Page, expect } from '@playwright/test'
import { Input } from '../atoms/Input'
import { BasePage } from './BasePage'

export class FoundPage extends BasePage {
  readonly page: Page
  readonly orderDetailsBlock: Locator
  readonly customerName: Input
  readonly customerPhone: Input
  readonly comment: Input

  constructor(page: Page) {
    super(page)
    this.page = page
    this.orderDetailsBlock = page.locator('.order-details')
    this.customerName = new Input(page, 'customerName-value')
    this.customerPhone = new Input(page, 'customerPhone-value')
    this.comment = new Input(page, 'comment-value')
  }

  async checkFoundPageVisible(visible = true): Promise<void> {
    await expect(this.orderDetailsBlock).toBeVisible({ visible })
  }

}
