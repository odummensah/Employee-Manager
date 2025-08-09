import React, { useState } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';

const App = () => {
  const [employees, setEmployees] = useState([]);

  const addEmployee = (employee) => {
    setEmployees([...employees, { id: Date.now(), ...employee }]);
  };

  const updateEmployee = (updated) => {
    setEmployees(employees.map(emp => emp.id === updated.id ? updated : emp));
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Employee Manager</h1>
      <EmployeeForm onAdd={addEmployee} />
      <EmployeeList 
        employees={employees} 
        onUpdate={updateEmployee} 
        onDelete={deleteEmployee} 
      />
    </div>
  );
};

export default App;
