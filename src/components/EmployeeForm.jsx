import React, { useState } from 'react';

const EmployeeForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    department: ''
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.position) return;
    onAdd(formData);
    setFormData({ name: '', position: '', department: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        className="border p-2 mr-2"
      />
      <input
        name="position"
        placeholder="Position"
        value={formData.position}
        onChange={handleChange}
        className="border p-2 mr-2"
      />
      <input
        name="department"
        placeholder="Department"
        value={formData.department}
        onChange={handleChange}
        className="border p-2 mr-2"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Add
      </button>
    </form>
  );
};

export default EmployeeForm;
