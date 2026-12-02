import { test, expect } from '@playwright/test';

test('API is up', async ({ request }) => {
  const res = await request.get('/ping');
  expect(res.status()).toBe(201);
});