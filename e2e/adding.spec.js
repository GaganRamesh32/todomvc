import { test, expect } from '@playwright/test';
import { TodoPage } from './pages/todo-page';

test.describe('Adding todos', () => {
  let todo;

  test.beforeEach(async ({ page }) => {
    todo = new TodoPage(page);
    await todo.goto();
  });

  test('adds a todo when pressing Enter', async () => {
    await todo.addTodo('Buy milk');

    await expect(todo.todoItems).toHaveCount(1);
    await expect(todo.itemByText('Buy milk')).toBeVisible();
  });

  test('clears the input after adding', async () => {
    await todo.addTodo('Buy milk');

    await expect(todo.newTodoInput).toHaveValue('');
  });

  test('renders newest todos first', async () => {
    await todo.addTodo('First');
    await todo.addTodo('Second');
    await todo.addTodo('Third');

    await expect(todo.todoItems).toHaveCount(3);
    expect(await todo.labels()).toEqual(['Third', 'Second', 'First']);
  });

  test('ignores empty and whitespace-only input', async () => {
    await todo.addTodo('');
    await todo.addTodo('   ');

    await expect(todo.todoItems).toHaveCount(0);
  });

  test('supports adding many todos', async () => {
    for (let i = 1; i <= 5; i += 1) {
      await todo.addTodo(`Todo ${i}`);
    }

    await expect(todo.todoItems).toHaveCount(5);
  });
});
