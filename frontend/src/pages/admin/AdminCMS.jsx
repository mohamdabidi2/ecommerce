import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Save, RefreshCw, Eye, ChevronRight, Globe, AlertCircle, Layout, Info, UserPlus, Palette, Video, Upload, Type } from 'lucide-react';
import API from '../../api';
import { getImageUrl } from '../../utils/imageUrl';
import useConfigStore from '../../store/useConfigStore';

const AdminCMS = () => {
    const { config, updateConfig } = useConfigStore();
    const [pages, setPages] = useState([]);
    const [selectedPage, setSelectedPage] = useState(null);
    const [editData, setEditData] = useState({ title: '', content: {} });
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [isCustomizing, setIsCustomizing] = useState(false);
    const [uploading, setUploading] = useState(null); // stores the field name being uploaded
    const [styleData, setStyleData] = useState({
        colors: { primary: '', secondary: '', accent: '', dark: '', light: '' },
        fonts: { heading: '', body: '' }
    });

    const pageSchemas = {
        'home': {
            hero: {
                subtitle: 'text',
                title: 'text',
                description: 'textarea',
                buttonText: 'text',
                image: 'image',
                video: 'video'
            },
            story: {
                badge: 'text',
                title: 'text',
                description: 'textarea',
                fabricTitle: 'text',
                fitTitle: 'text'
            },
            cta: {
                title: 'text',
                description: 'textarea',
                buttonText: 'text'
            }
        },
        'about': {
            hero: {
                badge: 'text',
                title: 'text',
                description: 'textarea'
            },
            quality: {
                title: 'text',
                description: 'textarea'
            }
        },
        'contact': {
            header: {
                badge: 'text',
                title: 'text',
                description: 'textarea'
            },
            success: {
                title: 'text',
                description: 'textarea'
            }
        },
        'faq': {
            header: {
                badge: 'text',
                title: 'text',
                description: 'textarea'
            },
            content: {
                question1: 'text',
                answer1: 'textarea',
                question2: 'text',
                answer2: 'textarea',
                question3: 'text',
                answer3: 'textarea',
                question4: 'text',
                answer4: 'textarea'
            }
        },
        'privacy': {
            header: {
                title: 'text',
                description: 'textarea'
            },
            dataCollection: {
                title: 'text',
                content: 'textarea'
            },
            security: {
                title: 'text',
                content: 'textarea'
            },
            partners: {
                title: 'text',
                content: 'textarea'
            },
            details: {
                content: 'textarea'
            }
        },
        'help': {
            header: {
                badge: 'text',
                title: 'text',
                description: 'textarea'
            },
            support: {
                title: 'text',
                description: 'textarea'
            }
        },
        'legal': {
            header: {
                title: 'text',
                description: 'textarea'
            },
            content: {
                title: 'text',
                body: 'textarea'
            }
        },
        'terms': {
            header: {
                title: 'text',
                description: 'textarea'
            },
            content: {
                body: 'textarea'
            }
        },
        'cookies': {
            header: {
                title: 'text',
                description: 'textarea'
            },
            content: {
                body: 'textarea'
            }
        }
    };

    useEffect(() => {
        if (config) {
            setStyleData({
                colors: {
                    primary: config.colors?.primary || '#6366f1',
                    secondary: config.colors?.secondary || '#ec4899',
                    accent: config.colors?.accent || '#d4af37',
                    dark: config.colors?.dark || '#0f172a',
                    light: config.colors?.light || '#f8fafc'
                },
                fonts: {
                    heading: config.fonts?.heading || 'Outfit',
                    body: config.fonts?.body || 'Inter'
                }
            });
        }
    }, [config]);

    const handleFileUpload = async (section, field, file) => {
        if (!file) return;

        const formData = new FormData();
        formData.append('images', file); // The backend expects 'images' field name as per productRoutes

        setUploading(`${section}-${field}`);
        try {
            const { data } = await API.post('/products/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            const url = data[0];
            handleInputChange(section, field, url);
        } catch (err) {
            console.error(err);
            alert('Upload failed.');
        } finally {
            setUploading(null);
        }
    };

    const handleConfigSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        const res = await updateConfig(styleData);
        setSaving(false);
        if (res.success) {
            alert('Site customization saved!');
        } else {
            alert('Failed to save customization.');
        }
    };

    const handleStyleChange = (group, field, value) => {
        setStyleData(prev => ({
            ...prev,
            [group]: {
                ...prev[group],
                [field]: value
            }
        }));
    };

    const fetchPages = async () => {
        setLoading(true);
        try {
            // We want to ensure our main pages exist in the DB
            // First get what we have
            const { data } = await API.get('/pages');

            // If some defaults are missing, we might want to suggest creating them
            // For now, let's just use the list
            setPages(data.data);

            // Auto select home if available
            if (data.data.length > 0 && !selectedPage) {
                handleSelectPage(data.data.find(p => p.slug === 'home') || data.data[0]);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSelectPage = async (page) => {
        setLoading(true);
        setIsCustomizing(false);
        try {
            const { data } = await API.get(`/pages/${page.slug}`);
            setSelectedPage(data.data);
            setEditData({
                title: data.data.title,
                content: data.data.content || {}
            });
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateDefault = async (slug) => {
        const defaults = {
            'home': { title: 'Home Page', content: { hero: { title: 'OUR COLLECTIONS.', subtitle: 'New Collection 2024', description: 'Discover high-quality clothing and accessories...', buttonText: 'Shop Now' }, story: { badge: 'QUALITY DESIGN.', title: 'EVERY PIECE MADE WITH CARE.', description: 'We focus on quality materials and great fits...' }, cta: { title: 'JOIN OUR COMMUNITY.', description: 'Sign up today for early access...', buttonText: 'Sign Up Now' } } },
            'about': { title: 'About Us', content: { hero: { badge: 'OUR HISTORY', title: 'OUR STORY.', description: 'At GEOXShop, we provide high-quality clothing...' }, quality: { title: 'OUR QUALITY STANDARD.', description: 'Founded by designers and tailors...' } } },
            'contact': { title: 'Contact Us', content: { header: { badge: 'Global Support', title: 'CONTACT US.', description: 'Whether you have a question or need help...' }, success: { title: 'MESSAGE SENT.', description: 'Your message has been sent successfully.' } } },
            'faq': { title: 'Shopping FAQ', content: { header: { badge: 'Help Center', title: 'COMMON QUESTIONS.', description: 'Everything you need to know about shopping at GEOXSHOP.' }, content: { question1: "How long does delivery take?", answer1: "Our standard delivery time is 3-5 business days.", question2: "What is the return policy?", answer2: "Items can be returned within 14 days in original condition.", question3: "Are all products original?", answer3: "Every item is checked by experts for quality.", question4: "Can I cancel my order?", answer4: "Orders can be canceled within the first 6 hours." } } },
            'privacy': { title: 'Privacy Policy', content: { header: { title: 'Privacy Policy.', description: 'Your trust is important to us. Here is how we protect your information.' }, dataCollection: { title: "Data Collection", content: "We collect essential information to provide a better experience." }, security: { title: "Security", content: "Your data is secured using modern encryption." }, partners: { title: "Partners", content: "We only share info with delivery partners." }, details: { content: "This Privacy Policy describes how we handle information at GEOXSHOP.COM." } } },
            'help': { title: 'Help & Support', content: { header: { badge: 'Global Support', title: 'HELP CENTER.', description: 'Find answers to common questions or reach out to our team.' }, support: { title: '24/7 SUPPORT', description: 'Our team is available round the clock to assist you.' } } },
            'legal': { title: 'Legal Notice', content: { header: { title: 'LEGAL NOTICE.', description: 'Official legal information regarding our operations.' }, content: { title: 'OPERATIONAL TRANSPARENCY', body: 'GEOXSHOP operates under international commerce standards.' } } },
            'terms': { title: 'Service Terms', content: { header: { title: 'TERMS OF SERVICE.', description: 'Please read our terms carefully before using our services.' }, content: { body: 'By accessing this website, you agree to be bound by these terms.' } } },
            'cookies': { title: 'Cookie Policy', content: { header: { title: 'COOKIE POLICY.', description: 'How we use cookies to improve your experience.' }, content: { body: 'We use cookies to analyze traffic and optimize your site experience.' } } }
        };

        const pageData = defaults[slug];
        if (!pageData) return;

        setSaving(true);
        try {
            await API.put(`/pages/${slug}`, pageData);
            await fetchPages();
        } catch (err) {
            console.error(err);
        } finally {
            setSaving(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await API.put(`/pages/${selectedPage.slug}`, editData);
            alert('Page updated successfully!');
        } catch (err) {
            console.error(err);
            alert('Failed to update page.');
        } finally {
            setSaving(false);
        }
    };

    const handleInputChange = (section, field, value) => {
        setEditData(prev => ({
            ...prev,
            content: {
                ...prev.content,
                [section]: {
                    ...prev.content[section],
                    [field]: value
                }
            }
        }));
    };

    const renderFields = () => {
        const schema = pageSchemas[selectedPage?.slug];
        if (!schema) return <p className="text-gray-400 italic">No schema defined for this page type.</p>;

        return Object.entries(schema).map(([section, fields]) => (
            <div key={section} className="space-y-6 pt-6 border-t border-gray-100 first:border-0 first:pt-0">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                        <Layout className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-black uppercase tracking-widest text-dark">{section} Section</h3>
                </div>
                <div className="grid grid-cols-1 gap-6">
                    {Object.entries(fields).map(([field, type]) => (
                        <div key={field} className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">{field.replace(/([A-Z])/g, ' $1')}</label>
                            {type === 'textarea' ? (
                                <textarea
                                    className="input-field min-h-[100px] py-4"
                                    value={editData.content[section]?.[field] || ''}
                                    onChange={(e) => handleInputChange(section, field, e.target.value)}
                                />
                            ) : type === 'image' || type === 'video' ? (
                                <div className="space-y-4">
                                    <div className="flex gap-4 items-center">
                                        <input
                                            type="text"
                                            className="input-field h-14 flex-1"
                                            placeholder={`Paste ${type} URL or upload`}
                                            value={editData.content[section]?.[field] || ''}
                                            onChange={(e) => handleInputChange(section, field, e.target.value)}
                                        />
                                        <label className="cursor-pointer group">
                                            <input
                                                type="file"
                                                className="hidden"
                                                accept={type === 'image' ? "image/*" : "video/*"}
                                                onChange={(e) => handleFileUpload(section, field, e.target.files[0])}
                                            />
                                            <div className="h-14 w-14 rounded-2xl bg-white border border-gray-100 flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm">
                                                {uploading === `${section}-${field}` ? (
                                                    <RefreshCw className="w-5 h-5 animate-spin" />
                                                ) : type === 'image' ? (
                                                    <Upload className="w-5 h-5" />
                                                ) : (
                                                    <Video className="w-5 h-5" />
                                                )}
                                            </div>
                                        </label>
                                    </div>
                                    {editData.content[section]?.[field] && (
                                        <div className="relative group w-32 h-32 rounded-2xl overflow-hidden border border-gray-100 shadow-lg">
                                            {type === 'image' ? (
                                                <img src={getImageUrl(editData.content[section][field])} alt="preview" className="w-full h-full object-cover" />
                                            ) : (
                                                <video src={editData.content[section][field]} className="w-full h-full object-cover" muted />
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => handleInputChange(section, field, '')}
                                                className="absolute inset-0 bg-red-500/80 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-[10px] font-black uppercase"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <input
                                    type="text"
                                    className="input-field h-14"
                                    value={editData.content[section]?.[field] || ''}
                                    onChange={(e) => handleInputChange(section, field, e.target.value)}
                                />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        ));
    };

    return (
        <div className="space-y-8 pb-20">
            {/* Header */}
            <div className="flex justify-between items-end">
                <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest">
                        <Globe className="w-3 h-3" /> Page Content
                    </div>
                    <h1 className="text-4xl font-black tracking-tighter uppercase text-dark">Edit Pages</h1>
                </div>
                <div className="flex gap-4">
                    <button onClick={fetchPages} className="p-4 bg-white rounded-2xl border border-gray-100 hover:border-primary transition-all text-gray-400 hover:text-primary shadow-sm hover:shadow-lg">
                        <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                    </button>
                </div>
            </div>

            {/* Quick Actions / Initialization Block */}
            {['home', 'about', 'contact', 'faq', 'privacy', 'help', 'legal', 'terms', 'cookies'].some(s => !pages.some(p => p.slug === s)) && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass p-8 rounded-[2.5rem] border border-primary/20 bg-primary/5 flex flex-col md:flex-row items-center justify-between gap-6"
                >
                    <div className="flex items-center gap-4 text-center md:text-left">
                        <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20">
                            <AlertCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-lg font-black uppercase tracking-tighter text-dark">Setup Pending</h3>
                            <p className="text-xs text-gray-500 font-medium">Some core pages haven't been initialized yet. Click to setup defaults.</p>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2 max-w-2xl justify-center md:justify-end">
                        {['home', 'about', 'contact', 'faq', 'privacy', 'help', 'legal', 'terms', 'cookies'].filter(s => !pages.some(p => p.slug === s)).map(slug => (
                            <button
                                key={slug}
                                onClick={() => handleCreateDefault(slug)}
                                className="btn-primary py-2 px-4 rounded-xl flex items-center gap-2 text-[10px] shadow-xl shadow-primary/10 whitespace-nowrap uppercase tracking-widest font-bold"
                                disabled={saving}
                            >
                                <UserPlus className="w-4 h-4" />
                                <span>{slug}</span>
                            </button>
                        ))}
                    </div>
                </motion.div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8">
                {/* Pages List */}
                <div className="space-y-4">
                    <div className="glass p-6 rounded-[2.5rem] shadow-xl border border-white/40">
                        <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 ml-2">Settings</h3>
                        <button
                            onClick={() => {
                                setIsCustomizing(true);
                                setSelectedPage(null);
                            }}
                            className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all duration-300 group mb-6
                                ${isCustomizing
                                    ? 'bg-dark text-white shadow-xl'
                                    : 'bg-primary/5 hover:bg-primary/10 text-primary border border-primary/10'}`}
                        >
                            <div className="flex items-center gap-3">
                                <Palette className="w-4 h-4" />
                                <span className="text-xs font-black uppercase tracking-widest">Site Styles</span>
                            </div>
                            <ChevronRight className={`w-4 h-4 transition-transform ${isCustomizing ? 'translate-x-0' : '-translate-x-2 opacity-0'}`} />
                        </button>

                        <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 ml-2">All Pages</h3>
                        <div className="space-y-2">
                            {pages.map((page) => (
                                <button
                                    key={page._id}
                                    onClick={() => handleSelectPage(page)}
                                    className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all duration-300 group
                                        ${selectedPage?.slug === page.slug && !isCustomizing
                                            ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                            : 'bg-white hover:bg-gray-50 text-gray-500'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <FileText className={`w-4 h-4 ${selectedPage?.slug === page.slug && !isCustomizing ? 'text-white' : 'text-gray-300 group-hover:text-primary'}`} />
                                        <span className="text-xs font-black uppercase tracking-widest">{page.slug}</span>
                                    </div>
                                    <ChevronRight className={`w-4 h-4 transition-transform ${selectedPage?.slug === page.slug && !isCustomizing ? 'translate-x-0' : '-translate-x-2 opacity-0'}`} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {selectedPage && (
                        <div className="glass p-8 rounded-[2.5rem] bg-dark text-white space-y-4 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full filter blur-[50px]"></div>
                            <Info className="w-8 h-8 text-primary" />
                            <h4 className="text-lg font-black uppercase tracking-tighter">Page Help</h4>
                            <p className="text-xs text-gray-400 leading-relaxed font-light">
                                Changes you save will show up on the live site right away.
                            </p>
                            <a href={`/${selectedPage.slug === 'home' ? '' : selectedPage.slug}`} target="_blank" rel="noreferrer"
                                className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary hover:text-white transition-colors">
                                <Eye className="w-3 h-3" /> View Live Page
                            </a>
                        </div>
                    )}
                </div>

                {/* Editor Area */}
                <div className="relative">
                    <AnimatePresence mode="wait">
                        {loading ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="bg-white rounded-[3rem] p-20 flex flex-col items-center justify-center space-y-6 border border-gray-100 shadow-xl"
                            >
                                <RefreshCw className="w-12 h-12 text-primary animate-spin" />
                                <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Loading...</p>
                            </motion.div>
                        ) : isCustomizing ? (
                            <motion.form
                                key="customization"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                onSubmit={handleConfigSubmit}
                                className="glass rounded-[3rem] p-12 shadow-2xl border border-white/40 space-y-12 relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full filter blur-[100px] pointer-events-none"></div>

                                <div className="flex justify-between items-center bg-gray-50/50 p-6 rounded-[2rem] border border-gray-100/50">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Your Brand</p>
                                        <h2 className="text-2xl font-black text-dark uppercase tracking-tighter">Site Design</h2>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="btn-primary h-14 px-8 rounded-2xl flex items-center gap-3 shadow-xl shadow-primary/20"
                                    >
                                        {saving ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                                        <span className="font-bold uppercase tracking-widest text-sm">Save Styles</span>
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                    <div className="space-y-8">
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                                <Palette className="w-4 h-4" />
                                            </div>
                                            <h3 className="text-lg font-black uppercase tracking-widest text-dark">Colors</h3>
                                        </div>
                                        <div className="grid grid-cols-1 gap-6">
                                            {Object.entries(styleData.colors).map(([key, value]) => (
                                                <div key={key} className="flex items-center gap-4">
                                                    <div className="flex-1 space-y-2">
                                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">{key} Color</label>
                                                        <input
                                                            type="text"
                                                            className="input-field h-14"
                                                            value={value}
                                                            onChange={(e) => handleStyleChange('colors', key, e.target.value)}
                                                        />
                                                    </div>
                                                    <input
                                                        type="color"
                                                        className="w-14 h-14 rounded-2xl cursor-pointer border-0 p-0 overflow-hidden shadow-sm"
                                                        value={value}
                                                        onChange={(e) => handleStyleChange('colors', key, e.target.value)}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-8">
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                                <Type className="w-4 h-4" />
                                            </div>
                                            <h3 className="text-lg font-black uppercase tracking-widest text-dark">Fonts</h3>
                                        </div>
                                        <div className="grid grid-cols-1 gap-6">
                                            {Object.entries(styleData.fonts).map(([key, value]) => (
                                                <div key={key} className="space-y-2">
                                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">{key} Font</label>
                                                    <select
                                                        className="input-field h-14 font-medium"
                                                        value={value}
                                                        onChange={(e) => handleStyleChange('fonts', key, e.target.value)}
                                                    >
                                                        <option value="Outfit">Outfit (Default)</option>
                                                        <option value="Inter">Inter</option>
                                                        <option value="Roboto">Roboto</option>
                                                        <option value="Playfair Display">Playfair Display (Serif)</option>
                                                        <option value="Montserrat">Montserrat</option>
                                                    </select>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.form>
                        ) : selectedPage ? (
                            <motion.form
                                key={selectedPage.slug}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                onSubmit={handleSubmit}
                                className="glass rounded-[3rem] p-12 shadow-2xl border border-white/40 space-y-12 relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full filter blur-[100px] pointer-events-none"></div>

                                <div className="flex justify-between items-center bg-gray-50/50 p-6 rounded-[2rem] border border-gray-100/50">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Currently Editing</p>
                                        <h2 className="text-2xl font-black text-dark uppercase tracking-tighter">{selectedPage.title}</h2>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="btn-primary h-14 px-8 rounded-2xl flex items-center gap-3 shadow-xl shadow-primary/20"
                                    >
                                        {saving ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                                        <span className="font-bold uppercase tracking-widest text-sm">Save Changes</span>
                                    </button>
                                </div>

                                <div className="space-y-10">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Page Name</label>
                                        <input
                                            type="text"
                                            className="input-field h-14 font-bold text-lg"
                                            value={editData.title}
                                            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                                        />
                                    </div>

                                    <div className="space-y-10">
                                        {renderFields()}
                                    </div>
                                </div>
                            </motion.form>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="glass rounded-[3rem] p-24 text-center space-y-8 border border-gray-100 shadow-xl"
                            >
                                <div className="w-24 h-24 bg-gray-50 rounded-[2rem] flex items-center justify-center mx-auto">
                                    <FileText className="w-10 h-10 text-gray-200" />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-black uppercase text-gray-300">Choose a Page</h3>
                                    <p className="text-gray-400 font-light max-w-xs mx-auto">Pick a page from the list to start editing its content.</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default AdminCMS;
