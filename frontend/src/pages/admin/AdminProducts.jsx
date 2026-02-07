import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, Package, Upload, Loader } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../../api';
import { getImageUrl } from '../../utils/imageUrl';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: '',
        stock: '',
        description: '',
        images: []
    });

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    const fetchProducts = async () => {
        const { data } = await API.get('/products?pageSize=100');
        setProducts(data.products);
    };

    const fetchCategories = async () => {
        const { data } = await API.get('/categories');
        setCategories(data);
    };

    const handleFileUpload = async (e) => {
        const files = Array.from(e.target.files);
        const uploadData = new FormData();
        files.forEach(file => uploadData.append('images', file));

        setLoading(true);
        try {
            const { data } = await API.post('/products/upload', uploadData);
            setFormData({ ...formData, images: [...formData.images, ...data] });
        } catch (err) {
            alert('Upload failed');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editing) {
                await API.put(`/products/${editing._id}`, formData);
            } else {
                await API.post('/products', formData);
            }
            resetForm();
            fetchProducts();
        } catch (err) {
            alert('Action failed');
        }
    };

    const handleEdit = (product) => {
        setEditing(product);
        setFormData({
            ...product,
            category: product.category._id
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this product?')) {
            await API.delete(`/products/${id}`);
            fetchProducts();
        }
    };

    const resetForm = () => {
        setFormData({ name: '', price: '', category: '', stock: '', description: '', images: [] });
        setEditing(null);
        setShowForm(false);
    };

    return (
        <div className="space-y-8 p-4 md:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-3xl font-black">Manage Products</h1>
                <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center">
                    {showForm ? <X /> : <Plus />} {showForm ? 'Cancel' : 'New Product'}
                </button>
            </div>

            <AnimatePresence>
                {showForm && (
                    <motion.form
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        onSubmit={handleSubmit}
                        className="glass p-8 rounded-3xl space-y-6"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <input type="text" placeholder="Product Name" className="input-field" required
                                value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />

                            <input type="number" placeholder="Price" className="input-field" required
                                value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} />

                            <select className="input-field" required value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value })}>
                                <option value="">Select Category</option>
                                {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                            </select>

                            <input type="number" placeholder="Stock" className="input-field" required
                                value={formData.stock} onChange={e => setFormData({ ...formData, stock: e.target.value })} />
                        </div>

                        <textarea placeholder="Description" className="input-field h-32" required
                            value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />

                        <div className="space-y-4">
                            <label className="flex items-center gap-2 font-bold text-gray-700">
                                <Upload className="w-5 h-5" /> Images
                            </label>
                            <div className="flex flex-wrap gap-4">
                                {formData.images.map((img, i) => (
                                    <div key={i} className="relative w-24 h-24 rounded-lg overflow-hidden border">
                                        <img src={getImageUrl(img)} className="w-full h-full object-cover" />
                                        <button type="button" onClick={() => setFormData({ ...formData, images: formData.images.filter((_, idx) => idx !== i) })}
                                            className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1"><X className="w-3 h-3" /></button>
                                    </div>
                                ))}
                                <label className="w-24 h-24 border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50">
                                    {loading ? <Loader className="animate-spin" /> : <Plus />}
                                    <input type="file" multiple className="hidden" onChange={handleFileUpload} />
                                </label>
                            </div>
                        </div>

                        <button className="btn-secondary w-full py-4 text-lg font-black">{editing ? 'Update Product' : 'Create Product'}</button>
                    </motion.form>
                )}
            </AnimatePresence>

            <div className="bg-white rounded-[2rem] sm:rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-6 py-4 font-bold text-gray-500">Product</th>
                                <th className="px-6 py-4 font-bold text-gray-500">Price</th>
                                <th className="px-6 py-4 font-bold text-gray-500">Stock</th>
                                <th className="px-6 py-4 font-bold text-gray-500">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(p => (
                                <tr key={p._id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg overflow-hidden border">
                                                <img src={getImageUrl(p.images[0])} className="w-full h-full object-cover" />
                                            </div>
                                            <span className="font-bold">{p.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-primary font-bold">{p.price} TND</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-md text-xs font-bold ${p.stock > 10 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                            {p.stock} units
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-2">
                                            <button onClick={() => handleEdit(p)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg"><Edit className="w-4 h-4" /></button>
                                            <button onClick={() => handleDelete(p._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminProducts;
