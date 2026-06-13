import * as dotenv from 'dotenv';
dotenv.config();

export const ENV = {
    browser:(process.env.BROWSER ?? 'chrome').toLowerCase(),
    baseURL: process.env.BASE_URL ?? 'https://www.gov.uk',
    retryCount: parseInt(process.env.RETRY_COUNT ?? '4')
};