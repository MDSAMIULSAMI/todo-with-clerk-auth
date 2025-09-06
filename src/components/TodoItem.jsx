import { useState } from 'react';
import {
  CheckCircleIcon,
  PencilIcon,
  TrashIcon,
  CalendarIcon,
  TagIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { CheckCircleIcon as CheckCircleIconSolid } from '@heroicons/react/24/solid';

const TodoItem = ({ todo, onToggle, onDelete, onUpdate, categories, priorities }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: todo.title,
    description: todo.description || '',
    category: todo.category,
    priority: todo.priority,
    dueDate: todo.dueDate || ''
  });

  const handleSave = () => {
    if (editData.title.trim()) {
      onUpdate(todo.id, editData);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditData({
      title: todo.title,
      description: todo.description || '',
      category: todo.category,
      priority: todo.priority,
      dueDate: todo.dueDate || ''
    });
    setIsEditing(false);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      work: 'text-blue-600 bg-blue-100',
      personal: 'text-purple-600 bg-purple-100',
      shopping: 'text-pink-600 bg-pink-100',
      health: 'text-green-600 bg-green-100',
      other: 'text-gray-600 bg-gray-100'
    };
    return colors[category] || colors.other;
  };

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;
  const isDueSoon = todo.dueDate && 
    new Date(todo.dueDate) <= new Date(Date.now() + 24 * 60 * 60 * 1000) && 
    new Date(todo.dueDate) >= new Date() && 
    !todo.completed;

  return (
    <div className={`bg-white rounded-lg shadow-sm border transition-all duration-200 ${
      todo.completed ? 'opacity-75' : 'hover:shadow-md'
    } ${isOverdue ? 'border-red-200 bg-red-50' : ''}`}>
      {isEditing ? (
        // Edit Mode
        <div className="p-4 space-y-3">
          <input
            type="text"
            value={editData.title}
            onChange={(e) => setEditData(prev => ({ ...prev, title: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="Todo title"
          />
          
          <textarea
            value={editData.description}
            onChange={(e) => setEditData(prev => ({ ...prev, description: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
            rows={2}
            placeholder="Description (optional)"
          />
          
          <div className="grid grid-cols-3 gap-3">
            <select
              value={editData.category}
              onChange={(e) => setEditData(prev => ({ ...prev, category: e.target.value }))}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
            
            <select
              value={editData.priority}
              onChange={(e) => setEditData(prev => ({ ...prev, priority: e.target.value }))}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              {priorities.map(priority => (
                <option key={priority} value={priority}>
                  {priority.charAt(0).toUpperCase() + priority.slice(1)}
                </option>
              ))}
            </select>
            
            <input
              type="date"
              value={editData.dueDate}
              onChange={(e) => setEditData(prev => ({ ...prev, dueDate: e.target.value }))}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium transition-colors"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        // View Mode
        <div className="p-4">
          <div className="flex items-start gap-3">
            {/* Checkbox */}
            <button
              onClick={() => onToggle(todo.id)}
              className="flex-shrink-0 mt-1 transition-colors"
            >
              {todo.completed ? (
                <CheckCircleIconSolid className="w-6 h-6 text-green-600" />
              ) : (
                <CheckCircleIcon className="w-6 h-6 text-gray-400 hover:text-green-600" />
              )}
            </button>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <h3 className={`font-medium text-gray-900 ${
                    todo.completed ? 'line-through text-gray-500' : ''
                  }`}>
                    {todo.title}
                  </h3>
                  
                  {todo.description && (
                    <p className={`text-sm text-gray-600 mt-1 ${
                      todo.completed ? 'line-through' : ''
                    }`}>
                      {todo.description}
                    </p>
                  )}
                  
                  {/* Tags and Due Date */}
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      getCategoryColor(todo.category)
                    }`}>
                      <TagIcon className="w-3 h-3 mr-1" />
                      {todo.category}
                    </span>
                    
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      getPriorityColor(todo.priority)
                    }`}>
                      {todo.priority === 'high' && <ExclamationTriangleIcon className="w-3 h-3 mr-1" />}
                      {todo.priority}
                    </span>
                    
                    {todo.dueDate && (
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        isOverdue 
                          ? 'text-red-700 bg-red-100' 
                          : isDueSoon 
                          ? 'text-orange-700 bg-orange-100' 
                          : 'text-gray-600 bg-gray-100'
                      }`}>
                        <CalendarIcon className="w-3 h-3 mr-1" />
                        {new Date(todo.dueDate).toLocaleDateString()}
                        {isOverdue && ' (Overdue)'}
                        {isDueSoon && ' (Due Soon)'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setIsEditing(true)}
                    className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"
                    title="Edit todo"
                  >
                    <PencilIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(todo.id)}
                    className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                    title="Delete todo"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoItem;