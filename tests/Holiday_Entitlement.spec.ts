import {test, expect} from '@playwright/test';
import { HolidayEntitlementPage } from '../Pages/HolidayEntitlementPage';
import { holidayScenarios } from '../Data/holidayScenario';

/**
   *Verifying Holiday Calculation Function
*/
test.describe('Holiday Entitlement Calculator', () => {
    for (const scenario of holidayScenarios) {
        test(scenario.description, async ({page}) => {
            const holiday = new HolidayEntitlementPage(page);
            await holiday.open();
            await holiday.verifystartPageHeading();
            await holiday.startCalculator();
            await holiday.completeHolidayCalculation(scenario);

            if(scenario.expectsError){
                //negative path
                expect(await holiday.isErrorDisplayed()).toBeTruthy();
                if(scenario.expectsError){
                    const errorText = await holiday.getErrorText();
                    expect(errorText).toContain(scenario.expectedError);
                }
            }else{
                //positive result
                await holiday.verifyResultsPageHeading();
                const result = await holiday.getResultText();
                expect(result).toContain(scenario.expectedResult);
            }
        });
    }
});