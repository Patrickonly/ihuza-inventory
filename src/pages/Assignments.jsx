import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faFilter, faDownload, faEdit, faTrash, faEye, faClipboardList, faCheckCircle, faClock, faExclamationCircle, faCheck, faTimes } from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';

const Assignments = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    assignedTo: '',
    assignedBy: '',
    department: '',
    priority: 'Medium',
    status: 'Pending',
    dueDate: '',
    completionPercentage: 0,
    description: ''
  });

  // Generate 10 static assignments
  const initialAssignments = [
    {
      id: 1,
      title: 'Inventory Audit - Q4 2024',
      assignedTo: 'User 12',
      assignedBy: 'Admin',
      department: 'Operations',
      priority: 'High',
      status: 'In Progress',
      dueDate: '2024-12-31',
      completionPercentage: 65,
      description: 'Complete physical count of all inventory items in warehouse A'
    },
    {
      id: 2,
      title: 'Stock Replenishment - Electronics',
      assignedTo: 'User 45',
      assignedBy: 'Manager',
      department: 'IT',
      priority: 'Medium',
      status: 'Pending',
      dueDate: '2024-12-28',
      completionPercentage: 0,
      description: 'Order and receive new stock for electronics department'
    },
    {
      id: 3,
      title: 'Product Categorization Update',
      assignedTo: 'User 78',
      assignedBy: 'Admin',
      department: 'Sales',
      priority: 'Low',
      status: 'Completed',
      dueDate: '2024-12-15',
      completionPercentage: 100,
      description: 'Update product categories in the system'
    },
    {
      id: 4,
      title: 'Warehouse Organization',
      assignedTo: 'User 23',
      assignedBy: 'Supervisor',
      department: 'Operations',
      priority: 'High',
      status: 'In Progress',
      dueDate: '2024-12-30',
      completionPercentage: 40,
      description: 'Reorganize warehouse layout for better efficiency'
    },
    {
      id: 5,
      title: 'Supplier Evaluation Report',
      assignedTo: 'User 56',
      assignedBy: 'Manager',
      department: 'Finance',
      priority: 'Medium',
      status: 'In Progress',
      dueDate: '2025-01-05',
      completionPercentage: 75,
      description: 'Evaluate top 5 suppliers and prepare performance report'
    },
    {
      id: 6,
      title: 'Damaged Items Inspection',
      assignedTo: 'User 89',
      assignedBy: 'Supervisor',
      department: 'Operations',
      priority: 'High',
      status: 'Pending',
      dueDate: '2024-12-27',
      completionPercentage: 0,
      description: 'Inspect and document all damaged inventory items'
    },
    {
      id: 7,
      title: 'Monthly Stock Report',
      assignedTo: 'User 34',
      assignedBy: 'Admin',
      department: 'Finance',
      priority: 'Medium',
      status: 'Completed',
      dueDate: '2024-12-20',
      completionPercentage: 100,
      description: 'Generate comprehensive monthly stock report'
    },
    {
      id: 8,
      title: 'Barcode System Implementation',
      assignedTo: 'User 67',
      assignedBy: 'Manager',
      department: 'IT',
      priority: 'High',
      status: 'In Progress',
      dueDate: '2025-01-10',
      completionPercentage: 30,
      description: 'Implement new barcode scanning system'
    },
    {
      id: 9,
      title: 'Expired Products Removal',
      assignedTo: 'User 91',
      assignedBy: 'Supervisor',
      department: 'Operations',
      priority: 'High',
      status: 'Pending',
      dueDate: '2024-12-26',
      completionPercentage: 0,
      description: 'Identify and remove all expired products from inventory'
    },
    {
      id: 10,
      title: 'Inventory Training Session',
      assignedTo: 'User 102',
      assignedBy: 'Admin',
      department: 'HR',
      priority: 'Low',
      status: 'Completed',
      dueDate: '2024-12-18',
      completionPercentage: 100,
      description: 'Conduct training for new staff on inventory management'
    }
  ];

  // Load assignments from localStorage or use initial data
  const [allAssignments, setAllAssignments] = useState(() => {
    const saved = localStorage.getItem('assignments');
    return saved ? JSON.parse(saved) : initialAssignments;
  });

  // Save assignments to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('assignments', JSON.stringify(allAssignments));
  }, [allAssignments]);

  // Filter assignments based on search
  const filteredAssignments = allAssignments.filter(assignment =>
    assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    assignment.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    assignment.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'Low':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed':
        return <FontAwesomeIcon icon={faCheckCircle} className="w-5 h-5 text-green-600 dark:text-green-400" />;
      case 'In Progress':
        return <FontAwesomeIcon icon={faClock} className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      case 'Pending':
        return <FontAwesomeIcon icon={faExclamationCircle} className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />;
      default:
        return <FontAwesomeIcon icon={faClipboardList} className="w-5 h-5" />;
    }
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Open modal for adding new assignment
  const openAddModal = () => {
    setEditingAssignment(null);
    setFormData({
      title: '',
      assignedTo: '',
      assignedBy: '',
      department: '',
      priority: 'Medium',
      status: 'Pending',
      dueDate: '',
      completionPercentage: 0,
      description: ''
    });
    setShowModal(true);
  };

  // Open modal for editing assignment
  const openEditModal = (assignment) => {
    setEditingAssignment(assignment);
    setFormData(assignment);
    setShowModal(true);
  };

  // Save assignment (add or edit)
  const saveAssignment = () => {
    if (!formData.title || !formData.assignedTo || !formData.dueDate) {
      toast.error('Please fill in all required fields!');
      return;
    }

    if (editingAssignment) {
      // Edit existing assignment
      setAllAssignments(prev => prev.map(assignment =>
        assignment.id === editingAssignment.id
          ? { ...formData, id: assignment.id }
          : assignment
      ));
      toast.success('Assignment updated successfully!', {
        position: "top-right",
        autoClose: 2000
      });
    } else {
      // Add new assignment
      const newAssignment = {
        ...formData,
        id: allAssignments.length > 0 ? Math.max(...allAssignments.map(a => a.id)) + 1 : 1
      };
      setAllAssignments(prev => [...prev, newAssignment]);
      toast.success('Assignment added successfully!', {
        position: "top-right",
        autoClose: 2000
      });
    }

    setShowModal(false);
  };

  // Open delete confirmation modal
  const openDeleteModal = (id) => {
    setDeletingId(id);
    setShowDeleteModal(true);
  };

  // Delete assignment
  const confirmDelete = () => {
    setAllAssignments(prev => prev.filter(assignment => assignment.id !== deletingId));
    setShowDeleteModal(false);
    setDeletingId(null);
    toast.success('Assignment deleted successfully!', {
      position: "top-right",
      autoClose: 2000
    });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Assignments Management</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Total {allAssignments.length} assignments
          </p>
        </div>
        <button onClick={openAddModal} className="btn-primary w-full md:w-auto">
          + Create New Assignment
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Completed</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">
                {allAssignments.filter(a => a.status === 'Completed').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faCheckCircle} className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">In Progress</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">
                {allAssignments.filter(a => a.status === 'In Progress').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faClock} className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Pending</p>
              <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mt-1">
                {allAssignments.filter(a => a.status === 'Pending').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faExclamationCircle} className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search assignments by title, assignee, or department..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn-secondary flex items-center justify-center gap-2">
            <FontAwesomeIcon icon={faFilter} /> Filter
          </button>
          <button className="btn-secondary flex items-center justify-center gap-2">
            <FontAwesomeIcon icon={faDownload} /> Export
          </button>
        </div>
      </div>

      {/* Assignments Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredAssignments.map((assignment) => (
          <div key={assignment.id} className="card hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {getStatusIcon(assignment.status)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    {assignment.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                    {assignment.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Assigned to:</span>
                <span className="font-medium text-gray-900 dark:text-white">{assignment.assignedTo}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Department:</span>
                <span className="font-medium text-gray-900 dark:text-white">{assignment.department}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Due Date:</span>
                <span className="font-medium text-gray-900 dark:text-white">{assignment.dueDate}</span>
              </div>
            </div>

            {/* Progress Bar */}
            {assignment.status !== 'Pending' && (
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-500 dark:text-gray-400">Progress</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{assignment.completionPercentage}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${assignment.completionPercentage}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 text-xs leading-5 font-semibold rounded-full ${getStatusColor(assignment.status)}`}>
                  {assignment.status}
                </span>
                <span className={`px-2 py-1 text-xs leading-5 font-semibold rounded-full ${getPriorityColor(assignment.priority)}`}>
                  {assignment.priority}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => openEditModal(assignment)} className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300 p-2">
                  <FontAwesomeIcon icon={faEdit} />
                </button>
                <button onClick={() => openDeleteModal(assignment.id)} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 p-2">
                  <FontAwesomeIcon icon={faTrash} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredAssignments.length === 0 && (
        <div className="card text-center py-12">
          <FontAwesomeIcon icon={faClipboardList} className="mx-auto w-12 h-12 text-gray-400 mb-4" />
          <p className="text-gray-500 dark:text-gray-400">No assignments found matching your search.</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                {editingAssignment ? 'Edit Assignment' : 'Add New Assignment'}
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Assigned To *</label>
                    <input
                      type="text"
                      name="assignedTo"
                      value={formData.assignedTo}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Assigned By</label>
                    <input
                      type="text"
                      name="assignedBy"
                      value={formData.assignedBy}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Department</label>
                    <select
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option>Operations</option>
                      <option>IT</option>
                      <option>Sales</option>
                      <option>Finance</option>
                      <option>HR</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Priority</label>
                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Due Date *</label>
                    <input
                      type="date"
                      name="dueDate"
                      value={formData.dueDate}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Completion %</label>
                  <input
                    type="number"
                    name="completionPercentage"
                    value={formData.completionPercentage}
                    onChange={handleInputChange}
                    min="0"
                    max="100"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={saveAssignment} className="flex-1 btn-primary">
                  {editingAssignment ? 'Update' : 'Create'}
                </button>
                <button onClick={() => setShowModal(false)} className="flex-1 btn-secondary">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Confirm Delete</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Are you sure you want to delete this assignment? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={confirmDelete} className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg">
                Delete
              </button>
              <button onClick={() => setShowDeleteModal(false)} className="flex-1 btn-secondary">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assignments;
