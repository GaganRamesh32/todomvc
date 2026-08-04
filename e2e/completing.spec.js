import { test, expect } from '@playwright/test';
import { TodoPage } from './pages/todo-page';

test.describe('Completing todos', () => {
  let todo;

  test.beforeEach(async ({ page }) => {
    todo = new TodoPage(page);
    await todo.goto();
    await todo.addTodo('Write tests');
    await todo.addTodo('Ship it');
  });

  test('marks a todo as completed via its checkbox', async () => {
    await todo.toggleByText('Ship it');

    await expect(todo.itemByText('Ship it').locator('.toggle')).toBeChecked();
  });

  test('can un-complete a todo', async () => {
    await todo.toggleByText('Ship it');
    await todo.toggleByText('Ship it');

    await expect(todo.itemByText('Ship it').locator('.toggle')).not.toBeChecked();
  });

  test('completed state survives a reload', async ({ page }) => {
    await todo.toggleByText('Ship it');
    await page.reload();

    await expect(todo.itemByText('Ship it').locator('.toggle')).toBeChecked();
    await expect(todo.itemByText('Write tests').locator('.toggle')).not.toBeChecked();
  });

  test('recomputes the active counter when toggling', async () => {
    // Two active todos; toggling one leaves one active.
    await todo.toggleByText('Ship it');
    await expect(todo.countStrong).toHaveText('1');

    await todo.toggleByText('Write tests');
    await expect(todo.countStrong).toHaveText('0');
  });
});
