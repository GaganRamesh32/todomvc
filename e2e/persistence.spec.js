import { test, expect } from '@playwright/test';
import { TodoPage } from './pages/todo-page';

test.describe('Persistence (localStorage)', () => {
  let todo;

  test.beforeEach(async ({ page }) => {
    todo = new TodoPage(page);
    await todo.goto();
  });

  test('keeps todos after a reload', async ({ page }) => {
    await todo.addTodo('First');
    await todo.addTodo('Second');
    // Live, newest renders on top: ['Second', 'First'].
    expect(await todo.labels()).toEqual(['Second', 'First']);

    await page.reload();

    // Deviation/quirk: the render order REVERSES on reload. Storage keeps todos
    // newest-first, but loadList prepends each item as it iterates, flipping the
    // visible order to oldest-first. We assert the app's actual behavior.
    await expect(todo.todoItems).toHaveCount(2);
    expect(await todo.labels()).toEqual(['First', 'Second']);
  });

  test('keeps completed state after a reload', async ({ page }) => {
    await todo.addTodo('Done later');
    await todo.toggleByText('Done later');
    await page.reload();

    await expect(todo.itemByText('Done later').locator('.toggle')).toBeChecked();
  });

  test('starts empty in a fresh session', async () => {
    await expect(todo.todoItems).toHaveCount(0);
  });
});
