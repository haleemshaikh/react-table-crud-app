import React, { useState, useMemo, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteEntry, updateEntry } from "../redux/tableSlice";
import { exportToExcel } from "../utils/exportToExcel";

const Table = () => {
  const tableData = useSelector((state) => state.table.data);
  const dispatch = useDispatch();
  
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPageNum, setCurrentPageNum] = useState(1);
  const [editingRowId, setEditingRowId] = useState(null);
  const [editData, setEditData] = useState({});
  
  const itemsPerPage = 10;

  // Define the column order to ensure ID appears first
  const columnOrder = ['id', 'name', 'email', 'phone', 'status', 'createdAt'];
  
  // Column headers mapping for better display
  const columnHeaders = {
    id: 'ID',
    name: 'Name', 
    email: 'Email',
    phone: 'Phone',
    status: 'Status',
    createdAt: 'Created Date'
  };

  const filteredTableData = useMemo(() => {
    console.log("Filtering data with search term:", searchTerm);
    if (!searchTerm) return tableData;
    
    return tableData.filter((row) => {
      const searchableText = Object.values(row).join(" ").toLowerCase();
      return searchableText.includes(searchTerm.toLowerCase());
    });
  }, [searchTerm, tableData]);

  const sortedTableData = useMemo(() => {
    if (!sortConfig.key) return filteredTableData;
    
    const sortableData = [...filteredTableData];
    
    return sortableData.sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      
      if (aValue < bValue) {
        return sortConfig.direction === "asc" ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === "asc" ? 1 : -1;
      }
      return 0;
    });
  }, [filteredTableData, sortConfig]);

  const paginatedTableData = useMemo(() => {
    const startIndex = (currentPageNum - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return sortedTableData.slice(startIndex, endIndex);
  }, [sortedTableData, currentPageNum, itemsPerPage]);

  const totalPages = Math.ceil(filteredTableData.length / itemsPerPage);
  const totalEntries = filteredTableData.length;
  const currentStartEntry = (currentPageNum - 1) * itemsPerPage + 1;
  const currentEndEntry = Math.min(currentPageNum * itemsPerPage, totalEntries);

  const handleColumnSort = useCallback((columnKey) => {
    console.log("Sorting by column:", columnKey);
    setSortConfig((previousSort) => ({
      key: columnKey,
      direction: previousSort.key === columnKey && previousSort.direction === "asc" ? "desc" : "asc",
    }));
  }, []);

  const handleDeleteEntry = (entryId) => {
    if (window.confirm("Are you sure you want to delete this entry?")) {
      dispatch(deleteEntry(entryId));
      console.log("Deleted entry with id:", entryId);
    }
  };

  const startEditing = (rowData) => {
    setEditingRowId(rowData.id);
    setEditData(rowData);
  };

  const saveEditedData = () => {
    dispatch(updateEntry(editData));
    setEditingRowId(null);
    setEditData({});
    console.log("Updated entry:", editData);
  };

  const cancelEditing = () => {
    setEditingRowId(null);
    setEditData({});
  };

  const getSortingIndicator = (columnKey) => {
    if (sortConfig.key === columnKey) {
      return sortConfig.direction === "asc" ? " ▲" : " ▼";
    }
    return " ↕";
  };

  const handleSearchChange = (e) => {
    const newSearchTerm = e.target.value;
    setSearchTerm(newSearchTerm);
    setCurrentPageNum(1);
  };

  const clearSearch = () => {
    setSearchTerm("");
    setCurrentPageNum(1);
  };

  const handleExportData = () => {
    const fileName = `table_data_${new Date().toISOString().split('T')[0]}.xlsx`;
    exportToExcel(filteredTableData, fileName);
    console.log("Exported", filteredTableData.length, "rows to Excel");
  };

  if (tableData.length === 0) {
    return (
      <div className="mt-6 text-center py-8">
        <p className="text-gray-500 text-lg">No data available. Please add some entries using the form above.</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Search across all columns..."
            className="border border-gray-300 px-4 py-2 rounded-lg w-full sm:w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={handleSearchChange}
          />
          {searchTerm && (
            <button
              onClick={clearSearch}
              className="text-gray-500 hover:text-gray-700 px-2"
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={handleExportData}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
            disabled={filteredTableData.length === 0}
          >
            📊 Export to Excel ({filteredTableData.length} rows)
          </button>
        </div>
      </div>

      <div className="mb-4 text-sm text-gray-600">
        Showing {currentStartEntry} to {currentEndEntry} of {totalEntries} entries
        {searchTerm && ` (filtered from ${tableData.length} total entries)`}
      </div>

      <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-50">
            <tr>
              {columnOrder.map((columnKey) => (
                <th
                  key={columnKey}
                  className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleColumnSort(columnKey)}
                >
                  <div className="flex items-center justify-between">
                    {columnHeaders[columnKey] || columnKey.charAt(0).toUpperCase() + columnKey.slice(1)}
                    <span className="text-gray-400">{getSortingIndicator(columnKey)}</span>
                  </div>
                </th>
              ))}
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedTableData.map((rowData, rowIndex) => (
              <tr key={rowData.id} className="hover:bg-gray-50 transition-colors">
                {columnOrder.map((columnKey) => (
                  <td key={columnKey} className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                    {editingRowId === rowData.id && columnKey !== 'id' && columnKey !== 'createdAt' ? (
                      columnKey === 'status' ? (
                        <select
                          value={editData[columnKey] || ''}
                          onChange={(e) => setEditData({...editData, [columnKey]: e.target.value})}
                          className="border border-gray-300 px-2 py-1 rounded w-full focus:outline-none focus:ring-1 focus:ring-blue-500"
                        >
                          <option value="">Select Status</option>
                          <option value="Active">Active</option>
                          <option value="Inactive">Inactive</option>
                        </select>
                      ) : (
                        <input
                          type={columnKey === 'email' ? 'email' : columnKey === 'phone' ? 'tel' : 'text'}
                          value={editData[columnKey] || ''}
                          onChange={(e) => setEditData({...editData, [columnKey]: e.target.value})}
                          className="border border-gray-300 px-2 py-1 rounded w-full focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      )
                    ) : (
                      <span className={columnKey === 'status' ? 
                        `px-2 py-1 text-xs rounded-full ${rowData[columnKey] === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}` 
                        : columnKey === 'id' ? 'font-medium text-blue-600' : ''}>
                        {rowData[columnKey]}
                      </span>
                    )}
                  </td>
                ))}
                
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                  {editingRowId === rowData.id ? (
                    <div className="flex gap-2">
                      <button
                        onClick={saveEditedData}
                        className="text-green-600 hover:text-green-800 font-medium"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEditing}
                        className="text-gray-600 hover:text-gray-800 font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => startEditing(rowData)}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteEntry(rowData.id)}
                        className="text-red-600 hover:text-red-800 font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-4">
        <div className="text-sm text-gray-600">
          Page {currentPageNum} of {totalPages}
        </div>
        
        <div className="flex items-center gap-2">
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            onClick={() => setCurrentPageNum(1)}
            disabled={currentPageNum === 1}
          >
            First
          </button>
          
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            onClick={() => setCurrentPageNum((prevPage) => Math.max(prevPage - 1, 1))}
            disabled={currentPageNum === 1}
          >
            Previous
          </button>
          
          {[...Array(Math.min(5, totalPages))].map((_, index) => {
            const pageNumber = currentPageNum - 2 + index;
            if (pageNumber < 1 || pageNumber > totalPages) return null;
            
            return (
              <button
                key={pageNumber}
                className={`px-3 py-2 rounded transition-colors ${
                  pageNumber === currentPageNum 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
                onClick={() => setCurrentPageNum(pageNumber)}
              >
                {pageNumber}
              </button>
            );
          })}

          <button
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            onClick={() => setCurrentPageNum((prevPage) => Math.min(prevPage + 1, totalPages))}
            disabled={currentPageNum === totalPages}
          >
            Next
          </button>
          
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            onClick={() => setCurrentPageNum(totalPages)}
            disabled={currentPageNum === totalPages}
          >
            Last
          </button>
        </div>
      </div>
    </div>
  );
};

export default Table;