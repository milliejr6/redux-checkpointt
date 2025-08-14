export const addTask = (description) => ({
  type: 'ADD_TASK',
  payload: { description },
});

export const toggleTask = (id) => ({
  type: 'TOGGLE_TASK',
  payload: id,
});

export const editTask = (id, newDesc) => ({
  type: 'EDIT_TASK',
  payload: { id, newDesc },
});

export const setFilter = (filter) => ({
  type: 'SET_FILTER',
  payload: filter,
});
