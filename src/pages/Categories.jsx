import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faPlus, faEdit, faTrash, faBox, faThLarge, faTimes, faSave, faCheck } from '@fortawesome/free-solid-svg-icons';
import { toast } from 'react-toastify';

const Categories = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    productCount: 0,
    icon: '📦',
    color: 'blue',
    subcategories: [],
    status: 'Active'
  });
  const [subcategoryInput, setSubcategoryInput] = useState('');

  // Initial categories data
  const initialCategories = [
    {
      id: 1,
      name: 'Electronics',
      description: 'Electronic devices, gadgets, and accessories',
      productCount: 25,
      icon: '💻',
      color: 'blue',
      subcategories: ['Computers', 'Mobile Phones', 'Accessories'],
      createdDate: '2024-01-15',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Furniture',
      description: 'Office and home furniture items',
      productCount: 18,
      icon: '🪑',
      color: 'amber',
      subcategories: ['Office Chairs', 'Desks', 'Storage'],
      createdDate: '2024-02-10',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Clothing',
      description: 'Apparel and fashion accessories',
      productCount: 32,
      icon: '👔',
      color: 'pink',
      subcategories: ['Men', 'Women', 'Accessories'],
      createdDate: '2024-01-20',
      status: 'Active'
    },
    {
      id: 4,
      name: 'Food & Beverages',
      description: 'Food items, snacks, and beverages',
      productCount: 15,
      icon: '🍔',
      color: 'green',
      subcategories: ['Snacks', 'Beverages', 'Canned Goods'],
      createdDate: '2024-03-05',
      status: 'Active'
    },
    {
      id: 5,
      name: 'Books',
      description: 'Books, magazines, and reading materials',
      productCount: 22,
      icon: '📚',
      color: 'purple',
      subcategories: ['Fiction', 'Non-Fiction', 'Educational'],
      createdDate: '2024-01-25',
      status: 'Active'
    },
    {
      id: 6,
      name: 'Toys & Games',
      description: 'Toys, games, and entertainment items',
      productCount: 14,
      icon: '🎮',
      color: 'red',
      subcategories: ['Action Figures', 'Board Games', 'Puzzles'],
      createdDate: '2024-02-20',
      status: 'Active'
    },
    {
      id: 7,
      name: 'Sports Equipment',
      description: 'Sports gear and fitness equipment',
      productCount: 19,
      icon: '⚽',
      color: 'orange',
      subcategories: ['Fitness', 'Outdoor Sports', 'Team Sports'],
      createdDate: '2024-03-01',
      status: 'Active'
    },
    {
      id: 8,
      name: 'Beauty & Personal Care',
      description: 'Cosmetics and personal care products',
      productCount: 28,
      icon: '💄',
      color: 'rose',
      subcategories: ['Skincare', 'Makeup', 'Hair Care'],
      createdDate: '2024-02-15',
      status: 'Active'
    },
    {
      id: 9,
      name: 'Home Appliances',
      description: 'Kitchen and home appliances',
      productCount: 16,
      icon: '🔌',
      color: 'cyan',
      subcategories: ['Kitchen', 'Cleaning', 'Climate Control'],
      createdDate: '2024-01-30',
      status: 'Active'
    },
    {
      id: 10,
      name: 'Stationery',
      description: 'Office supplies and stationery items',
      productCount: 21,
      icon: '✏️',
      color: 'yellow',
      subcategories: ['Writing', 'Organization', 'Art Supplies'],
      createdDate: '2024-02-25',
      status: 'Active'
    },
    {
      id: 11,
      name: 'Automotive',
      description: 'Car parts and automotive accessories',
      productCount: 12,
      icon: '🚗',
      color: 'gray',
      subcategories: ['Parts', 'Accessories', 'Maintenance'],
      createdDate: '2024-03-10',
      status: 'Active'
    },
    {
      id: 12,
      name: 'Garden & Outdoor',
      description: 'Gardening tools and outdoor equipment',
      productCount: 10,
      icon: '🌱',
      color: 'lime',
      subcategories: ['Tools', 'Plants', 'Outdoor Furniture'],
      createdDate: '2024-03-15',
      status: 'Active'
    }
  ];

  // Load categories from localStorage or use initial data
  const [allCategories, setAllCategories] = useState(() => {
    const savedCategories = localStorage.getItem('categories');
    return savedCategories ? JSON.parse(savedCategories) : initialCategories;
  });

  // Save categories to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('categories', JSON.stringify(allCategories));
  }, [allCategories]);

  // Filter categories based on search
  const filteredCategories = allCategories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Add subcategory
  const addSubcategory = () => {
    if (subcategoryInput.trim()) {
      setFormData(prev => ({
        ...prev,
        subcategories: [...prev.subcategories, subcategoryInput.trim()]
      }));
      setSubcategoryInput('');
      toast.success('Subcategory added!', { autoClose: 1500 });
    }
  };

  // Remove subcategory
  const removeSubcategory = (index) => {
    setFormData(prev => ({
      ...prev,
      subcategories: prev.subcategories.filter((_, i) => i !== index)
    }));
  };

  // Open modal for adding new category
  const openAddModal = () => {
    setEditingCategory(null);
    setFormData({
      name: '',
      description: '',
      productCount: 0,
      icon: '📦',
      color: 'blue',
      subcategories: [],
      status: 'Active'
    });
    setShowModal(true);
  };

  // Open modal for editing category
  const openEditModal = (category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      description: category.description,
      productCount: category.productCount,
      icon: category.icon,
      color: category.color,
      subcategories: [...category.subcategories],
      status: category.status
    });
    setShowModal(true);
  };

  // Save category (add or edit)
  const saveCategory = () => {
    if (!formData.name.trim()) {
      toast.error('Category name is required!');
      return;
    }

    if (editingCategory) {
      // Update existing category
      setAllCategories(prev => prev.map(cat =>
        cat.id === editingCategory.id
          ? { ...cat, ...formData }
          : cat
      ));
      toast.success('Category updated successfully!', {
        position: "top-right",
        autoClose: 2000
      });
    } else {
      // Add new category
      const newCategory = {
        id: Math.max(...allCategories.map(c => c.id), 0) + 1,
        ...formData,
        createdDate: new Date().toISOString().split('T')[0]
      };
      setAllCategories(prev => [...prev, newCategory]);
      toast.success('Category added successfully!', {
        position: "top-right",
        autoClose: 2000
      });
    }

    setShowModal(false);
  };

  // Delete category
  const deleteCategory = (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      setAllCategories(prev => prev.filter(cat => cat.id !== id));
      toast.success('Category deleted successfully!', {
        position: "top-right",
        autoClose: 2000
      });
    }
  };

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-100 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800 hover:border-blue-400 dark:hover:border-blue-600',
      amber: 'bg-amber-100 dark:bg-amber-900/30 border-amber-200 dark:border-amber-800 hover:border-amber-400 dark:hover:border-amber-600',
      pink: 'bg-pink-100 dark:bg-pink-900/30 border-pink-200 dark:border-pink-800 hover:border-pink-400 dark:hover:border-pink-600',
      green: 'bg-green-100 dark:bg-green-900/30 border-green-200 dark:border-green-800 hover:border-green-400 dark:hover:border-green-600',
      purple: 'bg-purple-100 dark:bg-purple-900/30 border-purple-200 dark:border-purple-800 hover:border-purple-400 dark:hover:border-purple-600',
      red: 'bg-red-100 dark:bg-red-900/30 border-red-200 dark:border-red-800 hover:border-red-400 dark:hover:border-red-600',
      orange: 'bg-orange-100 dark:bg-orange-900/30 border-orange-200 dark:border-orange-800 hover:border-orange-400 dark:hover:border-orange-600',
      rose: 'bg-rose-100 dark:bg-rose-900/30 border-rose-200 dark:border-rose-800 hover:border-rose-400 dark:hover:border-rose-600',
      cyan: 'bg-cyan-100 dark:bg-cyan-900/30 border-cyan-200 dark:border-cyan-800 hover:border-cyan-400 dark:hover:border-cyan-600',
      yellow: 'bg-yellow-100 dark:bg-yellow-900/30 border-yellow-200 dark:border-yellow-800 hover:border-yellow-400 dark:hover:border-yellow-600',
      gray: 'bg-gray-100 dark:bg-gray-900/30 border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600',
      lime: 'bg-lime-100 dark:bg-lime-900/30 border-lime-200 dark:border-lime-800 hover:border-lime-400 dark:hover:border-lime-600',
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Categories Management</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Total {allCategories.length} categories
          </p>
        </div>
        <button 
          onClick={openAddModal}
          className="btn-primary w-full md:w-auto flex items-center justify-center gap-2"
        >
          <FontAwesomeIcon icon={faPlus} /> Add New Category
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Categories</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{allCategories.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faThLarge} className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Products</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {allCategories.reduce((sum, cat) => sum + cat.productCount, 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faBox} className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Active Categories</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">
                {allCategories.filter(c => c.status === 'Active').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faThLarge} className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Avg Products/Category</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {Math.round(allCategories.reduce((sum, cat) => sum + cat.productCount, 0) / allCategories.length)}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faBox} className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search categories by name or description..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredCategories.map((category) => (
          <div
            key={category.id}
            className={`bg-white dark:bg-gray-800 rounded-lg border-2 p-6 transition-all duration-200 hover:shadow-lg ${getColorClasses(category.color)}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="text-4xl">{category.icon}</div>
              <div className="flex items-center gap-1">
                <button 
                  onClick={() => openEditModal(category)}
                  className="p-2 text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
                >
                  <FontAwesomeIcon icon={faEdit} className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => deleteCategory(category.id)}
                  className="p-2 text-gray-600 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 transition-colors"
                >
                  <FontAwesomeIcon icon={faTrash} className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              {category.name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
              {category.description}
            </p>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Products:</span>
                <span className="font-semibold text-gray-900 dark:text-white">{category.productCount}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Subcategories:</span>
                <span className="font-semibold text-gray-900 dark:text-white">{category.subcategories.length}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Created:</span>
                <span className="font-medium text-gray-900 dark:text-white">{category.createdDate}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex flex-wrap gap-1 mb-3">
                {category.subcategories.slice(0, 2).map((sub, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-1 bg-white dark:bg-gray-900 rounded-full text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-600"
                  >
                    {sub}
                  </span>
                ))}
                {category.subcategories.length > 2 && (
                  <span className="text-xs px-2 py-1 bg-white dark:bg-gray-900 rounded-full text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-600">
                    +{category.subcategories.length - 2}
                  </span>
                )}
              </div>
              <button className="w-full py-2 px-4 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg border border-gray-300 dark:border-gray-600 transition-colors">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <div className="card text-center py-12">
          <FontAwesomeIcon icon={faThLarge} className="mx-auto w-12 h-12 text-gray-400 mb-4" />
          <p className="text-gray-500 dark:text-gray-400">No categories found matching your search.</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                {editingCategory ? 'Edit Category' : 'Add New Category'}
              </h3>
              <button 
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <FontAwesomeIcon icon={faTimes} className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Category Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter category name"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter category description"
                />
              </div>

              {/* Icon and Color */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Icon (Emoji)
                  </label>
                  <input
                    type="text"
                    name="icon"
                    value={formData.icon}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="📦"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Color
                  </label>
                  <select
                    name="color"
                    value={formData.color}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="blue">Blue</option>
                    <option value="green">Green</option>
                    <option value="red">Red</option>
                    <option value="purple">Purple</option>
                    <option value="amber">Amber</option>
                    <option value="pink">Pink</option>
                    <option value="orange">Orange</option>
                    <option value="rose">Rose</option>
                    <option value="cyan">Cyan</option>
                    <option value="yellow">Yellow</option>
                    <option value="gray">Gray</option>
                    <option value="lime">Lime</option>
                  </select>
                </div>
              </div>

              {/* Product Count */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Product Count
                </label>
                <input
                  type="number"
                  name="productCount"
                  value={formData.productCount}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                />
              </div>

              {/* Subcategories */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Subcategories
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={subcategoryInput}
                    onChange={(e) => setSubcategoryInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addSubcategory()}
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter subcategory name"
                  />
                  <button
                    type="button"
                    onClick={addSubcategory}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <FontAwesomeIcon icon={faPlus} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.subcategories.map((sub, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm"
                    >
                      {sub}
                      <button
                        type="button"
                        onClick={() => removeSubcategory(index)}
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200"
                      >
                        <FontAwesomeIcon icon={faTimes} className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 p-6 flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={saveCategory}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <FontAwesomeIcon icon={faSave} />
                {editingCategory ? 'Update' : 'Save'} Category
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;
