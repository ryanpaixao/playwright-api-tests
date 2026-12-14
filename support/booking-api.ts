import { expect, APIRequestContext } from "@playwright/test";

export const newBooking = {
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

export async function createBooking(request: APIRequestContext) {
  const res = await request.post('/booking', { data: newBooking });

  expect(res.ok(), `create failed: ${res.status()}`).toBeTruthy();
  return res.json() as Promise<{ bookingid: number; booking: typeof newBooking }>;
};

export async function getToken(request: APIRequestContext) {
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
};
