const initialState = {
  tasks: [],
  filter: 'ALL', // or 'DONE', 'NOT_DONE'
};

const taskReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'ADD_TASK':
      const newTask = {
        id: Date.now(),
        description: action.payload.description,
        isDone: false,
      };
      return { ...state, tasks: [...state.tasks, newTask] };

    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload ? { ...task, isDone: !task.isDone } : task
        ),
      };

    case 'EDIT_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? { ...task, description: action.payload.newDesc } : task
        ),
      };

    case 'SET_FILTER':
      return { ...state, filter: action.payload };

    default:
      return state;
  }
};

export default taskReducer;
