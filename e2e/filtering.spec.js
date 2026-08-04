import { test, expect } from '@playwright/test';
import { TodoPage } from './pages/todo-page';

test.describe('Filtering and routing', () => {
  let todo;

  test.beforeEach(async ({ page }) => {
    todo = new TodoPage(page);
    await todo.goto();
    await todo.addTodo('Active one');
    await todo.addTodo('Completed one');
    await todo.toggleByText('Completed one');
  });

  test('shows all todos under the All filter', async () => {
    await todo.filterBy('all');

    await expect(todo.todoItems).toHaveCount(2);
    await expect(todo.filterAll).toHaveClass(/selected/);
  });

  test('shows only active todos under the Active filter', async ({ page }) => {
    await todo.filterBy('active');

    await expect(page).toHaveURL(/#\/active$/);
    await expect(todo.todoItems).toHaveCount(1);
    await expect(todo.itemByText('Active one')).toBeVisible();
    await expect(todo.filterActive).toHaveClass(/selected/);
  });

  test('shows only completed todos under the Completed filter', async ({ page }) => {
    await todo.filterBy('completed');

    await expect(page).toHaveURL(/#\/completed$/);
    await expect(todo.todoItems).toHaveCount(1);
    await expect(todo.itemByText('Completed one')).toBeVisible();
    await expect(todo.filterCompleted).toHaveClass(/selected/);
  });

  test('applies the active filter directly from the URL hash', async ({ page }) => {
    await page.goto('#/active');

    await expect(todo.todoItems).toHaveCount(1);
    await expect(todo.itemByText('Active one')).toBeVisible();
    await expect(todo.filterActive).toHaveClass(/selected/);
  });

  test('switching filters updates the visible set', async () => {
    await todo.filterBy('completed');
    await expect(todo.todoItems).toHaveCount(1);

    await todo.filterBy('all');
    await expect(todo.todoItems).toHaveCount(2);
  });
});
