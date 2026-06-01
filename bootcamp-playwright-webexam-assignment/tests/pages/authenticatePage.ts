import { Page, Locator, expect } from '@playwright/test';

export class AuthenticatePage {
    readonly authPage: Locator;

    constructor (private page : Page){
        this.authPage = page.locator('[text="IBM iX Store"]');
    }
    
}