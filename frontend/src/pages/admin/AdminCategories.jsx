import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../../api';

const AdminCategories = () => {
    const [categories, setCategories] = useState([]);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [editing, setEditing] = useState(null);
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        const { data } = await API.get('/categories');
        setCategories(data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editing) {
                await API.put(`/categories/${editing._id}`, { name, description });
            } else {
                await API.post('/categories', { name, description });
            }
            setName('');
            setDescription('');
            setEditing(null);
            setShowForm(false);
            fetchCategories();
        } catch (err) {
            alert(err.response?.data?.message || 'Action failed');
        }
    };

    const handleEdit = (cat) => {
        setEditing(cat);
        setName(cat.name);
        setDescription(cat.description);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this category?')) {
            await API.delete(`/categories/${id}`);
            fetchCategories();
        }
    };

    return (
        <div className="space-y-8 p-4 md:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-3xl font-black text-center sm:text-left w-full sm:w-auto">Manage Categories</h1>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center"
                >
                    {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    {showForm ? 'Cancel' : 'Add Category'}
                </button>
            </div>

            <AnimatePresence>
                {showForm && (
                    <motion.form
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        onSubmit={handleSubmit}
                        className="glass p-8 rounded-3xl space-y-4 overflow-hidden"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <input
                                type="text"
                                placeholder="Category Name"
                                className="input-field"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                            <input
                                type="text"
                                placeholder="Description (Optional)"
                                className="input-field"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>
                        <button type="submit" className="btn-secondary w-full py-3 rounded-xl flex items-center justify-center gap-2">
                            <Check className="w-5 h-5" />
                            {editing ? 'Update Category' : 'Save Category'}
                        </button>
                    </motion.form>
                )}
            </AnimatePresence>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map((cat) => (
                    <motion.div
                        key={cat._id}
                        layout
                        className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center"
                    >
                        <div>
                            <h3 className="font-bold text-lg">{cat.name}</h3>
                            <p className="text-gray-400 text-sm">{cat.description || 'No description'}</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => handleEdit(cat)} className="p-2 hover:bg-blue-50 text-blue-500 rounded-lg transition-colors">
                                <Edit className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleDelete(cat._id)} className="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default AdminCategories;
