import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { addEntry } from "../redux/tableSlice";

const Form = () => {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const dispatch = useDispatch();
  const tableData = useSelector((state) => state.table.data);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const onSubmit = async (formData) => {
    try {
      console.log("Form submitted with data:", formData); // Debug log - will remove later

      // Generate a simple incremental ID
      const newId = tableData.length > 0 ? Math.max(...tableData.map(item => item.id)) + 1 : 1;

      const newEntry = {
        id: newId,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        status: formData.status,
        createdAt: new Date().toISOString().split("T")[0]
      };

      dispatch(addEntry(newEntry));
      reset();
      setShowSuccessMessage(true);

      setTimeout(() => setShowSuccessMessage(false), 3000);
    } catch (error) {
      console.error("Error adding entry:", error);
    }
  };

  const phoneValidationRules = {
    required: "Phone number is required",
    pattern: {
      value: /^[6-9]\d{9}$/,
      message: "Please enter a valid 10-digit Indian phone number"
    }
  };

  const emailValidationRules = {
    required: "Email is required",
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: "Please enter a valid email address"
    }
  };

  const nameValidationRules = {
    required: "Name is required",
    minLength: {
      value: 2,
      message: "Name must be at least 2 characters long"
    },
    maxLength: {
      value: 50,
      message: "Name must not exceed 50 characters"
    },
    pattern: {
      value: /^[a-zA-Z\s]+$/,
      message: "Name can only contain letters and spaces"
    }
  };

  const handleFormReset = () => {
    reset();
    setShowSuccessMessage(false);
    console.log("Form reset"); // Debug
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Add New Entry</h2>

      {showSuccessMessage && (
        <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
          ✅ Entry added successfully!
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">Name *</label>
          <input
            type="text"
            placeholder="Enter full name"
            {...register("name", nameValidationRules)}
            className={`border px-3 py-2 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">Email *</label>
          <input
            type="email"
            placeholder="Enter email address"
            {...register("email", emailValidationRules)}
            className={`border px-3 py-2 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">Phone *</label>
          <input
            type="tel"
            placeholder="Enter 10-digit phone number"
            {...register("phone", phoneValidationRules)}
            className={`border px-3 py-2 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.phone ? 'border-red-500' : 'border-gray-300'
              }`}
          />
          {errors.phone && (
            <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">Status *</label>
          <select
            {...register("status", { required: "Status is required" })}
            className={`border px-3 py-2 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.status ? 'border-red-500' : 'border-gray-300'
              }`}
          >
            <option value="">Select Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          {errors.status && (
            <p className="text-red-500 text-xs mt-1">{errors.status.message}</p>
          )}
        </div>

        <div className="sm:col-span-2 lg:col-span-4 flex gap-3 mt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Adding...
              </>
            ) : (
              <>
                ➕ Add Entry
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleFormReset}
            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-md transition-colors"
          >
            🔄 Reset Form
          </button>
        </div>
      </form>

      <div className="mt-4 text-sm text-gray-600">
        <p>* Required fields</p>
        <p className="mt-1">📱 Phone format: 10-digit Indian mobile number (starting with 6-9)</p>
      </div>
    </div>
  );
};

export default Form;