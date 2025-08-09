import React from 'react';
import EmployeeCard from './EmployeeCard';

const EmployeeList = ({ employees, onUpdate, onDelete }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {employees.map(emp => (
        <EmployeeCard
          key={emp.id}
          employee={emp}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default EmployeeList;
