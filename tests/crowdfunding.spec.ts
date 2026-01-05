// https://harveztcirkle.netlify.app/

import { test, expect } from '@playwright/test';

test('home page shows login and signup links', async ({ page }) => {
    await page.goto('https://harveztcirkle.netlify.app/');
    await expect(page.getByRole('link', {name: 'Log Out'})).toBeHidden();
    await expect(page.getByRole('navigation')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Login' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sign up' })).toHaveCount(2);
});

test('user can log in', async ({ page }) => {
    await page.goto('https://harveztcirkle.netlify.app/');
    await expect(page.getByRole('link', {name: 'Log Out'})).toBeHidden();
    await page.getByRole('link', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Login to Your Account' })).toBeVisible();
    await page.getByLabel('username').fill('test123');
    await page.getByLabel('password').fill('password');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('link', {name: 'Logout'})).toBeVisible();
    await expect(page.getByRole('link', {name: 'My Details'})).toBeVisible();
    await expect(page.getByRole('link', { name: 'Create Project' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Login' })).toBeHidden();
});
