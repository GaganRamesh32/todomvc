import { test, expect } from '@playwright/test';
import { TodoPage } from './pages/todo-page';

test.describe('Empty state / footer visibility', () => {
  let todo;

  test.beforeEach(async ({ page }) => {
    todo = new TodoPage(page);
    await todo.goto();
  });

  test('hides the footer when there are no todos', async () => {
    await expect(todo.footer).toBeHidden();
  });

  test('shows the footer once a todo exists', async () => {
    await todo.addTodo('Something');

    await expect(todo.footer).toBeVisible();
  });

  test('hides the footer again after all todos are removed', async () => {
    await todo.addTodo('Only one');
    await expect(todo.footer).toBeVisible();

    await todo.deleteByText('Only one');
    await expect(todo.footer).toBeHidden();
  });
});
