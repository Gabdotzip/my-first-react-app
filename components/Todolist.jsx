const todos = [
  { task: "mow the yard", id: crypto.randomUUID() },
  { task: "work on odin projects", id: crypto.randomUUID() },
  { task: "feed the cat", id: crypto.randomUUID() },
];

function Todolist() {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.task}</li>
      ))}
    </ul>
  );
}

export default Todolist;
