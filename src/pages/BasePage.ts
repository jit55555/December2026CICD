import { expect, Locator, Page } from '@playwright/test';
import { SidebarMenu } from '../components/SidebarMenu';
import { TopBar } from '../components/TopBar';
import { Toast } from '../components/Toast';

/**
 * Parent of every page object. Holds what all OrangeHRM screens share:
 * the Playwright page, the sidebar, the top bar, toasts and form helpers.
 * Child pages add only the locators and actions of their own screen.
 */
export abstract class BasePage {
  readonly sidebar: SidebarMenu;
  readonly topBar: TopBar;
  readonly toast: Toast;
  protected readonly loader: Locator;

  /** Route of this page, relative to baseURL. */
  protected abstract readonly path: string;

  constructor(protected readonly page: Page) {
    this.sidebar = new SidebarMenu(page);
    this.topBar = new TopBar(page);
    this.toast = new Toast(page);
    this.loader = page.locator('.oxd-loading-spinner');
  }

  /** Open this page directly by URL and wait until its content is ready. */
  async open(): Promise<void> {
    await this.page.goto(this.path);
    await this.waitForReady();
  }

  /** Override in a child page to wait for something specific to that screen. */
  async waitForReady(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    await this.waitForSpinner();
  }

  async waitForSpinner(): Promise<void> {
    await expect(this.loader).toHaveCount(0, { timeout: 20_000 });
  }

  async expectUrl(pattern: RegExp): Promise<void> {
    await expect(this.page).toHaveURL(pattern);
  }

  // ---- form helpers: OrangeHRM labels are not linked to inputs, so we locate by the group label ----

  /** Input inside the `.oxd-input-group` whose label text is exactly `label`. */
  protected inputByLabel(label: string): Locator {
    return this.page.locator('.oxd-input-group').filter({ has: this.page.locator('label', { hasText: new RegExp(`^${label}$`) }) }).locator('input');
  }

  /** Custom dropdown (`.oxd-select-text`) inside the group labelled `label`. */
  protected selectByLabel(label: string): Locator {
    return this.page.locator('.oxd-input-group').filter({ has: this.page.locator('label', { hasText: new RegExp(`^${label}$`) }) }).locator('.oxd-select-text');
  }

  /** Open an OrangeHRM dropdown and click the option with this text. */
  protected async chooseOption(dropdown: Locator, option: string): Promise<void> {
    await dropdown.click();
    await this.page.locator('.oxd-select-dropdown .oxd-select-option', { hasText: option }).first().click();
  }

  /** Type into an autocomplete and pick the first suggestion that contains `text`. */
  protected async chooseAutocomplete(input: Locator, text: string): Promise<void> {
    await input.fill(text);
    const option = this.page.locator('.oxd-autocomplete-option', { hasText: text }).first();
    await option.waitFor({ state: 'visible' });
    await option.click();
  }

  /** Validation messages shown under form fields. */
  get fieldErrors(): Locator {
    return this.page.locator('.oxd-input-field-error-message');
  }
}
