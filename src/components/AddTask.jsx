import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/actions';

const AddTask = () => {
  const [desc, setDesc] = useState('');
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (desc.trim()) {
      dispatch(addTask(desc));
      setDesc('');
    }
  };

  return (
    <div className=''>
    <div className="mb-4">
      <input
        type="text"
        placeholder="Enter task"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        className="p-2 border text-black"
      />
      <button onClick={handleAdd} className="ml-2 px-4 py-2 bg-blue-600 rounded">
        Add
      </button>
    </div>
    </div>
  );
};

export default AddTask;
