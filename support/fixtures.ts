import { test as base } from '@playwright/test';
import { createBooking, getToken, newBooking } from './booking-api';

type Fixtures = {
  authToken: string;
  booking: { bookingid: number; booking: typeof newBooking };
};

export const test = base.extend<Fixtures>({
  authToken: async ({ request }, use) => {
    await use(await getToken(request));
  },
  booking: async({ request, authToken }, use) => {
    const created = await createBooking(request);
    await use(created);
    // Teardown: delete the booking after the test
    await request.delete(`/booking/${created.bookingid}`, {
      headers: { Cookie: `token=${authToken}` },
    });
  },
});

export { expect } from '@playwright/test';