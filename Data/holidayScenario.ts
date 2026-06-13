export interface HolidayScenario {
    description: string;
    irregularHours: 'yes' | 'no';
    calculationBasis?: 'days-worked-per-week' | 'hours-worked-per-week' | 'annualised-hours' | 'compressed-hours' | 'shift-worker';
    period?: 'full-year' | 'starting' | 'leaving' | 'starting-and-leaving';
    inputValue?: string;
    secondInputValue?: string;
    thirdInputValue?: string;
    startDate?: {day:string; month:string; year:string};
    leaveDate?: {day:string; month:string; year:string};
    leaveYearStartDate?: {day:string; month:string; year:string};
    expectsError?: boolean;
    expectedError?: string;
    expectedResult?: string;
}

export const irregularHoursValueMap: Record<'yes' | 'no', string> = {
    'yes': 'irregular-hours-and-part-year',
    'no': 'regular'
};

export const holidayScenarios: HolidayScenario[] = [
    {
        description: 'Full-time employee working 5 days',
        irregularHours: 'no',
        calculationBasis: 'days-worked-per-week',
        period: 'full-year',
        inputValue: '5',
        expectedResult: '28 days'
    },

    {
        description: 'Part-time employee working 3 days',
        irregularHours: 'no',
        calculationBasis: 'days-worked-per-week',
        period: 'full-year',
        inputValue: '3',
        expectedResult: '16.8 days'
    },

    {
        description: 'Employee working 1 day per week',
        irregularHours: 'no',
        calculationBasis: 'days-worked-per-week',
        period: 'full-year',
        inputValue: '1',
        expectedResult: '5.6 days'
    },

    {
        description: 'Employee working maximum 7 days per week',
        irregularHours: 'no',
        calculationBasis: 'days-worked-per-week',
        period: 'full-year',
        inputValue: '7',
        expectedResult: '28 days'
    },

    {
        description: 'Employee working 2 and half day equivalent',
        irregularHours: 'no',
        calculationBasis: 'days-worked-per-week',
        period: 'full-year',
        inputValue: '2.5',
        expectedResult: '14 days'
    },

    {
        description: 'Part-year employee working 5 days',
        irregularHours: 'no',
        calculationBasis: 'days-worked-per-week',
        period: 'starting',
        startDate: {day: '1', month: '3', year: '2026'},
        leaveYearStartDate: {day: '1', month: '1', year: '2026'},
        inputValue: '5',
        expectedResult: '23.5 days'
    },

    {
        description: 'Employee leaving part way through year',
        irregularHours: 'no',
        calculationBasis: 'days-worked-per-week',
        period: 'leaving',
        leaveDate: {day: '30', month: '6', year: '2026'},
        leaveYearStartDate: {day: '1', month: '1', year: '2026'},
        inputValue: '5',
        expectedResult: '13.9 days'
    },

    {
        description: 'Employee starting and leaving within same year',
        irregularHours: 'no',
        calculationBasis: 'days-worked-per-week',
        period: 'starting-and-leaving',
        startDate: {day: '1', month: '3', year: '2026'},
        leaveDate: {day: '30', month: '6', year: '2026'},
        inputValue: '4',
        expectedResult: '7.5 days'
    },

    {
        description: 'Annualised hours worker',
        irregularHours: 'no',
        calculationBasis: 'annualised-hours',
        period: 'full-year',
        expectedResult: '5.6 weeks'
    },

    // Negative / Validation Scenarios

    {
        description: 'Zero working days entered',
        irregularHours: 'no',
        calculationBasis: 'days-worked-per-week',
        period: 'full-year',
        inputValue: '0',
        expectsError: true,
        expectedError: 'There are only 7 days in a week. Please check and enter a correct value.'
    },

    {
        description: 'More than 7 working days entered',
        irregularHours: 'no',
        calculationBasis: 'days-worked-per-week',
        period: 'full-year',
        inputValue: '8',
        expectsError: true,
        expectedError: 'There are only 7 days in a week. Please check and enter a correct value.'
    },

    {
        description: 'Negative working days entered',
        irregularHours: 'no',
        calculationBasis: 'days-worked-per-week',
        period: 'full-year',
        inputValue: '-1',
        expectsError: true,
        expectedError: 'There are only 7 days in a week. Please check and enter a correct value.'
    },

    {
        description: 'Alphabetic input entered',
        irregularHours: 'no',
        calculationBasis: 'days-worked-per-week',
        period: 'full-year',
        inputValue: 'abc',
        expectsError: true,
        expectedError: 'There are only 7 days in a week. Please check and enter a correct value.'
    },

    {
        description: 'Special characters entered',
        irregularHours: 'no',
        calculationBasis: 'days-worked-per-week',
        period: 'full-year',
        inputValue: '@@@',
        expectsError: true,
        expectedError: 'There are only 7 days in a week. Please check and enter a correct value.'
    }
];