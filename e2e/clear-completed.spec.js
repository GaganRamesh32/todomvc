import { test, expect } from '@playwright/test';
import { TodoPage } from './pages/todo-page';

test.describe('Clear completed', () => {
  let todo;

  test.beforeEach(async ({ page }) => {
    todo = new TodoPage(page);
    await todo.goto();
    await todo.addTodo('Active one');
    await todo.addTodo('Completed one');
  });

  test('button is hidden when nothing is completed', async () => {
    await expect(todo.clearCompletedButton).toBeHidden();
  });

  test('button appears once a todo is completed', async () => {
    await todo.toggleByText('Completed one');

    await expect(todo.clearCompletedButton).toBeVisible();
  });

  test('removes only completed todos', async () => {
    await todo.toggleByText('Completed one');
    await todo.clearCompletedButton.click();

    await expect(todo.itemByText('Completed one')).toHaveCount(0);
    await expect(todo.itemByText('Active one')).toBeVisible();
    await expect(todo.todoItems).toHaveCount(1);
  });

  test('button hides again after clearing', async () => {
    await todo.toggleByText('Completed one');
    await todo.clearCompletedButton.click();

    await expect(todo.clearCompletedButton).toBeHidden();
  });
});
