import { describe, test } from '@e2e-dev/web';
import { expect } from 'e2e';

const MOBILE_VIEWPORT = { width: 390, height: 844 } as const;

describe('Home & i18n regression', () => {
  test('loads hero heading and header navigation links', async ({
    app,
    browser,
  }) => {
    await app.open('/');

    await expect(browser.locator('#hero h1')).toBeVisible();
    await expect(browser.locator('#hero h1')).toContainText(
      /Igor de Castro/i,
    );
    await expect(browser.locator('header nav a[href="#quests"]')).toBeVisible();
    await expect(browser.locator('header nav a[href="#arsenal"]')).toBeVisible();
    await expect(browser.locator('header nav a[href="#journey"]')).toBeVisible();
    await expect(browser.locator('header nav a[href="#riddle"]')).toBeVisible();
  });

  test('toggles PT/EN locale and switches UI copy', async ({
    app,
    browser,
    screen,
  }) => {
    await app.open('/');

    await screen
      .getByRole('button', { name: 'Alternar idioma para inglês' })
      .click();

    await expect(browser.locator('#hero h1')).toContainText(
      /Senior Full-Stack Engineer/i,
    );
    await expect(browser.locator('header nav a[href="#quests"]')).toContainText(
      /Projects/i,
    );
  });

  test('opens and closes mobile navigation drawer at 390x844', async ({
    app,
    browser,
    screen,
  }) => {
    await browser.setViewport(MOBILE_VIEWPORT);
    await app.open('/');

    await screen
      .getByRole('button', { name: 'Abrir menu de navegação' })
      .click();
    await browser.locator('#mobile-nav-menu').waitFor({ state: 'visible' });

    await browser.keyboard.press('Escape');

    await expect(browser.locator('#mobile-nav-menu')).toBeHidden();
  });
});

describe('Quests bookshelf & mobile regression', () => {
  test('desktop: clicking a QuestBook opens detail card without navigating away', async ({
    app,
    browser,
  }) => {
    await app.open('/');
    const initialUrl = await browser.url();

    await browser.locator('[data-quest-book="whitecoat"]').click();

    const currentUrl = await browser.url();
    expect(currentUrl).toBe(initialUrl);
    await expect(
      browser.locator('[data-quest-book="whitecoat"]'),
    ).toHaveAttribute('aria-pressed', 'true');
    await expect(browser.locator('#quest-panel-title')).toContainText(
      'Whitecoat Planning',
    );

    const visitLink = browser.locator('#quests article a[target="_blank"]');
    await expect(visitLink).toBeVisible();
    await expect(visitLink).toHaveAttribute('target', '_blank');
    await expect(visitLink).toHaveAttribute('href', /^https:\/\//);
  });

  test('desktop: category filter buttons filter quests', async ({
    app,
    browser,
    screen,
  }) => {
    await app.open('/');

    await screen.getByRole('button', { name: 'QA & Testes' }).click();

    await expect(
      screen.getByRole('button', { name: 'QA & Testes' }),
    ).toHaveAttribute('aria-pressed', 'true');
    await expect(
      browser.locator('[data-quest-book="boticario-ux"]'),
    ).toBeVisible();
    await expect(browser.locator('[data-quest-book="mbmw-hub"]')).toHaveCount(
      0,
    );
  });

  test('mobile (390x844): clicking a QuestBook selects detail card and keeps valid external link', async ({
    app,
    browser,
  }) => {
    await browser.setViewport(MOBILE_VIEWPORT);
    await app.open('/');
    const initialUrl = await browser.url();

    await browser.locator('[data-quest-book="whitecoat"]').click();

    const currentUrl = await browser.url();
    expect(currentUrl).toBe(initialUrl);
    await expect(browser.locator('#quest-panel-title')).toContainText(
      'Whitecoat Planning',
    );

    const visitLink = browser.locator('#quests article a[target="_blank"]');
    await expect(visitLink).toBeVisible();
    await expect(visitLink).toHaveAttribute('target', '_blank');
    await expect(visitLink).toHaveAttribute('href', /^https:\/\//);
  });
});

describe('Journey map scrollytelling regression', () => {
  test('renders Middle-earth map and updates active milestone via legend button', async ({
    app,
    browser,
  }) => {
    await app.open('/');

    await browser.evaluate(() => {
      document.getElementById('journey')?.scrollIntoView({ behavior: 'instant' });
      return null;
    });

    const map = browser.locator('[data-middle-earth-map="true"]');
    await map.waitFor({ state: 'visible' });

    const rohanLegend = browser.locator('[data-journey-legend="rohan"]');
    await rohanLegend.click();

    await expect(map).toBeVisible();
    await expect(rohanLegend).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('Moria Doors & RiddleFooter regression', () => {
  test('typing mellon opens MoriaDoorsPortal dialog and validates empty form submission', async ({
    app,
    browser,
  }) => {
    await app.open('/');

    await browser.locator('#mellon-input').fill('mellon');
    await browser.locator('#riddle button[type="submit"]').click();

    const dialog = browser.locator('[role="dialog"][aria-modal="true"]');
    await dialog.waitFor({ state: 'visible' });

    await browser
      .locator('[role="dialog"][aria-modal="true"] button[type="submit"]')
      .click();

    await expect(dialog).toBeVisible();
    await expect(
      browser.locator('[role="dialog"][aria-modal="true"] [role="alert"]'),
    ).toBeVisible();
  });

  test('pressing Escape closes MoriaDoorsPortal dialog', async ({
    app,
    browser,
  }) => {
    await app.open('/');

    await browser.locator('#mellon-input').fill('mellon');
    await browser.locator('#riddle button[type="submit"]').click();

    const dialog = browser.locator('[role="dialog"][aria-modal="true"]');
    await dialog.waitFor({ state: 'visible' });

    await browser.keyboard.press('Escape');

    await expect(dialog).toBeHidden();
  });
});
