import React from "react";
import ToDoList from "./ToDoList";

class ToDo extends React.Component {
  state = (() => {
    const saved =
      typeof window !== "undefined" ? localStorage.getItem("todos") : null;
    const initialTodoZ = saved
      ? JSON.parse(saved)
      : [
          { id: "1", name: "first todo" },
          { id: "2", name: "second todo" },
          { id: "3", name: "third todo" },
          { id: "4", name: "fourth todo" },
        ];
    return {
      todos: initialTodoZ,
      input: "",
      timer: 0,
    };
  })();
  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({ timer: prevState.timer + 1 }));
    }, 1000);
    const saved = localStorage.getItem("todos");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          this.setState({ todos: parsed });
        }
      } catch (e) {}
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.todos !== this.state.todos) {
      localStorage.setItem("todos", JSON.stringify(this.state.todos));
    }
  }

  addTodo = () => {
    const value = String(this.state.input).trim();
    if (!value) return;

    const maxId = this.state.todos.length
      ? Math.max(...this.state.todos.map((t) => Number(t.id)))
      : 0;
    const newTodo = { id: String(maxId + 1), name: value };

    this.setState((prev) => ({
      todos: [...prev.todos, newTodo],
      input: "",
    }));
  };

  removeTodo = (id) => {
    this.setState((prev) => ({
      todos: prev.todos.filter((t) => t.id !== id),
    }));
  };

  onInputChange = (e) => this.setState({ input: e.target.value });

  onKeyDown = (e) => {
    if (e.key === "Enter") {
      this.addTodo();
    }
  };

  clearTodoList = () => {
    localStorage.removeItem("todos");
    this.setState({ todos: [] });
  };

  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  render() {
    const { todos, input } = this.state;
    return (
      <div>
        <h2>Timer: {this.state.timer}</h2>
        <input
          value={input}
          onChange={this.onInputChange}
          onKeyDown={this.onKeyDown}
        />
        <button onClick={this.addTodo} style={{ marginLeft: 8 }}>
          Add ToDo
        </button>

        <button onClick={this.clearTodoList} style={{ marginLeft: 8 }}>
          Clear Todo List
        </button>

        <h2> {todos.length}</h2>

        <ToDoList todos={todos} onRemove={this.removeTodo} />
      </div>
    );
  }
}

export default ToDo;
