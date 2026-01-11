import './App.css';
import { useState, useEffect } from 'react';
// import TicTacToe from './TicTacToe';


function App() {
  // Our static todo list
  // const [todos, setTodos] = useState([
  //   { id: 1, text: 'Learn React', completed: false },
  //   { id: 2, text: 'Build a Todo App', completed: false },
  //   { id: 3, text: 'Master JavaScript', completed: true }
  // ]);

  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      return JSON.parse(savedTodos);
    }
    return [
      { id: 1, text: 'Learn React', completed: false },
      { id: 2, text: 'Build a Todo App', completed: false },
      { id: 3, text: 'Master JavaScript', completed: true }
    ];
  });

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // State for the input field
  const [inputValue, setInputValue] = useState('');

  // State to track which todo is being edited (null if none)
  const [editingId, setEditingId] = useState(null);

  // State to store the edited text
  const [editText, setEditText] = useState('');

  // State for current filter ('all', 'active', or 'completed')
  const [filter, setFilter] = useState('all');

  // Function to add a new todo
  const addTodo = (e) => {
    e.preventDefault(); // Prevent page reload

    // Don't add empty todos
    if (inputValue.trim() === '') {
      return;
    }

    // Create a new todo object
    const newTodo = {
      id: Date.now(), // Use timestamp as a simple unique ID
      text: inputValue,
      completed: false
    };

    // Add the new todo to our todos array
    setTodos([...todos, newTodo]);

    // Clear the input field
    setInputValue('');
  };

  // Function to delete a todo
  const deleteTodo = (id) => {
    // Filter out the todo with the matching id
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  };

  // Function to start editing a todo
  const startEdit = (id, currentText) => {
    setEditingId(id);        // Mark this todo as being edited
    setEditText(currentText); // Put current text in the edit input
  };

  // Function to save the edited todo
  const saveEdit = () => {
    // Don't save if text is empty
    if (editText.trim() === '') {
      return;
    }

    // Update the todo with new text
    const updatedTodos = todos.map((todo) => {
      if (todo.id === editingId) {
        return { ...todo, text: editText };
      }
      return todo;
    });

    setTodos(updatedTodos);
    setEditingId(null);  // Stop editing
    setEditText('');     // Clear edit input
  };

  // Function to cancel editing
  const cancelEdit = () => {
    setEditingId(null);  // Stop editing
    setEditText('');     // Clear edit input
  };

  // Function to toggle a todo's completed status
  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todo) => {
      // If this is the todo we want to toggle
      if (todo.id === id) {
        // Return a new object with completed flipped
        return { ...todo, completed: !todo.completed };
      }
      // Return other todos unchanged
      return todo;
    });

    setTodos(updatedTodos);
  };

  // Calculate filtered todos based on current filter
  const getFilteredTodos = () => {
    if (filter === 'active') {
      return todos.filter((todo) => !todo.completed);
    }
    if (filter === 'completed') {
      return todos.filter((todo) => todo.completed);
    }
    return todos; // 'all'
  };

  // Get the todos to display
  const filteredTodos = getFilteredTodos();

  // Calculate counts for display
  const activeCount = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="App">
      {/* <TicTacToe/> */}
      <h1>My Todo App</h1>

      {/* Form to add new todos */}
      <form onSubmit={addTodo}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>

      {/* Filter buttons */}
      <div className="filters">
        <button
          onClick={() => setFilter('all')}
          style={{ fontWeight: filter === 'all' ? 'bold' : 'normal' }}
        >
          All ({todos.length})
        </button>
        <button
          onClick={() => setFilter('active')}
          style={{ fontWeight: filter === 'active' ? 'bold' : 'normal' }}
        >
          Active ({activeCount})
        </button>
        <button
          onClick={() => setFilter('completed')}
          style={{ fontWeight: filter === 'completed' ? 'bold' : 'normal' }}
        >
          Completed ({todos.length - activeCount})
        </button>
      </div>

      {/* Show empty state if no todos match filter */}
      {filteredTodos.length === 0 ? (
        <div className="empty-state">
          <p>
            {filter === 'completed'
              ? '🎉 No completed todos yet! Start checking some off!'
              : filter === 'active'
                ? '✨ All done! You have no active todos.'
                : '📝 No todos yet. Add one above to get started!'}
          </p>
        </div>
      ) : (
        <ul>
          {filteredTodos.map((todo) => (
            <li key={todo.id}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />

              {editingId === todo.id ? (
                <>
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                  <button onClick={saveEdit}>Save</button>
                  <button onClick={cancelEdit}>Cancel</button>
                </>
              ) : (
                <>
                  <span style={{
                    textDecoration: todo.completed ? 'line-through' : 'none'
                  }}>
                    {todo.text}
                  </span>
                  <button onClick={() => startEdit(todo.id, todo.text)}>
                    Edit
                  </button>
                  <button onClick={() => deleteTodo(todo.id)}>
                    Delete
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
