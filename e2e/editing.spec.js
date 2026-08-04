import { test, expect } from '@playwright/test';
import { TodoPage } from './pages/todo-page';

test.describe('Editing todos', () => {
  let todo;

  test.beforeEach(async ({ page }) => {
    todo = new TodoPage(page);
    await todo.goto();
    await todo.addTodo('Original text');
  });

  test('enters edit mode on double-click', async () => {
    const li = todo.itemByText('Original text');
    await li.locator('label').dblclick();

    await expect(li).toHaveClass(/editing/);
    await expect(li.locator('.edit')).toBeVisible();
  });

  test('saves an edit when pressing Enter', async () => {
    await todo.editByText('Original text', 'Updated text');

    await expect(todo.itemByText('Updated text')).toBeVisible();
    await expect(todo.itemByText('Original text')).toHaveCount(0);
    await expect(todo.item(0)).not.toHaveClass(/editing/);
  });

  test('persists an edit across reload', async ({ page }) => {
    await todo.editByText('Original text', 'Updated text');
    await page.reload();

    await expect(todo.itemByText('Updated text')).toBeVisible();
  });

  test('cancels an edit when pressing Escape', async () => {
    await todo.editByText('Original text', 'Discarded text', { commit: 'Escape' });

    await expect(todo.itemByText('Original text')).toBeVisible();
    await expect(todo.itemByText('Discarded text')).toHaveCount(0);
  });

  // Deviation from the TodoMVC spec: clearing the text and submitting does NOT
  // delete the todo here (editor#save ignores empty input). We assert the
  // app's actual behavior — the todo is left unchanged.
  test('editing to empty is a no-op (does not delete)', async () => {
    await todo.editByText('Original text', '');

    await expect(todo.itemByText('Original text')).toBeVisible();
    await expect(todo.todoItems).toHaveCount(1);
  });
});
