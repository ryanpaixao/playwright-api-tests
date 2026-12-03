import { test, expect, APIRequestContext } from '@playwright/test';

const newBooking = {
  firstname: 'Ryan',
  lastname: 'Tester',
  totalprice: 150,
  depositpaid: true,
  bookingdates: {
    checkin: '2027-01-10',
    checkout: '2027-01-15'
  },
  additionalneeds: 'Breakfast'
};

async function createBooking(request: APIRequestContext) {
  const res = await request.post('/booking', { data: newBooking });

  expect(res.ok()).toBeTruthy();
  return res.json(); // { bookingid, booking }
}

async function getToken(request: APIRequestContext) {
  const res = await request.post('/auth', {
    data: { 
      username: 'admin',
      password: 'password123'
    }
  });

  expect(res.ok()).toBeTruthy();
  const body = await res.json();
  expect(body, 'login failed: ' + JSON.stringify(body)).toHaveProperty('token');

  return body.token as string;
}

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

  test('PUT /booking/:id updates a booking with an auth token', async ({ request }) => {
    // Arrange: each test creates its own data, so tests don't depend on each other
    const { bookingid } = await createBooking(request);
    const token = await getToken(request);
    const updated = {
      ...newBooking,
      firstname: 'Updated',
      totalprice: 200
    };

    // Act
    const res = await request.put(`/booking/${bookingid}`, {
      headers: { Cookie: `token=${token}` },
      // headers: { Authorization: 'Basic YWRtaW46cGFzc3dvcmQxMjM=' }, // base64 encoded "admin:password123"
      data: updated,
    });

    // Assert
    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject(updated);
  });
});