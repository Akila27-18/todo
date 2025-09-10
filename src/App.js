
import React from "react";
import { ThemeProvider } from "./ThemeContext";

import TodoList from "./TodoList";

function App() {
  return (
    <ThemeProvider>
    
      <TodoList />
    </ThemeProvider>
  );
}

export default App;
