import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteTodos,
  fromCancelledToNew,
  fromNewToCancelled,
  pushToCancelled,
  pushToFinishedTodos,
  pushToNewTodos,
} from "./todosSlice";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { FaXmark } from "react-icons/fa6";

function App() {
  const [todo, setTodo] = useState("");
  const dispatch = useDispatch();
  const { newTodos, finishedTodos, cancelledTodos } = useSelector(
    (store) => store.allTodos
  );

  const onSubmitHandler = (e) => {
    e.preventDefault();
    dispatch(pushToNewTodos(todo));
    setTodo("");
  };

  const onPushToFinishedTodos = (id) => {
    dispatch(pushToFinishedTodos(id, newTodos));
  };

  const onPushToCancelledTodosFromFinishedTodos = (id) => {
    dispatch(pushToCancelled(id, finishedTodos));
  };
  const onPushToCancelledTodosFromNewTodos = (id) => {
    dispatch(fromNewToCancelled(id, newTodos));
  };

  const onFromCancelledToNewTodos = (id) => {
    dispatch(fromCancelledToNew(id, cancelledTodos));
  };

  const onDeleteTodo = (id) => {
    dispatch(deleteTodos(id, cancelledTodos));
  };

  return (
    <div className="todo-app">
      <h1 className="app-title">Codesmann Todo</h1>
      <form className="todo-form" onSubmit={onSubmitHandler}>
        <input
          type="text"
          placeholder="New todo"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          className="todo-input"
        />
        <button className="todo-add-btn">Add</button>
      </form>

      <section className="todo-sections">
        <div className="todo-section new-todos">
          <h2 className="section-title">New Todos</h2>
          <ul className="todo-list">
            {newTodos.map((todo) => (
              <li key={todo.id} className="todo-item">
                <span className="todo-text">{todo.value}</span>
                <span className="todo-actions">
                  <button
                    onClick={() => onPushToFinishedTodos(todo.id)}
                    className="btn success">
                    <IoIosCheckmarkCircle />
                  </button>
                  <button
                    onClick={() => onPushToCancelledTodosFromNewTodos(todo.id)}
                    className="btn danger">
                    <FaXmark />
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="todo-section finished-todos">
          <h2 className="section-title">Completed Todos</h2>
          <ul className="todo-list">
            {finishedTodos.map((todo) => (
              <li key={todo.id} className="todo-item">
                <span className="todo-text done">{todo.value}</span>
                <span className="todo-actions">
                  <button
                    onClick={() =>
                      onPushToCancelledTodosFromFinishedTodos(todo.id)
                    }
                    className="btn danger">
                    <FaXmark />
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="todo-section cancelled-todos">
          <h2 className="section-title">Cancelled Todos</h2>
          <ul className="todo-list">
            {cancelledTodos.map((todo) => (
              <li key={todo.id} className="todo-item">
                <span className="todo-text cancelled">{todo.value}</span>
                <span className="todo-actions">
                  <button
                    onClick={() => onFromCancelledToNewTodos(todo.id)}
                    className="btn success">
                    <IoIosCheckmarkCircle />
                  </button>
                  <button
                    onClick={() => onDeleteTodo(todo.id)}
                    className="btn danger">
                    <FaXmark />
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default App;
