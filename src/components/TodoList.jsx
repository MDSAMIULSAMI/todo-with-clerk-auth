import TodoItem from './TodoItem';

const TodoList = ({ todos, onToggle, onDelete, onUpdate, categories, priorities }) => {
  // Sort todos by priority and creation date
  const sortedTodos = [...todos].sort((a, b) => {
    // First sort by completion status (incomplete first)
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }
    
    // Then by priority (high first)
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
    if (priorityDiff !== 0) return priorityDiff;
    
    // Finally by creation date (newest first)
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  if (todos.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      {sortedTodos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
          categories={categories}
          priorities={priorities}
        />
      ))}
    </div>
  );
};

export default TodoList;