
import React from 'react';
import { Employee } from '../types';

interface DashboardProps {
  employees: Employee[];
  isLoading: boolean;
  error: string | null;
}

const EmployeeCard: React.FC<{ employee: Employee }> = ({ employee }) => (
  <div className="bg-secondary rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col justify-between">
    <div>
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-highlight font-bold text-xl mr-4">
          {employee.name.charAt(0)}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">{employee.name}</h3>
          <p className="text-gray-400 text-sm">{employee.email}</p>
        </div>
      </div>
      {employee.designation && <p className="text-gray-300 mt-2"><strong>Designation:</strong> {employee.designation}</p>}
      {employee.location && <p className="text-gray-300"><strong>Location:</strong> {employee.location}</p>}
      {employee.salary && <p className="text-gray-300"><strong>Salary:</strong> {employee.salary}</p>}
    </div>
    <div className="text-right text-xs text-gray-500 mt-4">
      ID: {employee.id}
    </div>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ employees, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-highlight"></div>
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-red-400 bg-red-900/20 p-4 rounded-md">Error: {error}</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-white">Employee Dashboard</h1>
      {employees.length === 0 ? (
        <p className="text-center text-gray-400">No employees found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {employees.map((employee) => (
            <EmployeeCard key={employee.id} employee={employee} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
