import { test, expect } from '../support/fixtures';
import { newBooking, createBooking } from '../support/booking-api';

test.describe('Booking API', () => {
  test('GET /booking returns a list of booking ids', async ({ request }) => {
    const res = await request.get('/booking');
    expect(res.status()).toBe(200);

    const bookings = await res.json();
    expect(Array.isArray(bookings)).toBe(true);
    expect(bookings.length).toBeGreaterThan(0);
    expect(bookings[0]).toHaveProperty('bookingid');
  });

  test('POST /booking creates a booking', async ({ request }) => {
    const { bookingid, booking } = await createBooking(request);

    expect(typeof bookingid).toBe('number');
    expect(booking).toMatchObject(newBooking);
  });

  test('PUT /booking/:id updates a booking with an auth token', async ({ request, booking, authToken }) => {
    // Arrange: each test creates its own data, so tests don't depend on each other
    const updated = {
      ...newBooking,
      firstname: 'Updated',
      totalprice: 200
    };

    // Act
    const res = await request.put(`/booking/${booking.bookingid}`, {
      headers: { Cookie: `token=${authToken}` },
      data: updated,
    });

    // Assert
    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject(updated);
  });
});