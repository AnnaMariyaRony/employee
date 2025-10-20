import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Employee } from '../types';

interface EmployeeFormProps {
  addEmployee: (employee: Omit<Employee, 'id'>) => Promise<void>;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({ addEmployee }) => {
  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('');
  const [location, setLocation] = useState('');
  const [salary, setSalary] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !designation || !location || !salary) {
        alert("Please fill out all fields.");
        return;
    }
    
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await addEmployee({ 
        name, 
        designation, 
        location, 
        salary, 
        email: `${name.toLowerCase().replace(/\s+/g, '.')}@example.com` 
      });
      // Navigate to home page on successful submission
      navigate('/');
    } catch (error) {
      setSubmitError("An unexpected error occurred while adding the employee.");
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-secondary p-8 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-white text-center">Add New Employee</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-300">
            Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full bg-accent border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-highlight focus:border-highlight disabled:opacity-50"
            required
            disabled={isSubmitting}
          />
        </div>
        <div>
          <label htmlFor="designation" className="block text-sm font-medium text-gray-300">
            Designation
          </label>
          <input
            type="text"
            id="designation"
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            className="mt-1 block w-full bg-accent border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-highlight focus:border-highlight disabled:opacity-50"
            required
            disabled={isSubmitting}
          />
        </div>
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-300">
            Location
          </label>
          <input
            type="text"
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="mt-1 block w-full bg-accent border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-highlight focus:border-highlight disabled:opacity-50"
            required
            disabled={isSubmitting}
          />
        </div>
        <div>
          <label htmlFor="salary" className="block text-sm font-medium text-gray-300">
            Salary
          </label>
          <input
            type="text"
            id="salary"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            className="mt-1 block w-full bg-accent border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-highlight focus:border-highlight disabled:opacity-50"
            placeholder="e.g., $90,000"
            required
            disabled={isSubmitting}
          />
        </div>

        {submitError && <p className="text-sm text-center text-red-400 bg-red-900/30 p-3 rounded-md">{submitError}</p>}

        <div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-highlight hover:bg-teal-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-highlight focus:ring-offset-secondary transition-colors duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Adding Employee...' : 'Add Employee'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;