import { expect } from '@playwright/test';

/**
 * Page Object for the TodoMVC Stimulus app.
 *
 * All interactions go through the real DOM (black-box): typing into the input,
 * clicking checkboxes/buttons, double-clicking to edit, and navigating via the
 * hash-based filter links. No app internals are imported.
 */
export class TodoPage {
  constructor(page) {
    this.page = page;

    this.newTodoInput = page.locator('.new-todo');
    this.todoItems = page.locator('.todo-list li');
    this.todoLabels = page.locator('.todo-list li label');
    this.footer = page.locator('.footer');
    this.count = page.locator('.todo-count');
    this.countStrong = page.locator('.todo-count strong');
    this.clearCompletedButton = page.locator('.clear-completed');

    this.filterAll = page.locator('.filters a', { hasText: 'All' });
    this.filterActive = page.locator('.filters a', { hasText: 'Active' });
    this.filterCompleted = page.locator('.filters a', { hasText: 'Completed' });
  }

  /** Navigate to the app and start each test from a clean localStorage state. */
  async goto() {
    // Visit once so the origin exists, wipe storage, then reload into a fresh app.
    await this.page.goto('');
    await this.page.evaluate(() => window.localStorage.clear());
    await this.page.goto('');
    await expect(this.newTodoInput).toBeVisible();
  }

  async addTodo(text) {
    await this.newTodoInput.fill(text);
    await this.newTodoInput.press('Enter');
  }

  /** A single todo <li>, indexed from the top (newest todos render first). */
  item(index) {
    return this.todoItems.nth(index);
  }

  itemByText(text) {
    return this.todoItems.filter({ hasText: text });
  }

  async toggleAt(index) {
    await this.item(index).locator('.toggle').click();
  }

  async toggleByText(text) {
    await this.itemByText(text).locator('.toggle').click();
  }

  async deleteByText(text) {
    const li = this.itemByText(text);
    await li.hover();
    await li.locator('.destroy').click();
  }

  /** Double-click a label to enter edit mode, replace the text, and commit. */
  async editByText(oldText, newText, { commit = 'Enter' } = {}) {
    const li = this.itemByText(oldText);
    await li.locator('label').dblclick();
    const editInput = li.locator('.edit');
    await editInput.fill(newText);
    await editInput.press(commit);
  }

  async filterBy(name) {
    const map = { all: this.filterAll, active: this.filterActive, completed: this.filterCompleted };
    await map[name].click();
  }

  async labels() {
    return this.todoLabels.allInnerTexts();
  }
}
