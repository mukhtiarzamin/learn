import { Page } from '@playwright/test';

export abstract class BasePage {

    protected readonly page: Page;

    constructor(page: Page) {

        this.page = page;
    }

    protected async navigate(url: string) {

        await this.page.goto(url);
    }

    protected async click(locator: string) {

        await this.page.locator(locator).click();
    }

    protected async type(
        locator: string,
        text: string) {

        await this.page.locator(locator)
            .fill(text);
    }
}