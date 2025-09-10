const initialState = {
  newTodos: [],
  finishedTodos: [],
  cancelledTodos: [],
};

export default function todosReducer(state = initialState, action) {
  switch (action.type) {
    case "todos/pushToNewTodos":
      return { ...state, newTodos: [...state.newTodos, action.payload] };
    case "todos/pushToFinishedTodos":
      return {
        ...state,
        finishedTodos: [...state.finishedTodos, action.payload],
        newTodos: state.newTodos.filter(
          (todo) => todo.id !== action.payload.id
        ),
      };
    case "todos/pushToCancedTodos":
      return {
        ...state,
        cancelledTodos: [...state.cancelledTodos, action.payload],
        finishedTodos: state.finishedTodos.filter(
          (todo) => todo.id !== action.payload.id
        ),
      };
    case "todos/fromCancelledToNew":
      return {
        ...state,
        newTodos: [...state.newTodos, action.payload],
        cancelledTodos: state.cancelledTodos.filter(
          (todo) => todo.id !== action.payload.id
        ),
      };
    case "todos/fromNewToCancelled":
      return {
        ...state,
        cancelledTodos: [...state.cancelledTodos, action.payload],
        newTodos: state.newTodos.filter(
          (todo) => todo.id !== action.payload.id
        ),
      };

    case "todos/deleteTodos":
      return {
        ...state,
        cancelledTodos: state.cancelledTodos.filter(
          (todo) => todo.id !== action.payload.id
        ),
      };

    default:
      return state;
  }
}

export const pushToNewTodos = (todo) => {
  return {
    type: "todos/pushToNewTodos",
    payload: { id: Math.floor(Math.random() * 1000), value: todo },
  };
};

export const pushToFinishedTodos = (id, array) => {
  const todo = array.find((el) => el.id === id);
  return {
    type: "todos/pushToFinishedTodos",
    payload: todo,
  };
};

export const pushToCancelled = (id, array) => {
  const todo = array.find((el) => el.id === id);
  return { type: "todos/pushToCancedTodos", payload: todo };
};

export const fromCancelledToNew = (id, array) => {
  const todo = array.find((el) => el.id === id);
  return {
    type: "todos/fromCancelledToNew",
    payload: todo,
  };
};
export const fromNewToCancelled = (id, array) => {
  const todo = array.find((el) => el.id === id);
  return {
    type: "todos/fromNewToCancelled",
    payload: todo,
  };
};

export const deleteTodos = (id, array) => {
  const todo = array.find((todo) => todo.id === id);
  return {
    type: "todos/deleteTodos",
    payload: todo,
  };
};
