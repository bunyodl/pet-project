import { APP_NAME } from '@/shared/config/app-name';

describe('APP_NAME', () => {
    it('is the product name shown in the app', () => {
        expect(APP_NAME).toBe('Greyball');
    });
});
