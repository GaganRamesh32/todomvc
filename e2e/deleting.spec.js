import { test, expect } from '@playwright/test';
import { TodoPage } from './pages/todo-page';

test.describe('Deleting todos', () => {
  let todo;

  test.beforeEach(async ({ page }) => {
    todo = new TodoPage(page);
    await todo.goto();
    await todo.addTodo('Keep me');
    await todo.addTodo('Delete me');
  });

  test('removes a todo via the destroy button', async () => {
    await todo.deleteByText('Delete me');

    await expect(todo.itemByText('Delete me')).toHaveCount(0);
    await expect(todo.itemByText('Keep me')).toBeVisible();
    await expect(todo.todoItems).toHaveCount(1);
  });

  test('deletion persists across reload', async ({ page }) => {
    await todo.deleteByText('Delete me');
    await page.reload();

    await expect(todo.itemByText('Delete me')).toHaveCount(0);
    await expect(todo.todoItems).toHaveCount(1);
  });

  test('can delete all todos', async () => {
    await todo.deleteByText('Delete me');
    await todo.deleteByText('Keep me');

    await expect(todo.todoItems).toHaveCount(0);
  });
});
