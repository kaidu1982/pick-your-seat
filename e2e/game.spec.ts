import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test('13명의 자리 뽑기, 좌석표 PNG 저장, 새 게임 시작', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('response', (response) => {
        if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
    });
    await page.clock.install();
    await page.goto('./');

    const newVersionBanner = page.getByRole('banner', { name: '새 버전 안내' });
    await expect(newVersionBanner).toContainText('이 게임은 구 버전입니다.');
    const newVersionLink = newVersionBanner.getByRole('link', { name: '새 3D 버전으로 이동' });
    await expect(newVersionLink).toBeVisible();
    await expect(newVersionLink).toHaveAttribute(
        'href',
        'https://jennifersoft.github.io/pick-your-seat/'
    );

    const start = page.getByText('시작하기', { exact: true });
    const members = page.locator('.member-item');
    const emptySeats = page.locator('img[src*="/seat/empty_"]');
    await start.click();
    await expect(members).toHaveCount(13);
    await expect(emptySeats).toHaveCount(13);

    for (const member of await members.all()) {
        const name = (await member.locator('span').innerText()).toLowerCase();
        await member.locator('img[src$="/start.svg"]').click();
        // Run every movement tick, including the longest route around the office.
        await page.clock.runFor(18_000);
        await page.locator('img[src*="/card/"]').click();
        const seat = page.locator(`img[src*="/seat/${name}_"]`);
        await expect(seat).toBeVisible();
        await expect(seat).toHaveJSProperty('complete', true);
        await expect(seat).not.toHaveJSProperty('naturalWidth', 0);
        await page.locator('.member-action .container > svg').click();
    }

    await expect(emptySeats).toHaveCount(0);
    await expect(page.getByText('모두 자리를 찾으셨네요.')).toBeVisible();
    const pendingDownload = page.waitForEvent('download');
    await page.getByText('이미지 내려받기').click();
    const download = await pendingDownload;
    expect(download.suggestedFilename()).toBe('jennifer-rnd-seats.png');
    const png = await readFile(await download.path());
    expect(png.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
    expect(png.readUInt32BE(16)).toBe(872);
    expect(png.readUInt32BE(20)).toBe(672);

    await page.getByText('게임 다시하기').click();
    await expect(start).toBeVisible();
    // A stale drawing timer would try to access the unmounted canvas here.
    await page.clock.runFor(1_000);
    await start.click();
    await expect(emptySeats).toHaveCount(13);
    await expect(members.locator('img[src$="/start.svg"]')).toHaveCount(13);
    expect(errors).toEqual([]);
});
