import { test, expect, devices } from '@playwright/test';


test('banner page sign in test', async ({ page }) => {
    await page.goto('https://website-preprod.homelane.com/');
    await expect(page).toHaveTitle(/HomeLane/);
    await page.locator('#bfc-form-container').getByRole('textbox', { name: 'Enter your name' }).click();
    await page.locator('#bfc-form-container').getByRole('textbox', { name: 'Enter your name' }).fill('testrama');
    await page.locator('#bfc-form-container').getByRole('textbox', { name: 'Enter your mobile number' }).click();
    await page.locator('#bfc-form-container').getByRole('textbox', { name: 'Enter your mobile number' }).fill('6010001025');
    await page.locator('div').filter({ hasText: /^Select Property Location$/ }).nth(2).click();
    await page.locator('#city_dropdown_0').click();
    await page.locator('#bfc-form-container div').filter({ hasText: /^Book 3D Design Session$/ }).click();
    await page.getByRole('textbox', { name: 'Enter OTP' }).click();
    await page.getByRole('textbox', { name: 'Enter OTP' }).fill('6633');
    await page.getByRole('button', { name: 'SUBMIT' }).click();
    await page.getByText('Apartment').click();
    await page.getByRole('button', { name: '2BHK' }).click();
    await page.locator('.BFC_flowSteps_selectProperty_area__1L1yy').click();
    await page.getByRole('textbox', { name: 'Search your property' }).fill('testYantr');
    await page.getByText('Test yantraSouth End Circle,').click();
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(5000);
    // Click "Rent Out" within its planning options container
    const planningElement = page.locator('.BFC_flowSteps_planingOptions_section__3nolj').getByRole('button', { name: 'Rent Out' });
    await planningElement.waitFor({ state: 'visible' });
    await planningElement.click();
    const interiorType = page.locator('.BFC_flowSteps_interiorsType_section__2Odju').getByRole('button', { name: 'End-to-end Interiors' });
    await interiorType.waitFor({ state: 'visible' });
    await interiorType.click();
    await page.locator('.BFC_flowSteps_selectOption_section__32fyK').getByText('Select Budget').click();
    const selectBudget = page.locator('#budgetDropValueStep_2');
    await selectBudget.waitFor({ state: 'visible' });
    await selectBudget.click();
    await page.locator('.BFC_flowSteps_selectOption_section__32fyK').getByText('Select Possession').click();
    const selectPossition = page.locator('#possession_month_dropdown_1');
    await selectPossition.waitFor({ state: 'visible' });
    await selectPossition.click();
    const nextBtn = page.locator('#nextAndBack_optionStep2').getByRole('button', { name: 'Next' });
    await expect(nextBtn).toBeEnabled();
    await nextBtn.click();

    await page.locator('.BFC_flowSteps_selectOption_section__32fyK').filter({ hasText: 'Select Experience Centre' }).click();
    // Select the first experience centre option from the dropdown list
    await page.getByText('Test Showroom Bangalore - Electronic City').click();
    await page.locator('.BFC_flowSteps_selectMeeting_dateAndTime__3-mtW ').filter({ hasText: /^Select date$/ }).click();
    const dateButton = page.getByRole('button', { name: 'Choose Sunday, November 23rd, 2025' });
    await dateButton.waitFor({ state: 'visible' });
    await dateButton.click();
    await page.locator('#time_dropdown').getByText('Select time slot').click();

    const timeSlot = page.locator('.BFC_flowSteps_dropdown_options__3h23k').nth(2);
    await timeSlot.waitFor({ state: 'visible' });
    await timeSlot.click();
    await page.locator('#nextAndBack_optionStep3').getByRole('button', { name: 'BOOK FREE DESIGN SESSION' }).click();
    await page.waitForTimeout(5000);
});