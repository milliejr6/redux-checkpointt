import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Task from './Task';
import { setFilter } from '../redux/actions';

const ListTask = () => {
  const { tasks, filter } = useSelector((state) => state);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'DONE') return task.isDone;
    if (filter === 'NOT_DONE') return !task.isDone;
    return true;
  });

  return (
    <div>
      <div className="mb-4 space-x-2">
        <button onClick={() => dispatch(setFilter('ALL'))} className="px-3 py-1 bg-gray-700">All</button>
        <button onClick={() => dispatch(setFilter('DONE'))} className="px-3 py-1 bg-green-600">Done</button>
        <button onClick={() => dispatch(setFilter('NOT_DONE'))} className="px-3 py-1 bg-red-600">Not Done</button>
      </div>

      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
};

export default ListTask;
