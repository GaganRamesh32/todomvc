import { test, expect } from '@playwright/test';
import { TodoPage } from './pages/todo-page';

/**
 * The counter (`.todo-count`) reports the number of active (not-completed)
 * todos. NOTE: todo_count_controller only listens for the `todomvc:updated`
 * event, so the count is recomputed on toggle/edit but NOT on add, delete, or
 * clear. These tests pin the app's ACTUAL behavior, including that quirk.
 */
test.describe('Active counter', () => {
  let todo;

  test.beforeEach(async ({ page }) => {
    todo = new TodoPage(page);
    await todo.goto();
  });

  test('starts at 0 for an empty list', async () => {
    await expect(todo.countStrong).toHaveText('0');
  });

  test('reflects the active count on load from storage', async ({ page }) => {
    await todo.addTodo('One');
    await todo.addTodo('Two');
    // Count is stale until an update fires or the page reloads (see note above).
    await page.reload();

    await expect(todo.countStrong).toHaveText('2');
  });

  test('does not update on add until an update event fires (documented quirk)', async () => {
    await todo.addTodo('One');

    // Stale: the "created" event is not observed by the counter.
    await expect(todo.countStrong).toHaveText('0');
  });

  test('recomputes correctly when a todo is toggled', async ({ page }) => {
    await todo.addTodo('One');
    await todo.addTodo('Two');
    await page.reload();
    await expect(todo.countStrong).toHaveText('2');

    await todo.toggleByText('One');
    await expect(todo.countStrong).toHaveText('1');
  });
});
