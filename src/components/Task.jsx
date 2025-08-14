import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from '../redux/actions';

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [edit, setEdit] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  const handleSave = () => {
    dispatch(editTask(task.id, newDesc));
    setEdit(false);
  };

  return (
    <div className="mb-2 flex items-center">
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
        className="mr-2"
      />
      {edit ? (
        <>
          <input
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            className="p-1 text-black"
          />
          <button onClick={handleSave} className="ml-2 px-2 bg-green-600">Save</button>
        </>
      ) : (
        <>
          <span className={task.isDone ? 'line-through' : ''}>{task.description}</span>
          <button onClick={() => setEdit(true)} className="ml-2 px-2 bg-yellow-500">Edit</button>
        </>
      )}
    </div>
  );
};

export default Task;
