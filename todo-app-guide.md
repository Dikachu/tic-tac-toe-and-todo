# Building a Todo App in React - Step by Step

## Introduction

Welcome! In this guide, we'll build a complete Todo app from scratch. Unlike typical tutorials, we'll add **one feature at a time**, explaining every single line of code. Before each new feature, I'll show you simple examples to understand the concept, then we'll add it to our app.

**What we'll build:**
- Add new todos
- Mark todos as complete/incomplete
- Delete todos
- Edit existing todos
- Filter todos (All/Active/Completed)
- Persist data with localStorage
- Beautiful, responsive design

**Prerequisites:** You know JavaScript basics. That's it!

---

## Setup

First, create a new React app:

```bash
npx create-react-app todo-app
cd todo-app
npm start
```

Your app should open at `http://localhost:3000`.

---

## Step 1: Creating Our First Component

Let's start completely fresh. Replace everything in `src/App.js` with this:

```javascript
function App() {
  return (
    <div>
      <h1>My Todo App</h1>
    </div>
  );
}

export default App;
```

**Line-by-line explanation:**
- **Line 1:** `function App() {` - We're creating a functional component named App
- **Line 2:** `return (` - Every React component must return JSX (the HTML-like syntax)
- **Line 3:** `<div>` - A container div to wrap our content
- **Line 4:** `<h1>My Todo App</h1>` - Our heading text
- **Line 5:** `</div>` - Closing our container
- **Line 6:** `);` - Closing the return statement
- **Line 7:** `}` - Closing the function
- **Line 9:** `export default App;` - Makes this component available to other files

**What you should see:** Just a heading that says "My Todo App"

---

## Step 2: Displaying Static Todos

Before we make todos dynamic, let's display a static list to understand how lists work in React.

### Understanding Array Mapping (Concept)

In React, we use `.map()` to convert an array of data into an array of JSX elements.

**Simple Example:**

```javascript
// We have an array of names
const names = ['Alice', 'Bob', 'Charlie'];

// We convert it to JSX
function NameList() {
  return (
    <ul>
      {names.map((name) => (
        <li>{name}</li>
      ))}
    </ul>
  );
}
```

**How it works:**
1. `names.map()` loops through each name
2. For each name, we return `<li>{name}</li>`
3. The curly braces `{}` let us use JavaScript inside JSX
4. Result: Three `<li>` elements, one for each name

### Implementing in Our App

Now let's display a static list of todos. Update `src/App.js`:

```javascript
function App() {
  // Our static todo list
  const todos = [
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a Todo App', completed: false },
    { id: 3, text: 'Master JavaScript', completed: true }
  ];

  return (
    <div className="app">
      <h1>My Todo App</h1>
      
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
```

**Line-by-line explanation:**

