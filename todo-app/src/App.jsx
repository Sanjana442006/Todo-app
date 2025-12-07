import { useState, useEffect } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Checkbox,
  Paper
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function App() {
  const [todos, setTodos] = useState(() => {
    // Load from local storage
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState("");

  // Save todos in local storage whenever changed
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (input.trim() === "") return;
    setTodos([...todos, { text: input, completed: false }]);
    setInput("");
  };

  const toggleComplete = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  const deleteTodo = (index) => {
    const newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  };

  return (
    <Container maxWidth="sm" style={{ marginTop: "50px" }}>
      <Paper style={{ padding: "20px" }}>
        <Typography variant="h4" align="center" gutterBottom>
          Todo App
        </Typography>

        <TextField
          fullWidth
          label="Add a new task"
          variant="outlined"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <Button
          variant="contained"
          sx={{ marginTop: 2 }}
          fullWidth
          onClick={addTodo}
        >
          ADD
        </Button>

        <List sx={{ marginTop: 2 }}>
          {todos.map((todo, index) => (
            <ListItem
              key={index}
              secondaryAction={
                <IconButton edge="end" onClick={() => deleteTodo(index)}>
                  <DeleteIcon />
                </IconButton>
              }
            >
              <Checkbox
                checked={todo.completed}
                onChange={() => toggleComplete(index)}
              />
              <ListItemText
                primary={todo.text}
                style={{
                  textDecoration: todo.completed ? "line-through" : "none",
                }}
              />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Container>
  );
}