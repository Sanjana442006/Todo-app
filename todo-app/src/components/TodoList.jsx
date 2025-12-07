import {
  List,
  ListItem,
  Checkbox,
  ListItemText,
  IconButton
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

function TodoList({ todos, toggleComplete, deleteTodo }) {
  return (
    <List>
      {todos.map((todo) => (
        <ListItem
          key={todo.id}
          secondaryAction={
            <IconButton edge="end" onClick={() => deleteTodo(todo.id)}>
              <DeleteIcon />
            </IconButton>
          }
        >
          <Checkbox
            checked={todo.completed}
            onChange={() => toggleComplete(todo.id)}
          />
          <ListItemText
            primary={todo.text}
            sx={{
              textDecoration: todo.completed ? "line-through" : "none"
            }}
          />
        </ListItem>
      ))}
    </List>
  );
}

export default TodoList;