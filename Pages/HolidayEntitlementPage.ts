import {Page} from '@playwright/test';
import { BasePage } from './BasePage';
import locators from '../Locators/HolidayEntitlement.json';
import { HolidayScenario, holidayScenarios, irregularHoursValueMap} from '../Data/holidayScenario';

export class HolidayEntitlementPage extends BasePage {
    constructor(page: Page){
        super(page);
    }
    /**
     *Navigate to Base Url
    */
    async open(): Promise<void>{
        await this.goto('/calculate-your-holiday-entitlement');
    }
    /**
     *Verifying Page Header
    */
    async verifystartPageHeading(): Promise<void>{
        await this.verifyHeading(locators.startpage.title, 'Calculate holiday entitlement');
    }
    /**
     *Verifying Irregular Page Header
    */
    async verifyIrregularPageHeading(): Promise<void>{
        await this.verifyHeading(locators.irregularHours.title, 'Does the employee work irregular hours or for part of the year?');
    }
    /**
     *Verifying Calculation Basis Page Header
    */
    async verifyCalculationBasisPageHeading(): Promise<void>{
        await this.verifyHeading(locators.calculationBasis.title, 'Is the holiday entitlement based on:');
    }
    /**
     *Verifying Result Page Header
    */
    async verifyResultsPageHeading(): Promise<void>{
        await this.verifyHeading(locators.result.title, 'Information based on your answers');
    }
    /**
     *Verifying Period Page Header
    */
    async verifyPeriodPageHeading(): Promise<void>{
        await this.verifyHeading(locators.period.title, 'Do you want to work out holiday:');
    }
    /**
     *Clicking Start button
    */
    async startCalculator(): Promise<void>{
        await this.click(locators.startpage.startNowButton);
    }
    /**
     *Selecting Irregular radio otion and click continue
    */
    async selectByValue(value: string): Promise<void>{
        const xpath = locators.common.radioByValue.replace('{value}', value);
        console.log('Selecting radio butto xpath:', xpath)
        await this.click([xpath]);
    }
    /**
     *Clicking Continue Button 
    */
    async clickContinue(): Promise<void>{
            await this.click(locators.common.ContinueButton);
    }
    /**
     *Enter Input Value
    */
    async enterInputValue(value: string | string[]): Promise<void>{
        const values = Array.isArray(value) ? value : [value];
        if (values.length === 1) {
            return this.type(locators.daysInput.daysWorkedField, values[0]);
        }

        const inputXpath = locators.daysInput.daysWorkedField[1];
        const inputs = this.page.locator(`xpath=${inputXpath}`);
        const count = await inputs.count();

        for (let i = 0; i < values.length && i < count; i++) {
            await inputs.nth(i).fill(values[i]);
        }
    }
    /**
     *Choose Calender date
    */
    async enterDate(date: {day:string; month:string; year:string}): Promise<void>{
        await this.type(locators.dateInput.day, date.day);
        await this.type(locators.dateInput.month, date.month);
        await this.type(locators.dateInput.year, date.year);
        await this.clickContinue();
    }
    /**
     *Verifying Error display
    */
    async isErrorDisplayed(): Promise<boolean>{
        try{
            await this.findFirstVisble([locators.error.errorSummary]);
            return true;
        }catch{
            return false;
        }
    }
    /**
     *Verifying PError details
    */
    async getErrorText(): Promise<string>{
        const el = await this.findFirstVisble([locators.error.errorSummary]);
        return (await el.textContent())?.trim() ?? '';
    }
    /**
     *Complete flow for calculation info
    */
    async completeHolidayCalculation(scenario: HolidayScenario): Promise<void>{
        // Irregular hours selection
        await this.verifyIrregularPageHeading();
        await this.selectByValue(irregularHoursValueMap[scenario.irregularHours]);
        await this.clickContinue();

        //Branch based on irregular hours or not
        switch(scenario.irregularHours){
            case 'yes':
                await this.completeRegularFlow(scenario)
                break;
            case 'no':
                await this.completeRegularFlow(scenario)
                break;
            default:
                throw new Error(`unexpected irregularHours value ${scenario.irregularHours} in scenario ${scenario.description}`);
        }   
    }
    /**
     *Logic for claculation related scenarios data
    */
     private async completeRegularFlow(scenario: HolidayScenario): Promise<void>{
        if(scenario.calculationBasis){
            await this.verifyCalculationBasisPageHeading();
            await this.selectByValue(scenario.calculationBasis);
            await this.clickContinue();
        }
        if(scenario.period){
            await this.selectByValue(scenario.period);
            await this.clickContinue();
        }
        if(scenario.startDate){
            await this.enterDate(scenario.startDate);
        }
        if(scenario.leaveDate){
            await this.enterDate(scenario.leaveDate);
        }
        if(scenario.leaveYearStartDate){
            await this.enterDate(scenario.leaveYearStartDate);
        }
        if (scenario.inputValue !== undefined) {
            if (scenario.secondInputValue !== undefined) {
                await this.enterInputValue([scenario.inputValue, scenario.secondInputValue]);
            } else {
                await this.enterInputValue(scenario.inputValue);
            }
            await this.clickContinue();
        }
        }
        /**
         *Verifying Result Text
        */
        async getResultText(): Promise<string>{
            const element = await this.findFirstVisble(locators.result.summary);
            return (await element.textContent())?.trim() ?? '';
        }   
}