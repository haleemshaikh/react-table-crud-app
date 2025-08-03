import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: [
    {
      id: 1,
      name: "Anas Shaikh",
      email: "anas@example.com",
      phone: "9586857412",
      status: "Active",
      createdAt: "2025-08-01",
    },
    {
      id: 2,
      name: "Zaid Momin",
      email: "zaid@example.com",
      phone: "9632541258",
      status: "Inactive",
      createdAt: "2025-07-30",
    },
    {
      id: 3,
      name: "Afaan Khan",
      email: "afaan@example.com",
      phone: "9745865412",
      status: "Active",
      createdAt: "2025-07-28",
    },
    {
      id: 4,
      name: "Sohel Shaikh",
      email: "sohel@example.com",
      phone: "8548746215",
      status: "Active",
      createdAt: "2025-07-25",
    },
    {
      id: 5,
      name: "Noman Ansari",
      email: "noman@example.com",
      phone: "8759654812",
      status: "Inactive",
      createdAt: "2025-07-20",
    },
    {
      id: 6,
      name: "Danish Shaikh",
      email: "danish@example.com",
      phone: "7451254635",
      status: "Active",
      createdAt: "2025-07-18",
    },
    {
      id: 7,
      name: "Adnan Shaikh",
      email: "adnan@example.com",
      phone: "9254685325",
      status: "Active",
      createdAt: "2025-07-15",
    },
    {
      id: 8,
      name: "Abuzar Ansari",
      email: "abuzar@example.com",
      phone: "9874584587",
      status: "Inactive",
      createdAt: "2025-07-12",
    },
    {
      id: 9,
      name: "Armash Ansari",
      email: "armash@example.com",
      phone: "6548458965",
      status: "Active",
      createdAt: "2025-07-10",
    },
    {
      id: 10,
      name: "Malik Shaikh",
      email: "malik@example.com",
      phone: "8457541256",
      status: "Active",
      createdAt: "2025-07-08",
    },
    {
      id: 11,
      name: "Arbaz Khan",
      email: "arbaz@example.com",
      phone: "9876543211",
      status: "Inactive",
      createdAt: "2025-07-05",
    },
    {
      id: 12,
      name: "Faisal Shaikh",
      email: "faisal@example.com",
      phone: "8765432110",
      status: "Active",
      createdAt: "2025-07-03",
    },
  ],
  loading: false,
  error: null,
};

const tableSlice = createSlice({
  name: "table",
  initialState,
  reducers: {
    addEntry: (state, action) => {
      console.log("Adding new entry:", action.payload);
      state.data.unshift(action.payload); // Add to beginning for better visibility
      state.error = null;
    },
    updateEntry: (state, action) => {
      const itemIndex = state.data.findIndex(
        (item) => item.id === action.payload.id
      );
      if (itemIndex !== -1) {
        state.data[itemIndex] = { ...state.data[itemIndex], ...action.payload };
        state.error = null;
      } else {
        console.warn("Item not found for update:", action.payload.id);
      }
    },
    deleteEntry: (state, action) => {
      const originalLength = state.data.length;
      state.data = state.data.filter((item) => item.id !== action.payload);
      state.error = null;

      if (state.data.length === originalLength) {
        console.warn("No item was deleted, id not found:", action.payload);
      }
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    clearError: (state) => {
      state.error = null;
    },
    // Bulk operations
    deleteMultiple: (state, action) => {
      state.data = state.data.filter(
        (item) => !action.payload.includes(item.id)
      );
    },
    resetData: (state) => {
      state.data = [];
      state.error = null;
    },
  },
});

export const {
  addEntry,
  updateEntry,
  deleteEntry,
  setLoading,
  setError,
  clearError,
  deleteMultiple,
  resetData,
} = tableSlice.actions;

export default tableSlice.reducer;