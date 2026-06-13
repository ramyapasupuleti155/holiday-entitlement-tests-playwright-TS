import {Page, Locator, expect } from '@playwright/test';
import { ENV } from '../Config/Env';

export class BasePage {
    constructor(public page: Page) {} 
    /**
     * Returns the first visible locator from the candidate list
     * Iterates each candidate in order; throws if none are visible. 
     */   
    protected async findFirstVisble(candidates:string[]): Promise<Locator>{
     for (let i=0; i< candidates.length;i++){
     const xpath = candidates[i];
     const locator = this.page.locator(`xpath=${xpath}`);
     try{
        await locator.waitFor({state: 'visible', timeout: 10000});
        console.log(`visible element [${i+1}/${candidates.length}] found for xpath: ${xpath}`);
        return locator;
        }catch{
        console.log(`element [${i+1}/${candidates.length}] not visible for xpath: ${xpath}`);
        }
     }
        throw new Error(
            `none of the provided locators were visible. tried ${candidates.length} locators: \n${candidates.join('\n')}`
        );
}

/**
 *Use to Click elements
 * @param {string[]} candidates
 * @return {*}  {Promise<void>}
 * @memberof BasePage
 */
async click(candidates: string[]): Promise<void>{
    const element = await this.findFirstVisble(candidates);
    await element.click();
}
/**
 * It gets the text of an element
 * @param {string[]} candidates
 * @return {*}  {Promise<string>}
 * @memberof BasePage
 */
async getText(candidates: string[]): Promise<string>{
    const element = await this.findFirstVisble(candidates);
    return await element.textContent() ?? '';
}
/**
 *Method to verify Page Header
 * @param {string[]} candidates
 * @param {string} expectedText
 * @return {*}  {Promise<void>}
 * @memberof BasePage
 */
async verifyHeading(candidates: string[], expectedText: string): Promise<void>{
    const actualHeading = await this.findFirstVisble(candidates);
    await expect(actualHeading).toContainText(expectedText);
}
/**
 *To Enter Text in Input Value
 * @param {string[]} candidates
 * @param {string} value
 * @return {*}  {Promise<void>}
 * @memberof BasePage
 */
async type(candidates: string[], value: string): Promise<void>{
    const element = await this.findFirstVisble(candidates);
    await element.fill(value);
}
/**
 *Verifying visibility of an element
 *
 * @param {string[]} candidates
 * @return {*}  {Promise<boolean>}
 * @memberof BasePage
 */
async isvisible(candidates: string[]): Promise<boolean>{
    const element = await this.findFirstVisble(candidates);
    return element.isVisible();
}
/**
 *Navigate to Specific Url
 * @param {string} path
 * @return {*}  {Promise<void>}
 * @memberof BasePage
 */
async goto(path: string): Promise<void>{
    await this.page.goto(path);
}
}