- **Lines 2-6:** We create an array called `todos`. Each todo is an object with:
  - `id`: A unique identifier (we'll need this later)
  - `text`: What the todo says
  - `completed`: Boolean indicating if it's done

- **Line 11:** `<h1>My Todo App</h1>` - Our heading

- **Line 13:** `<ul>` - Unordered list (bullet points)

- **Line 14:** `{todos.map((todo) => (` - We loop through each todo
  - `todos.map()` - Call the map method on our todos array
  - `(todo)` - Each item in the array is called `todo`
  - `=>` - Arrow function syntax
  - `(` - We're returning JSX, so we wrap it in parentheses

- **Line 15:** `<li key={todo.id}>` - Create a list item
  - `key={todo.id}` - React needs a unique key for each item in a list. This helps React track which items changed. Always use a unique value like `id`, never use the array index in real apps with dynamic data.

- **Line 16:** `{todo.text}` - Display the todo's text

- **Line 17:** `</li>` - Close the list item

- **Lines 18-19:** Close the map function and the `<ul>`

**What you should see:** Three todos displayed as a bullet list.

---

## Step 3: Adding State with useState

Right now our todos are static. To make them dynamic (add, delete, edit), we need **state**.

### Understanding useState (Concept)

State is data that can change over time. When state changes, React automatically re-renders the component.

**Simple Example:**

```javascript
import { useState } from 'react';

function Counter() {
  // Declare state
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

**Breaking it down:**
- `useState(0)` - Creates state with initial value of 0
- `[count, setCount]` - Array destructuring gives us:
  - `count` - The current value
  - `setCount` - Function to update the value
- When you click the button, `setCount(count + 1)` updates the state
- React automatically re-renders with the new value

### Implementing State in Our App

Let's make our todos stateful. Update `src/App.js`:

```javascript
import { useState } from 'react';

function App() {
  // Convert our todos to state
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a Todo App', completed: false },
    { id: 3, text: 'Master JavaScript', completed: true }
  ]);

  return (
    <div className="app">
      <h1>My Todo App</h1>
      
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
```

**What changed:**

- **Line 1:** `import { useState } from 'react';` - Import the useState hook from React

- **Line 5:** `const [todos, setTodos] = useState([...]);` - Create state
  - `todos` - Our current list of todos (the state value)
  - `setTodos` - Function to update the todos (the setter function)
  - `useState([...])` - Initialize with our array of todos

**What you should see:** Same as before, but now we can modify todos!

---

## Step 4: Adding New Todos

Now let's add the ability to create new todos.

### Understanding Controlled Inputs (Concept)

A "controlled input" is an input field whose value is controlled by React state.

**Simple Example:**

```javascript
import { useState } from 'react';

function NameForm() {
  const [name, setName] = useState('');
  
  return (
    <div>
      <input 
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>You typed: {name}</p>
    </div>
  );
}
```

**How it works:**
1. `value={name}` - The input displays what's in state
2. `onChange={(e) => setName(e.target.value)}` - When user types:
   - `e` is the event object
   - `e.target` is the input element
   - `e.target.value` is what the user typed
   - `setName()` updates the state
3. React re-renders, input shows new value

This creates a one-way data flow: State → Display → User types → Update state → Display

### Understanding Form Submission (Concept)

**Simple Example:**

```javascript
function SimpleForm() {
  const [text, setText] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page reload
    console.log('Submitted:', text);
    setText(''); // Clear the input
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input 
        value={text} 
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}
```

**Key points:**
- `onSubmit={handleSubmit}` - Runs when form is submitted
- `e.preventDefault()` - **Very important!** Prevents the default form behavior (page reload)
- Forms submit when you press Enter or click a submit button

### Implementing Add Todo

Update `src/App.js`:

```javascript
import { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a Todo App', completed: false },
    { id: 3, text: 'Master JavaScript', completed: true }
  ]);
  
  // State for the input field
  const [inputValue, setInputValue] = useState('');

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

  return (
    <div className="app">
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
      
      {/* List of todos */}
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
```

**Detailed explanation of new code:**

**Line 11:**
```javascript
const [inputValue, setInputValue] = useState('');
```
- Creates state to store what the user types
- Initialized as empty string `''`

**Lines 14-33: The addTodo function**

**Line 14:**
```javascript
const addTodo = (e) => {
```
- Define a function called `addTodo`
- `e` is the event object (the form submission event)

**Line 15:**
```javascript
e.preventDefault();
```
- Prevents the form from doing its default action (reloading the page)
- Without this, the page would refresh and we'd lose our data

**Lines 17-19:**
```javascript
if (inputValue.trim() === '') {
  return;
}
```
- `inputValue.trim()` removes whitespace from start and end
- If the input is empty or just spaces, exit the function
- This prevents adding blank todos

**Lines 21-25:**
```javascript
const newTodo = {
  id: Date.now(),
  text: inputValue,
  completed: false
};
```
- Create a new todo object
- `id: Date.now()` - Uses current timestamp as ID (milliseconds since 1970)
  - This is a simple way to get a unique number
  - In a real app, you'd use a proper ID generator or let the backend create IDs
- `text: inputValue` - The text the user typed
- `completed: false` - New todos start as incomplete

**Line 29:**
```javascript
setTodos([...todos, newTodo]);
```
- This updates our todos state
- `[...todos, newTodo]` - The spread operator `...` copies all existing todos, then adds the new one at the end
- **Why not just** `todos.push(newTodo)`? Because we must never mutate state directly in React. We always create a new array.

**Line 32:**
```javascript
setInputValue('');
```
- Clear the input field after adding the todo
- This resets the state to an empty string

**Lines 39-46: The form**

**Line 39:**
```javascript
<form onSubmit={addTodo}>
```
- When the form is submitted (Enter key or clicking Add button), run `addTodo`

**Lines 40-45:**
```javascript
<input 
  type="text"
  value={inputValue}
  onChange={(e) => setInputValue(e.target.value)}
  placeholder="What needs to be done?"
/>
```
- `value={inputValue}` - Input displays current state
- `onChange={(e) => setInputValue(e.target.value)}` - Update state when user types
  - `e.target.value` is what the user just typed
- `placeholder` - Gray text shown when input is empty

**Line 46:**
```javascript
<button type="submit">Add</button>
```
- `type="submit"` makes this button submit the form

**What you should see:** 
- An input field and Add button
- Type something and press Enter or click Add
- Your todo appears in the list below
- The input clears automatically

**Try it:** Add a few todos!

---

## Step 5: Deleting Todos

Now let's add the ability to delete todos.

### Understanding Array Filtering (Concept)

To remove an item from an array, we use `.filter()`.

**Simple Example:**

```javascript
const numbers = [1, 2, 3, 4, 5];

// Keep only numbers greater than 3
const filtered = numbers.filter((num) => num > 3);
// Result: [4, 5]

// Remove a specific number
const removeTwo = numbers.filter((num) => num !== 2);
// Result: [1, 3, 4, 5]
```

**How filter works:**
1. Goes through each item in the array
2. Runs the test function on each item
3. If the function returns `true`, keep the item
4. If it returns `false`, remove the item
5. Returns a new array with only the items that passed

### Implementing Delete

Update `src/App.js`:

```javascript
import { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a Todo App', completed: false },
    { id: 3, text: 'Master JavaScript', completed: true }
  ]);
  
  const [inputValue, setInputValue] = useState('');

  const addTodo = (e) => {
    e.preventDefault();
    
    if (inputValue.trim() === '') {
      return;
    }
    
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };
    
    setTodos([...todos, newTodo]);
    setInputValue('');
  };
  
  // Function to delete a todo
  const deleteTodo = (id) => {
    // Filter out the todo with the matching id
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  };

  return (
    <div className="app">
      <h1>My Todo App</h1>
      
      <form onSubmit={addTodo}>
        <input 
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>
      
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            {/* Add a delete button */}
            <button onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
```

**Explanation of new code:**

**Lines 29-33: The deleteTodo function**

**Line 29:**
```javascript
const deleteTodo = (id) => {
```
- Create a function that accepts an `id` parameter
- This will be the id of the todo we want to delete

**Line 31:**
```javascript
const filteredTodos = todos.filter((todo) => todo.id !== id);
```
- `todos.filter()` creates a new array
- `(todo)` - For each todo in the array
- `todo.id !== id` - Keep this todo only if its id does NOT match the id we want to delete
- `!==` means "not equal to"
- Example: If we want to delete id 2, this keeps todos with id 1, 3, 4, etc., but removes id 2

**Line 32:**
```javascript
setTodos(filteredTodos);
```
- Update the state with the new filtered array
- React re-renders, and the deleted todo disappears

**Lines 54-56: The delete button**

```javascript
<button onClick={() => deleteTodo(todo.id)}>
  Delete
</button>
```
- `onClick={() => deleteTodo(todo.id)}` - When clicked:
  - We use an arrow function `() =>` because we need to pass the `todo.id` as an argument
  - If we wrote `onClick={deleteTodo(todo.id)}`, it would run immediately when rendering, not when clicked!
  - The arrow function delays execution until the click happens

**What you should see:**
- Each todo now has a Delete button
- Click it and the todo disappears

**Try it:** Add some todos, then delete them!

---

## Step 6: Toggling Todo Completion

Let's add checkboxes to mark todos as complete or incomplete.

### Understanding Array Mapping for Updates (Concept)

To update one item in an array, we use `.map()` to create a new array with the change.

**Simple Example:**

```javascript
const users = [
  { id: 1, name: 'Alice', active: false },
  { id: 2, name: 'Bob', active: false }
];

// Change Bob's active status
const updated = users.map((user) => {
  if (user.id === 2) {
    // Return a new object with active changed
    return { ...user, active: true };
  }
  // Return unchanged user
  return user;
});

// Result:
// [
//   { id: 1, name: 'Alice', active: false },
//   { id: 2, name: 'Bob', active: true }  // Changed!
// ]
```

**How it works:**
1. `.map()` goes through each item
2. For the item we want to change, we return a new object with the update
3. For other items, we return them unchanged
4. We get a new array with one item modified

### Implementing Toggle

Update `src/App.js`:

```javascript
import { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a Todo App', completed: false },
    { id: 3, text: 'Master JavaScript', completed: true }
  ]);
  
  const [inputValue, setInputValue] = useState('');

  const addTodo = (e) => {
    e.preventDefault();
    
    if (inputValue.trim() === '') {
      return;
    }
    
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };
    
    setTodos([...todos, newTodo]);
    setInputValue('');
  };
  
  const deleteTodo = (id) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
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

  return (
    <div className="app">
      <h1>My Todo App</h1>
      
      <form onSubmit={addTodo}>
        <input 
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>
      
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {/* Add a checkbox */}
            <input 
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            {/* Strike through completed todos */}
            <span style={{ 
              textDecoration: todo.completed ? 'line-through' : 'none' 
            }}>
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
```

**Explanation of new code:**

**Lines 34-46: The toggleTodo function**

**Line 34:**
```javascript
const toggleTodo = (id) => {
```
- Function that accepts the id of the todo to toggle

**Line 35:**
```javascript
const updatedTodos = todos.map((todo) => {
```
- Use `.map()` to create a new array
- We'll check each todo and update the one that matches

**Lines 37-40:**
```javascript
if (todo.id === id) {
  return { ...todo, completed: !todo.completed };
}
```
- If this todo's id matches the id we're looking for
- `{ ...todo, completed: !todo.completed }` - Create a new object:
  - `...todo` - Copy all properties from the original todo
  - `completed: !todo.completed` - Override the completed property
  - `!` is the NOT operator, it flips the boolean: `true` becomes `false`, `false` becomes `true`

**Line 42:**
```javascript
return todo;
```
- For todos that don't match, return them unchanged

**Line 45:**
```javascript
setTodos(updatedTodos);
```
- Update state with the new array

**Lines 66-70: The checkbox**

```javascript
<input 
  type="checkbox"
  checked={todo.completed}
  onChange={() => toggleTodo(todo.id)}
/>
```
- `type="checkbox"` - Makes it a checkbox
- `checked={todo.completed}` - Checkbox is checked if todo is completed
- `onChange={() => toggleTodo(todo.id)}` - When clicked, toggle this todo

**Lines 72-75: Strike-through styling**

```javascript
<span style={{ 
  textDecoration: todo.completed ? 'line-through' : 'none' 
}}>
  {todo.text}
</span>
```
- Wrap the text in a `<span>` so we can style it
- `style={{ }}` - Inline styles use double curly braces (outer for JSX, inner for the object)
- `textDecoration: todo.completed ? 'line-through' : 'none'` - Ternary operator:
  - If `todo.completed` is true, use `'line-through'`
  - If false, use `'none'`
  - This is shorthand for: `if (todo.completed) { 'line-through' } else { 'none' }`

**What you should see:**
- Checkboxes next to each todo
- Click a checkbox and the text gets struck through
- Click again and the strike-through disappears

**Try it:** Mark some todos as complete!

---

## Step 7: Editing Todos

Let's add the ability to edit existing todos.

### Understanding Conditional Rendering (Concept)

We can show different UI based on conditions using JavaScript's conditional operators.

**Simple Example:**

```javascript
function Greeting({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? (
        <p>Welcome back!</p>
      ) : (
        <p>Please log in</p>
      )}
    </div>
  );
}

// Or using &&
function Greeting({ hasMessages }) {
  return (
    <div>
      <h1>Your Dashboard</h1>
      {hasMessages && <p>You have new messages!</p>}
    </div>
  );
}
```

**How it works:**
- `condition ? <ComponentA /> : <ComponentB />` - Show ComponentA if true, ComponentB if false
- `condition && <Component />` - Show Component only if condition is true

### Implementing Edit

We'll track which todo is being edited and show an input field for that todo.

Update `src/App.js`:

```javascript
import { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a Todo App', completed: false },
    { id: 3, text: 'Master JavaScript', completed: true }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  
  // State to track which todo is being edited (null if none)
  const [editingId, setEditingId] = useState(null);
  
  // State to store the edited text
  const [editText, setEditText] = useState('');

  const addTodo = (e) => {
    e.preventDefault();
    
    if (inputValue.trim() === '') {
      return;
    }
    
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };
    
    setTodos([...todos, newTodo]);
    setInputValue('');
  };
  
  const deleteTodo = (id) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  };
  
  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    
    setTodos(updatedTodos);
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

  return (
    <div className="app">
      <h1>My Todo App</h1>
      
      <form onSubmit={addTodo}>
        <input 
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>
      
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input 
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            
            {/* Conditional rendering: Show input if editing, text if not */}
            {editingId === todo.id ? (
              // Editing mode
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
              // Normal mode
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
    </div>
  );
}

export default App;
```

**Explanation of new code:**

**Lines 12-15: New state variables**

```javascript
const [editingId, setEditingId] = useState(null);
const [editText, setEditText] = useState('');
```
- `editingId` - Stores the id of the todo being edited, or `null` if none
- `editText` - Stores the temporary text while editing

**Lines 50-53: startEdit function**

```javascript
const startEdit = (id, currentText) => {
  setEditingId(id);
  setEditText(currentText);
};
```
- `id` - Which todo we're editing
- `currentText` - The todo's current text
- Set `editingId` so we know which todo is in edit mode
- Set `editText` to the current text (this populates the input field)

**Lines 56-71: saveEdit function**

```javascript
const saveEdit = () => {
  if (editText.trim() === '') {
    return;
  }
  
  const updatedTodos = todos.map((todo) => {
    if (todo.id === editingId) {
      return { ...todo, text: editText };
    }
    return todo;
  });
  
  setTodos(updatedTodos);
  setEditingId(null);
  setEditText('');
};
```
- Check if the edited text is not empty
- Use `.map()` to find and update the todo with new text
- Clear editing state (exit edit mode)

**Lines 74-77: cancelEdit function**

```javascript
const cancelEdit = () => {
  setEditingId(null);
  setEditText('');
};
```
- Simply reset the editing state
- This exits edit mode without saving

**Lines 110-137: Conditional rendering**

```javascript
{editingId === todo.id ? (
  // Show this if we're editing THIS todo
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
  // Show this if we're NOT editing this todo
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
```

**Breaking down the condition:**

- `editingId === todo.id ?` - Is THIS todo the one being edited?
  - If YES: Show the input field and Save/Cancel buttons
  - If NO: Show the normal text and Edit/Delete buttons

**The `<>` tags:**
- These are React Fragments
- They let us return multiple elements without adding an extra `<div>`
- `<>` and `</>` are shorthand for `<React.Fragment>` and `</React.Fragment>`

**Editing mode elements:**
```javascript
<input 
  type="text"
  value={editText}
  onChange={(e) => setEditText(e.target.value)}
/>
```
- Controlled input showing `editText`
- Updates `editText` as user types

**Normal mode elements:**
```javascript
<button onClick={() => startEdit(todo.id, todo.text)}>
  Edit
</button>
```
- When clicked, call `startEdit` with this todo's id and text
- This switches to edit mode for this todo

**What you should see:**
- Each todo has an Edit button
- Click Edit: The text becomes an input field with Save/Cancel buttons
- Change the text and click Save: The todo updates
- Click Cancel: Changes are discarded

**Try it:** Edit some todos!

---

## Step 8: Filtering Todos

Let's add buttons to filter between All, Active, and Completed todos.

### Understanding Computed Values (Concept)

Instead of storing filtered todos in state, we can calculate them on each render.

**Simple Example:**

```javascript
function NumbersList() {
  const [numbers] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const [showEven, setShowEven] = useState(false);
  
  // Calculate which numbers to display
  const displayedNumbers = showEven 
    ? numbers.filter(n => n % 2 === 0)  // Even numbers
    : numbers;                           // All numbers
  
  return (
    <div>
      <button onClick={() => setShowEven(!showEven)}>
        Toggle Even
      </button>
      <ul>
        {displayedNumbers.map(n => <li key={n}>{n}</li>)}
      </ul>
    </div>
  );
}
```

**Why not store filtered todos in state?**
- The filtered list is derived from the main list
- If we store it separately, we have to keep it in sync
- Calculating it on each render is simpler and prevents bugs

### Implementing Filter

Update `src/App.js`:

```javascript
import { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a Todo App', completed: false },
    { id: 3, text: 'Master JavaScript', completed: true }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  
  // State for current filter ('all', 'active', or 'completed')
  const [filter, setFilter] = useState('all');

  const addTodo = (e) => {
    e.preventDefault();
    
    if (inputValue.trim() === '') {
      return;
    }
    
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };
    
    setTodos([...todos, newTodo]);
    setInputValue('');
  };
  
  const deleteTodo = (id) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  };
  
  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    
    setTodos(updatedTodos);
  };
  
  const startEdit = (id, currentText) => {
    setEditingId(id);
    setEditText(currentText);
  };
  
  const saveEdit = () => {
    if (editText.trim() === '') {
      return;
    }
    
    const updatedTodos = todos.map((todo) => {
      if (todo.id === editingId) {
        return { ...todo, text: editText };
      }
      return todo;
    });
    
    setTodos(updatedTodos);
    setEditingId(null);
    setEditText('');
  };
  
  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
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
    <div className="app">
      <h1>My Todo App</h1>
      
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
    </div>
  );
}

export default App;
```

**Explanation of new code:**

**Lines 1:**
```javascript
import { useState, useEffect } from 'react';
```
- Now we import both `useState` and `useEffect` from React

**Lines 4-14: Lazy initialization of state**

```javascript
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
```

**What's happening here:**

Instead of passing a value to `useState`, we pass a **function**. This is called "lazy initialization."

```javascript
useState(() => { ... })
```
- The function runs only once when the component first renders
- This is important for performance - we don't want to read from localStorage on every render

**Inside the function:**

**Line 5:**
```javascript
const savedTodos = localStorage.getItem('todos');
```
- Try to get todos from localStorage
- `localStorage.getItem('todos')` returns:
  - The saved string if it exists
  - `null` if nothing was saved

**Lines 6-8:**
```javascript
if (savedTodos) {
  return JSON.parse(savedTodos);
}
```
- If we found saved todos:
  - `JSON.parse(savedTodos)` converts the JSON string back to an array
  - Return this array as our initial state

**Lines 9-13:**
```javascript
return [
  { id: 1, text: 'Learn React', completed: false },
  { id: 2, text: 'Build a Todo App', completed: false },
  { id: 3, text: 'Master JavaScript', completed: true }
];
```
- If no saved todos (first time using the app):
  - Return default todos as initial state

**Lines 22-24: Save todos with useEffect**

```javascript
useEffect(() => {
  localStorage.setItem('todos', JSON.stringify(todos));
}, [todos]);
```

**Breaking it down:**

**Line 22:**
```javascript
useEffect(() => {
```
- Start a useEffect hook
- The function inside will run after the component renders

**Line 23:**
```javascript
localStorage.setItem('todos', JSON.stringify(todos));
```
- Save todos to localStorage
- `'todos'` - The key (name) to save it under
- `JSON.stringify(todos)` - Convert the todos array to a JSON string
  - Example: `[{id: 1, text: "Learn"}]` becomes `'[{"id":1,"text":"Learn"}]'`

**Line 24:**
```javascript
}, [todos]);
```
- The dependency array: `[todos]`
- This means: "Run this effect whenever `todos` changes"
- So every time we add, delete, toggle, or edit a todo, it automatically saves

**How it works together:**

1. **First time user visits:**
   - No saved data in localStorage
   - Initial state uses default todos
   - useEffect runs and saves these default todos

2. **User adds a todo:**
   - `todos` state updates
   - useEffect detects the change (because of `[todos]`)
   - Saves updated todos to localStorage

3. **User refreshes page:**
   - Initialization function runs
   - Finds saved data in localStorage
   - Loads those todos as initial state
   - User's todos are preserved!

**What you should see:**
- Add some todos, complete some, etc.
- Refresh the page
- All your todos are still there!

**Try it:**
1. Add a todo: "Test localStorage"
2. Refresh the page
3. The todo is still there!
4. Open DevTools (F12) → Application tab → Local Storage → http://localhost:3000
5. You'll see your todos saved as a JSON string

---

## Step 10: Adding Styles with CSS

Now let's make our app look beautiful! Create a new file `src/App.css` and add these styles:

```css
/* Global reset and body styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

/* Main app container */
.app {
  background: white;
  border-radius: 15px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  padding: 40px;
  width: 100%;
  max-width: 600px;
  min-height: 500px;
}

/* Heading */
.app h1 {
  color: #667eea;
  text-align: center;
  margin-bottom: 30px;
  font-size: 2.5rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
}

/* Add todo form */
.app form {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
}

.app form input[type="text"] {
  flex: 1;
  padding: 15px 20px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  outline: none;
}

.app form input[type="text"]:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.app form button {
  padding: 15px 30px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.app form button:hover {
  background: #5568d3;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

/* Filter buttons */
.filters {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
  justify-content: center;
}

.filters button {
  padding: 10px 20px;
  background: #f5f5f5;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #555;
}

.filters button:hover {
  background: #e8e8e8;
}

/* Bold active filter */
.filters button[style*="bold"] {
  background: #667eea;
  color: white;
  border-color: #667eea;
}

/* Todo list */
.app ul {
  list-style: none;
}

.app ul li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 8px;
  margin-bottom: 10px;
  transition: all 0.3s ease;
}

.app ul li:hover {
  background: #f0f0f0;
  transform: translateX(5px);
}

/* Checkbox */
.app ul li input[type="checkbox"] {
  width: 20px;
  height: 20px;
  cursor: pointer;
  accent-color: #667eea;
}

/* Todo text */
.app ul li span {
  flex: 1;
  font-size: 1.05rem;
  color: #333;
  word-break: break-word;
}

/* Edit mode input */
.app ul li input[type="text"] {
  flex: 1;
  padding: 8px 12px;
  border: 2px solid #667eea;
  border-radius: 6px;
  font-size: 1rem;
  outline: none;
}

/* Buttons inside todo items */
.app ul li button {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
}

/* Edit button */
.app ul li button:nth-of-type(1) {
  background: #ffd93d;
  color: #333;
}

.app ul li button:nth-of-type(1):hover {
  background: #f5c71a;
  transform: scale(1.05);
}

/* Delete button (or Save button when editing) */
.app ul li button:nth-of-type(2) {
  background: #ff6b6b;
  color: white;
}

.app ul li button:nth-of-type(2):hover {
  background: #ee5a52;
  transform: scale(1.05);
}

/* Save button (when in edit mode) */
.app ul li input[type="text"] ~ button:nth-of-type(1) {
  background: #51cf66;
  color: white;
}

.app ul li input[type="text"] ~ button:nth-of-type(1):hover {
  background: #37b24d;
}

/* Cancel button */
.app ul li button:nth-of-type(3),
.app ul li input[type="text"] ~ button:nth-of-type(2) {
  background: #868e96;
  color: white;
}

.app ul li button:nth-of-type(3):hover,
.app ul li input[type="text"] ~ button:nth-of-type(2):hover {
  background: #6c757d;
}

/* Empty state message */
.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #999;
  font-size: 1.1rem;
}

/* Responsive design */
@media (max-width: 600px) {
  .app {
    padding: 20px;
  }
  
  .app h1 {
    font-size: 2rem;
  }
  
  .app form {
    flex-direction: column;
  }
  
  .filters {
    flex-wrap: wrap;
  }
  
  .app ul li {
    flex-wrap: wrap;
    gap: 8px;
  }
  
  .app ul li span {
    flex-basis: 100%;
    order: -1;
  }
}
```

Now import this CSS in your `src/App.js`. Add this line at the top:

```javascript
import { useState, useEffect } from 'react';
import './App.css';  // Add this line

function App() {
  // ... rest of your code
}
```

**What each CSS section does:**

**Lines 2-6: Global reset**
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
```
- Removes default margins and padding from all elements
- `box-sizing: border-box` makes width calculations easier

**Lines 8-16: Body styling**
- Creates a purple gradient background
- Centers content vertically and horizontally
- `min-height: 100vh` makes it at least full viewport height

**Lines 18-26: App container**
- White background with rounded corners
- Shadow for depth
- Max width of 600px so it doesn't get too wide on large screens

**Lines 51-58: Input focus state**
```css
.app form input[type="text"]:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
```
- Changes border color when input is focused
- Adds a subtle glow effect

**Lines 119-122: Hover animation**
```css
.app ul li:hover {
  background: #f0f0f0;
  transform: translateX(5px);
}
```
- Changes background on hover
- Slides todo slightly to the right for interactivity

**Lines 231-254: Responsive design**
- Makes the app work well on mobile devices
- Stacks form elements vertically on small screens
- Wraps filter buttons

**What you should see:**
- Beautiful purple gradient background
- White card with shadow containing the app
- Smooth hover effects on all interactive elements
- Colorful buttons (yellow Edit, red Delete, green Save)
- Professional, modern look

**Try it:** Hover over todos and buttons to see the animations!

---

## Step 11: Adding an Empty State

Let's show a friendly message when there are no todos to display.

Update your `src/App.js`, specifically the render section:

```javascript
// ... all your previous code stays the same ...

return (
  <div className="app">
    <h1>My Todo App</h1>
    
    <form onSubmit={addTodo}>
      <input 
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="What needs to be done?"
      />
      <button type="submit">Add</button>
    </form>
    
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
```

**Explanation of the empty state:**

**Lines 38-57: Conditional rendering**

```javascript
{filteredTodos.length === 0 ? (
  // Show this if no todos
  <div className="empty-state">...</div>
) : (
  // Show this if we have todos
  <ul>...</ul>
)}
```

**How it works:**
- `filteredTodos.length === 0` checks if the filtered list is empty
- If true: Show the empty state message
- If false: Show the todo list

**Lines 40-44: Different messages for different filters**

```javascript
{filter === 'completed' 
  ? '🎉 No completed todos yet! Start checking some off!' 
  : filter === 'active'
  ? '✨ All done! You have no active todos.'
  : '📝 No todos yet. Add one above to get started!'}
```

**This is a nested ternary operator:**

Think of it like this:
```javascript
if (filter === 'completed') {
  message = 'No completed todos yet!';
} else if (filter === 'active') {
  message = 'All done! No active todos.';
} else {
  message = 'No todos yet. Add one to get started!';
}
```

**Why different messages?**
- **Completed filter, no todos:** User hasn't completed anything yet
- **Active filter, no todos:** User completed everything! (Positive message)
- **All filter, no todos:** User just started, guide them to add todos

**What you should see:**
- Start fresh (clear localStorage if needed): "No todos yet"
- Add todos and complete them all: "All done!"
- Filter to completed with none done: "No completed todos yet!"

---

## Complete Final Code

Here's the complete `src/App.js` with all features:

```javascript
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      return JSON.parse(savedTodos);
    }
    return [];
  });
  
  const [inputValue, setInputValue] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [filter, setFilter] = useState('all');
  
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    
    if (inputValue.trim() === '') {
      return;
    }
    
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };
    
    setTodos([...todos, newTodo]);
    setInputValue('');
  };
  
  const deleteTodo = (id) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  };
  
  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    
    setTodos(updatedTodos);
  };
  
  const startEdit = (id, currentText) => {
    setEditingId(id);
    setEditText(currentText);
  };
  
  const saveEdit = () => {
    if (editText.trim() === '') {
      return;
    }
    
    const updatedTodos = todos.map((todo) => {
      if (todo.id === editingId) {
        return { ...todo, text: editText };
      }
      return todo;
    });
    
    setTodos(updatedTodos);
    setEditingId(null);
    setEditText('');
  };
  
  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };
  
  const getFilteredTodos = () => {
    if (filter === 'active') {
      return todos.filter((todo) => !todo.completed);
    }
    if (filter === 'completed') {
      return todos.filter((todo) => todo.completed);
    }
    return todos;
  };
  
  const filteredTodos = getFilteredTodos();
  const activeCount = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="app">
      <h1>My Todo App</h1>
      
      <form onSubmit={addTodo}>
        <input 
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>
      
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
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        saveEdit();
                      }
                      if (e.key === 'Escape') {
                        cancelEdit();
                      }
                    }}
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
```

---

## Bonus: Keyboard Shortcuts

I added a bonus feature in the final code! Notice these lines:

```javascript
onKeyPress={(e) => {
  if (e.key === 'Enter') {
    saveEdit();
  }
  if (e.key === 'Escape') {
    cancelEdit();
  }
}}
```

This allows users to:
- Press **Enter** to save while editing
- Press **Escape** to cancel

---

## Summary: What You Built

Congratulations! You've built a fully functional Todo app with:

✅ Add new todos  
✅ Mark todos as complete/incomplete  
✅ Delete todos  
✅ Edit existing todos  
✅ Filter todos (All/Active/Completed)  
✅ Persist data with localStorage  
✅ Beautiful, responsive design  
✅ Empty state messages  
✅ Keyboard shortcuts  

---

## Key React Concepts You Learned

1. **Components** - Building blocks of React apps
2. **JSX** - Writing HTML in JavaScript  
3. **State (useState)** - Managing changing data
4. **Props** - Passing data between components
5. **Event Handling** - Responding to user actions
6. **Controlled Inputs** - Form inputs managed by React
7. **Array Methods** - map(), filter() for rendering lists
8. **Conditional Rendering** - Showing different UI based on conditions
9. **Side Effects (useEffect)** - Running code at specific times
10. **localStorage** - Persisting data in the browser

---

## Common Errors You Might Encounter

### Error: "Cannot read property 'map' of undefined"

**Cause:** Trying to map over an array that doesn't exist or is undefined.

**Solution:**
```javascript
// Wrong
{todos.map(...)} // If todos is undefined

// Correct - provide default value
const [todos, setTodos] = useState([]); // Initialize as empty array

// Or use optional chaining
{todos?.map(...)}
```

### Error: "Too many re-renders"

**Cause:** Calling a state setter directly in the render, creating an infinite loop.

**Wrong:**
```javascript
function Component() {
  const [count, setCount] = useState(0);
  setCount(count + 1); // This runs on every render!
  return <div>{count}</div>;
}
```

**Correct:**
```javascript
function Component() {
  const [count, setCount] = useState(0);
  
  const increment = () => {
    setCount(count + 1); // Only runs when called
  };
  
  return <button onClick={increment}>{count}</button>;
}
```

### Error: localStorage Quota Exceeded

**Cause:** Trying to save too much data to localStorage (usually 5-10MB limit).

**Solution:**
- Clear old data: `localStorage.clear()`
- Save only essential data
- Consider using IndexedDB for larger data

### Error: "Objects are not valid as React child"

**Cause:** Trying to render an object directly.

**Wrong:**
```javascript
const todo = { id: 1, text: 'Learn React' };
return <div>{todo}</div>; // Error!
```

**Correct:**
```javascript
const todo = { id: 1, text: 'Learn React' };
return <div>{todo.text}</div>; // Render the text property
```

---

## Next Steps

Now that you've mastered a Todo app, try these challenges:

### Easy Challenges:
1. Add a "Clear Completed" button
2. Add a due date to todos
3. Add priority levels (high, medium, low)
4. Add categories/tags

### Medium Challenges:
1. Add drag-and-drop reordering
2. Add animations when adding/removing todos
3. Add a search/filter by text
4. Add undo/redo functionality

### Advanced Challenges:
1. Sync todos across tabs using storage events
2. Add subtasks to todos
3. Add a calendar view
4. Build a backend API and sync todos to a server

---

## Resources

- [React Official Docs](https://react.dev/)
- [MDN JavaScript Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [CSS-Tricks](https://css-tricks.com/)
- [Can I Use](https://caniuse.com/) - Check browser support

---

## Final Thoughts

You've just built a real, production-ready Todo app! You learned React fundamentals by building something practical, one step at a time. 

The key to mastering React is practice. Build more projects, experiment with the code, break things and fix them. Every error message is a learning opportunity.

Happy coding! 🎉 : 'normal' }}
        >
          Completed ({todos.length - activeCount})
        </button>
      </div>
      
      {/* Display filtered todos */}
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
    </div>
  );
}

export default App;
```

**Explanation of new code:**

**Line 14:**
```javascript
const [filter, setFilter] = useState('all');
```
- State to track which filter is active
- Can be `'all'`, `'active'`, or `'completed'`
- Initialized to `'all'` (show all todos)

**Lines 77-86: getFilteredTodos function**

```javascript
const getFilteredTodos = () => {
  if (filter === 'active') {
    return todos.filter((todo) => !todo.completed);
  }
  if (filter === 'completed') {
    return todos.filter((todo) => todo.completed);
  }
  return todos;
};
```

**Breaking it down:**
- This function returns different arrays based on the filter
- `filter === 'active'` - If showing active:
  - `todos.filter((todo) => !todo.completed)` - Keep only incomplete todos
  - `!todo.completed` means "not completed" (the `!` negates the boolean)
- `filter === 'completed'` - If showing completed:
  - `todos.filter((todo) => todo.completed)` - Keep only completed todos
- Otherwise return all todos

**Line 89:**
```javascript
const filteredTodos = getFilteredTodos();
```
- Call the function to get the array of todos to display
- This recalculates every time the component renders
- If `todos` or `filter` changes, we automatically get the right list

**Line 92:**
```javascript
const activeCount = todos.filter((todo) => !todo.completed).length;
```
- Count how many todos are not completed
- `.filter()` returns an array, `.length` gives us the count
- We use this to show "Active (3)" on the button

**Lines 113-136: Filter buttons**

```javascript
<div className="filters">
  <button 
    onClick={() => setFilter('all')}
    style={{ fontWeight: filter === 'all' ? 'bold' : 'normal' }}
  >
    All ({todos.length})
  </button>
  {/* ... more buttons ... */}
</div>
```

**Each button:**
- `onClick={() => setFilter('all')}` - Sets the filter when clicked
- `style={{ fontWeight: filter === 'all' ? 'bold' : 'normal' }}` - Makes the active filter bold
  - If this filter is active, use bold text
  - Otherwise use normal weight
- `All ({todos.length})` - Shows the count

**Understanding the counts:**
- `All ({todos.length})` - Total number of todos
- `Active ({activeCount})` - Number of incomplete todos
- `Completed ({todos.length - activeCount})` - Number of completed todos
  - Total minus active equals completed

**Line 140:**
```javascript
{filteredTodos.map((todo) => (
```
- Now we map over `filteredTodos` instead of `todos`
- This means we only render the todos that match the current filter

**What you should see:**
- Three filter buttons showing counts
- Click "Active" - Only incomplete todos show
- Click "Completed" - Only completed todos show
- Click "All" - All todos show
- The active filter is bolded

**Try it:** 
1. Add some todos
2. Mark some as complete
3. Try each filter button
4. Watch the counts update as you add/complete/delete todos

---

## Step 9: Adding localStorage

Now let's save our todos so they persist when you refresh the page.

### Understanding localStorage (Concept)

localStorage is a browser API that lets you save data permanently (until manually cleared).

**Simple Example:**

```javascript
// Save data
localStorage.setItem('name', 'Alice');

// Retrieve data
const name = localStorage.getItem('name');
console.log(name); // 'Alice'

// Save objects (must convert to JSON string)
const user = { name: 'Bob', age: 30 };
localStorage.setItem('user', JSON.stringify(user));

// Retrieve objects (must parse from JSON string)
const savedUser = JSON.parse(localStorage.getItem('user'));
console.log(savedUser); // { name: 'Bob', age: 30 }

// Remove data
localStorage.removeItem('name');

// Clear all data
localStorage.clear();
```

**Key points:**
- localStorage can only store strings
- To save arrays/objects, use `JSON.stringify()` to convert to string
- To retrieve arrays/objects, use `JSON.parse()` to convert back
- Data persists even after closing the browser

### Understanding useEffect (Concept)

useEffect is a hook that runs code at specific times in a component's lifecycle.

**Simple Example:**

```javascript
import { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);
  
  // Run this code after every render
  useEffect(() => {
    console.log('Component rendered');
  });
  
  // Run this code only once when component mounts
  useEffect(() => {
    console.log('Component mounted');
  }, []); // Empty array = run once
  
  // Run this code when 'seconds' changes
  useEffect(() => {
    console.log('Seconds changed to:', seconds);
  }, [seconds]); // Run when seconds changes
  
  return <div>Seconds: {seconds}</div>;
}
```

**How useEffect works:**
- First argument: A function to run
- Second argument: Dependency array
  - No array: Runs after every render
  - Empty array `[]`: Runs once when component mounts
  - Array with values `[x, y]`: Runs when x or y changes

**For our app:**
- Load todos from localStorage when app starts
- Save todos to localStorage whenever they change

### Implementing localStorage

Update `src/App.js`:

```javascript
import { useState, useEffect } from 'react';

function App() {
  // Initialize todos from localStorage or use default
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
  
  const [inputValue, setInputValue] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [filter, setFilter] = useState('all');
  
  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    
    if (inputValue.trim() === '') {
      return;
    }
    
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };
    
    setTodos([...todos, newTodo]);
    setInputValue('');
  };
  
  const deleteTodo = (id) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  };
  
  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    
    setTodos(updatedTodos);
  };
  
  const startEdit = (id, currentText) => {
    setEditingId(id);
    setEditText(currentText);
  };
  
  const saveEdit = () => {
    if (editText.trim() === '') {
      return;
    }
    
    const updatedTodos = todos.map((todo) => {
      if (todo.id === editingId) {
        return { ...todo, text: editText };
      }
      return todo;
    });
    
    setTodos(updatedTodos);
    setEditingId(null);
    setEditText('');
  };
  
  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };
  
  const getFilteredTodos = () => {
    if (filter === 'active') {
      return todos.filter((todo) => !todo.completed);
    }
    if (filter === 'completed') {
      return todos.filter((todo) => todo.completed);
    }
    return todos;
  };
  
  const filteredTodos = getFilteredTodos();
  const activeCount = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="app">
      <h1>My Todo App</h1>
      
      <form onSubmit={addTodo}>
        <input 
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>
      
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
          style={{ fontWeight: filter === 'completed' ? 'bold'