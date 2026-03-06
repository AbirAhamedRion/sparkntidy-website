import React, { useState, useEffect, memo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { db, sanitizedAppId } from '../../lib/firebase';
import { collection, doc, setDoc, onSnapshot, query, orderBy, deleteDoc, updateDoc } from "firebase/firestore";
import {
    LayoutDashboard, Settings, PanelBottom, Home, Camera, Handshake,
    ImageIcon, Sparkles, Users, HelpCircle, LogOut, Plus, Trash2,
    CheckSquare, Mail, Menu, X, FileType, Search, Filter, Clock, Copy, RefreshCw
} from 'lucide-react';

// Performance: Wrapped in memo to prevent unnecessary re-renders
const Dashboard = memo(({ content, setContent, navigate }) => {
    const { logout } = useAuth();
    const [tab, setTab] = useState('bookings');
    const [data, setData] = useState([]);
    const [localContent, setLocalContent] = useState(content);
    const [saveStatus, setSaveStatus] = useState('');

    // NEW: Replaced inline confirm with a robust Modal State
    const [deleteModal, setDeleteModal] = useState({ isOpen: false, onConfirm: null });

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Filtering & Search State
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    // Sync prop content
    useEffect(() => { if (content) setLocalContent(content); }, [content]);

    // Reset states on tab change
    useEffect(() => {
        setDeleteModal({ isOpen: false, onConfirm: null });
        setSearchTerm('');
        setStatusFilter('All');
    }, [tab]);

    // Fetch Data
    useEffect(() => {
        if (tab === 'bookings' || tab === 'messages') {
            const q = query(collection(db, 'artifacts', sanitizedAppId, 'public', 'data', tab), orderBy('createdAt', 'desc'));
            const unsubscribe = onSnapshot(q, (snapshot) => {
                setData(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
            });
            return () => unsubscribe();
        }
    }, [tab]);

    // --- ACTIONS ---

    const handleSaveContent = async () => {
        setSaveStatus('Saving...');
        try {
            await setDoc(doc(db, 'artifacts', sanitizedAppId, 'public', 'data', 'content', 'siteContent'), localContent);
            setContent(localContent);
            setSaveStatus('Saved!');
            setTimeout(() => setSaveStatus(''), 3000);
        } catch (e) {
            console.error(e);
            setSaveStatus('Error');
        }
    };

    const handleDocAction = async (id, action) => {
        if (action === 'delete') {
            await deleteDoc(doc(db, 'artifacts', sanitizedAppId, 'public', 'data', tab, id));
        } else {
            await updateDoc(doc(db, 'artifacts', sanitizedAppId, 'public', 'data', 'bookings', id), { status: action });
        }
    };

    const deleteArrayItem = (arrName, index) => {
        const newArray = localContent[arrName].filter((_, i) => i !== index);
        setLocalContent({ ...localContent, [arrName]: newArray });
    };

    const updateArrayItem = (idx, field, val, arrName) => {
        const newArray = [...(localContent[arrName] || [])];
        newArray[idx][field] = val;
        setLocalContent({...localContent, [arrName]: newArray});
    };

    const addItem = (arrName, itemTemplate) => {
        setLocalContent({
            ...localContent,
            [arrName]: [...(localContent[arrName] || []), itemTemplate]
        });
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        alert(`Copied: ${text}`);
    };

    // --- DERIVED DATA ---
    const filteredData = data.filter(item => {
        if (tab === 'bookings') {
            const matchesSearch =
                (item.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                (item.phone || '').includes(searchTerm) ||
                (item.email || '').toLowerCase().includes(searchTerm) ||
                (item.address || '').toLowerCase().includes(searchTerm);

            const matchesFilter = statusFilter === 'All' || item.status === statusFilter;
            return matchesSearch && matchesFilter;
        }
        return true;
    });

    const newBookingsCount = data.filter(b => b.status === 'New').length;

    // --- UI COMPONENTS ---

    // NEW: Cleaner Delete Button that triggers the safe Modal
    const ConfirmDeleteBtn = ({ targetId, onConfirm, className = "" }) => {
        const handleClick = (e) => {
            e.stopPropagation();
            setDeleteModal({ isOpen: true, onConfirm });
        };

        return (
            <button
                type="button"
                onClick={handleClick}
                aria-label="Delete item"
                className={`transition-all duration-200 flex items-center justify-center rounded text-red-400 hover:text-red-700 hover:bg-red-50 p-2 ${className}`}
                title="Delete"
            >
                <Trash2 size={18} aria-hidden="true" />
            </button>
        );
    };

    const TabButton = ({ id, icon: Icon, label }) => (
        <button
            type="button"
            aria-current={tab === id ? 'page' : undefined}
            onClick={() => { setTab(id); setIsMobileMenuOpen(false); }}
            className={`w-full text-left p-4 flex items-center gap-3 transition-colors ${tab === id ? 'bg-blue-800 text-white border-l-4 border-yellow-400' : 'text-blue-100 hover:bg-blue-800'}`}
        >
            <Icon size={20} className="shrink-0" aria-hidden="true" />
            <span className="font-medium">{label}</span>
        </button>
    );

    return (
        <div className="flex h-screen bg-gray-100 font-sans overflow-hidden relative">

            {/* --- DELETE CONFIRMATION MODAL --- */}
            {deleteModal.isOpen && (
                <div
                    className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                    onClick={() => setDeleteModal({ isOpen: false, onConfirm: null })}
                >
                    <div
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden transform transition-all"
                        onClick={e => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-modal-title"
                    >
                        <div className="p-6 flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4">
                                <Trash2 size={32} aria-hidden="true" />
                            </div>
                            <h3 id="delete-modal-title" className="text-xl font-bold text-gray-900 mb-2">Are you sure?</h3>
                            <p className="text-gray-500 text-sm mb-6">
                                Do you really want to delete this item? This action cannot be undone.
                            </p>
                            <div className="flex gap-3 w-full">
                                <button
                                    type="button"
                                    onClick={() => setDeleteModal({ isOpen: false, onConfirm: null })}
                                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-3 rounded-xl transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (deleteModal.onConfirm) deleteModal.onConfirm();
                                        setDeleteModal({ isOpen: false, onConfirm: null });
                                    }}
                                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-red-600/20"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* SEO & A11y: Changed div to semantic aside */}
            <aside
                aria-label="Sidebar navigation"
                className={`
                fixed inset-y-0 left-0 w-64 bg-slate-900 text-white z-50 transform transition-transform duration-300 ease-in-out
                md:relative md:translate-x-0 md:flex md:flex-col shadow-2xl
                ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="p-6 font-bold text-xl tracking-tighter border-b border-slate-800 flex justify-between items-center">
                    <span>CTC ADMIN</span>
                    <button type="button" aria-label="Close menu" onClick={() => setIsMobileMenuOpen(false)} className="md:hidden">
                        <X size={20} aria-hidden="true" />
                    </button>
                </div>
                <nav className="flex-1 overflow-y-auto">
                    <div className="px-4 py-2 text-xs font-bold text-slate-500 uppercase tracking-wider">Main</div>
                    <TabButton id="bookings" icon={LayoutDashboard} label={`Bookings ${newBookingsCount > 0 ? `(${newBookingsCount})` : ''}`} />
                    <TabButton id="messages" icon={Mail} label="Messages" />

                    <div className="px-4 py-2 mt-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Content</div>
                    <TabButton id="general" icon={Settings} label="Global Info" />
                    <TabButton id="pages" icon={FileType} label="Page Content" />
                    <TabButton id="footer" icon={PanelBottom} label="Footer & Brand" />
                    <TabButton id="hero" icon={Home} label="Hero & Home" />
                    <TabButton id="gallery" icon={Camera} label="Gallery" />
                    <TabButton id="services" icon={Sparkles} label="Services" />
                    <TabButton id="testimonials" icon={Users} label="Testimonials" />
                    <TabButton id="partners" icon={Handshake} label="Partners" />
                    <TabButton id="images" icon={ImageIcon} label="Static Images" />
                    <TabButton id="faq" icon={HelpCircle} label="FAQ" />
                </nav>
                <button type="button" onClick={()=>{logout(); navigate('home')}} className="p-4 flex gap-3 hover:bg-red-600 w-full border-t border-slate-800 transition-colors">
                    <LogOut aria-hidden="true" /> Logout
                </button>
            </aside>

            {/* Mobile Header Overlay */}
            {isMobileMenuOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)} aria-hidden="true" />}

            {/* SEO & A11y: Changed div to semantic main */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Mobile Top Bar */}
                <div className="md:hidden bg-white p-4 shadow flex justify-between items-center z-30">
                    <h1 className="font-bold text-lg">Admin Panel</h1>
                    <button type="button" aria-label="Open menu" onClick={() => setIsMobileMenuOpen(true)}>
                        <Menu size={24} aria-hidden="true" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 md:p-8">
                    <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                        <h2 className="text-3xl font-bold capitalize text-gray-800">{tab} Management</h2>
                        {!['bookings','messages'].includes(tab) && (
                            <button type="button" onClick={handleSaveContent} className={`px-6 py-2 rounded font-bold shadow transition-colors ${saveStatus === 'Error' ? 'bg-red-600 text-white' : 'bg-green-600 text-white hover:bg-green-700'}`}>
                                {saveStatus || 'Save Changes'}
                            </button>
                        )}
                    </header>

                    {/* --- BOOKINGS TAB --- */}
                    {tab === 'bookings' && (
                        <div className="space-y-4">
                            {/* Filters */}
                            <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded shadow-sm">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} aria-hidden="true" />
                                    <input
                                        aria-label="Search bookings"
                                        className="w-full pl-10 p-2 border rounded"
                                        placeholder="Search name, phone, or address..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Filter size={18} className="text-gray-500" aria-hidden="true" />
                                    <select
                                        aria-label="Filter by status"
                                        className="border p-2 rounded bg-white"
                                        value={statusFilter}
                                        onChange={(e) => setStatusFilter(e.target.value)}
                                    >
                                        <option value="All">All Status</option>
                                        <option value="New">New</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Completed">Completed</option>
                                    </select>
                                </div>
                            </div>

                            {/* Table */}
                            <div className="bg-white rounded shadow overflow-x-auto">
                                <table className="w-full text-left min-w-[900px]">
                                    <thead className="bg-gray-50 border-b"><tr><th className="p-4">Date</th><th className="p-4">Client</th><th className="p-4">Address</th><th className="p-4">Package</th><th className="p-4">Total</th><th className="p-4">Status</th><th className="p-4">Actions</th></tr></thead>
                                    <tbody>
                                    {filteredData.map(b => (
                                        <tr key={b.id} className="border-b hover:bg-gray-50">
                                            <td className="p-4 text-sm">{b.createdAt?.toDate ? b.createdAt.toDate().toLocaleDateString() : 'Pending'}</td>
                                            <td className="p-4">
                                                <div className="font-medium text-gray-900">{b.name}</div>
                                                <div className="text-xs text-gray-500">{b.email}</div>
                                                <div className="text-xs text-blue-600 font-mono">{b.phone}</div>
                                            </td>
                                            <td className="p-4 text-sm max-w-xs group relative">
                                                <div className="truncate">{b.address}</div>
                                                <button type="button" aria-label="Copy address" onClick={() => copyToClipboard(b.address)} className="text-xs text-blue-500 hover:underline flex items-center gap-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Copy size={10} aria-hidden="true" /> Copy
                                                </button>
                                            </td>
                                            <td className="p-4 text-sm">{b.package}<div className="text-xs text-gray-400">{b.service}</div></td>
                                            <td className="p-4 font-bold text-green-600">${b.totalPrice}</td>
                                            <td className="p-4">
                                                <span className={`text-xs px-2 py-1 rounded font-bold uppercase tracking-wider
                                                    ${b.status === 'Completed' ? 'bg-green-100 text-green-800' :
                                                    b.status === 'In Progress' ? 'bg-orange-100 text-orange-800' :
                                                        'bg-blue-100 text-blue-800'}`}>
                                                    {b.status}
                                                </span>
                                            </td>
                                            <td className="p-4 flex gap-2 items-center">
                                                {/* Workflow Buttons */}
                                                {b.status === 'New' && (
                                                    <button type="button" aria-label="Mark in progress" onClick={()=>handleDocAction(b.id, 'In Progress')} className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700" title="Start Work">
                                                        <Clock size={16} aria-hidden="true" />
                                                    </button>
                                                )}
                                                {b.status === 'In Progress' && (
                                                    <button type="button" aria-label="Mark completed" onClick={()=>handleDocAction(b.id, 'Completed')} className="bg-green-600 text-white p-2 rounded hover:bg-green-700" title="Mark Complete">
                                                        <CheckSquare size={16} aria-hidden="true" />
                                                    </button>
                                                )}
                                                {b.status === 'Completed' && (
                                                    <button type="button" aria-label="Reopen booking" onClick={()=>handleDocAction(b.id, 'In Progress')} className="bg-gray-200 text-gray-600 p-2 rounded hover:bg-gray-300" title="Reopen">
                                                        <RefreshCw size={16} aria-hidden="true" />
                                                    </button>
                                                )}

                                                <div className="h-6 w-px bg-gray-300 mx-1" aria-hidden="true"></div>
                                                <ConfirmDeleteBtn targetId={b.id} onConfirm={() => handleDocAction(b.id, 'delete')} />
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredData.length === 0 && <tr><td colSpan="7" className="p-8 text-center text-gray-500">No bookings found matching filters.</td></tr>}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* --- MESSAGES TAB --- */}
                    {tab === 'messages' && (
                        <div className="bg-white rounded shadow overflow-x-auto">
                            <table className="w-full text-left min-w-[600px]">
                                <thead className="bg-gray-50 border-b"><tr><th className="p-4">Date</th><th className="p-4">From</th><th className="p-4">Message</th><th className="p-4">Action</th></tr></thead>
                                <tbody>
                                {data.map(m => (
                                    <tr key={m.id} className="border-b hover:bg-gray-50">
                                        <td className="p-4 text-sm w-32">{m.createdAt?.toDate ? m.createdAt.toDate().toLocaleDateString() : 'Now'}</td>
                                        <td className="p-4 w-48"><div>{m.name}</div><div className="text-xs text-gray-500">{m.email}</div></td>
                                        <td className="p-4 text-sm max-w-md">{m.message}</td>
                                        <td className="p-4">
                                            <ConfirmDeleteBtn targetId={m.id} onConfirm={() => handleDocAction(m.id, 'delete')} />
                                        </td>
                                    </tr>
                                ))}
                                {data.length === 0 && <tr><td colSpan="4" className="p-8 text-center text-gray-500">No messages yet.</td></tr>}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* --- GENERAL TAB --- */}
                    {tab === 'general' && (
                        <div className="space-y-6 bg-white p-6 rounded shadow max-w-4xl">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div><label className="text-xs font-bold block mb-1">Phone</label><input aria-label="Company Phone" className="w-full border p-2 rounded" value={localContent.phone || ''} onChange={e=>setLocalContent({...localContent, phone:e.target.value})}/></div>
                                <div><label className="text-xs font-bold block mb-1">WhatsApp (Format: 614...)</label><input aria-label="WhatsApp Number" className="w-full border p-2 rounded" value={localContent.whatsappNumber || ''} onChange={e=>setLocalContent({...localContent, whatsappNumber:e.target.value})}/></div>
                                <div><label className="text-xs font-bold block mb-1">Public Email</label><input aria-label="Public Email" className="w-full border p-2 rounded" value={localContent.email || ''} onChange={e=>setLocalContent({...localContent, email:e.target.value})}/></div>
                                <div><label className="text-xs font-bold block mb-1">Admin Email (Notifications)</label><input aria-label="Admin Notification Email" className="w-full border p-2 rounded" value={localContent.notificationEmail || ''} onChange={e=>setLocalContent({...localContent, notificationEmail:e.target.value})}/></div>
                                <div className="col-span-2"><label className="text-xs font-bold block mb-1">Address</label><input aria-label="Company Address" className="w-full border p-2 rounded" value={localContent.address || ''} onChange={e=>setLocalContent({...localContent, address:e.target.value})}/></div>
                                <div className="col-span-2 border-t pt-4 mt-2">
                                    <h3 className="font-bold mb-2">Offer Bar</h3>
                                    <label className="flex items-center gap-2 mb-2 cursor-pointer"><input type="checkbox" checked={localContent.showOffer || false} onChange={e=>setLocalContent({...localContent, showOffer:e.target.checked})}/> Show Top Offer Bar</label>
                                    <input aria-label="Offer Text" className="w-full border p-2 rounded mb-2" placeholder="Offer Text" value={localContent.offerText || ''} onChange={e=>setLocalContent({...localContent, offerText:e.target.value})}/>
                                    <select aria-label="Offer Bar Color" className="w-full border p-2 rounded" value={localContent.offerColor || 'bg-slate-900'} onChange={e=>setLocalContent({...localContent, offerColor:e.target.value})}>
                                        <option value="bg-slate-900">Slate (Black)</option>
                                        <option value="bg-blue-600">Blue</option>
                                        <option value="bg-red-600">Red</option>
                                        <option value="bg-green-600">Green</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* --- PAGES TAB --- */}
                    {tab === 'pages' && (
                        <div className="space-y-6 bg-white p-6 rounded shadow max-w-4xl">
                            <h3 className="font-bold text-blue-900 border-b pb-2">Contact Page</h3>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div><label className="text-xs font-bold block mb-1">Page Title (Hero)</label><input aria-label="Contact Page Title" className="w-full border p-2 rounded" value={localContent.contactTitle || ''} onChange={e=>setLocalContent({...localContent, contactTitle:e.target.value})}/></div>
                                <div><label className="text-xs font-bold block mb-1">Page Subtitle</label><input aria-label="Contact Page Subtitle" className="w-full border p-2 rounded" value={localContent.contactSubtitle || ''} onChange={e=>setLocalContent({...localContent, contactSubtitle:e.target.value})}/></div>
                                <div><label className="text-xs font-bold block mb-1">Section Heading</label><input aria-label="Contact Section Heading" className="w-full border p-2 rounded" value={localContent.contactHeading || ''} onChange={e=>setLocalContent({...localContent, contactHeading:e.target.value})}/></div>
                                <div><label className="text-xs font-bold block mb-1">Section Sub-heading</label><input aria-label="Contact Section Sub-heading" className="w-full border p-2 rounded" value={localContent.contactSubHeading || ''} onChange={e=>setLocalContent({...localContent, contactSubHeading:e.target.value})}/></div>
                            </div>
                        </div>
                    )}

                    {/* --- FOOTER TAB --- */}
                    {tab === 'footer' && (
                        <div className="bg-white p-6 rounded shadow space-y-6 max-w-4xl">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div><label className="text-xs font-bold block mb-1">Logo Type</label><select aria-label="Select Logo Type" className="w-full border p-2 rounded" value={localContent.logoType || 'text'} onChange={e=>setLocalContent({...localContent, logoType:e.target.value})}><option value="text">Text Logo</option><option value="image">Image Logo</option></select></div>
                                {localContent.logoType === 'image' ? (
                                    <div><label className="text-xs font-bold block mb-1">Logo Image URL</label><input aria-label="Logo Image URL" className="w-full border p-2 rounded" value={localContent.logoImage || ''} onChange={e=>setLocalContent({...localContent, logoImage:e.target.value})}/>{localContent.logoImage && <img src={localContent.logoImage} alt="Logo preview" loading="lazy" decoding="async" className="mt-2 h-12 object-contain bg-gray-100 p-1 rounded"/>}</div>
                                ) : (
                                    <div><label className="text-xs font-bold block mb-1">Logo Text</label><input aria-label="Logo Text" className="w-full border p-2 rounded" value={localContent.logoText || ''} onChange={e=>setLocalContent({...localContent, logoText:e.target.value})}/></div>
                                )}
                                <div className="col-span-2"><label className="text-xs font-bold block mb-1">Footer Text</label><textarea aria-label="Footer Description Text" className="w-full border p-2 rounded" rows="3" value={localContent.footerText || ''} onChange={e=>setLocalContent({...localContent, footerText:e.target.value})}/></div>
                                <div className="col-span-2"><label className="text-xs font-bold block mb-1">Copyright</label><input aria-label="Copyright Text" className="w-full border p-2 rounded" value={localContent.copyrightText || ''} onChange={e=>setLocalContent({...localContent, copyrightText:e.target.value})}/></div>
                            </div>
                            <div className="mt-8 border-t pt-6">
                                <div className="flex justify-between items-center mb-4"><h3 className="font-bold text-blue-900">Social Media Links</h3><button type="button" onClick={()=>addItem('socialLinks', {platform:'Facebook', url:''})} className="bg-blue-600 hover:bg-blue-700 text-white py-1.5 px-3 rounded text-xs flex items-center gap-1"><Plus size={14} aria-hidden="true" /> Add Link</button></div>
                                <div className="space-y-3">
                                    {(localContent.socialLinks || []).map((link, i) => (
                                        <div key={i} className="flex gap-2 items-center bg-gray-50 p-2 rounded border">
                                            <select aria-label="Select Social Platform" className="border p-2 rounded text-sm w-32" value={link.platform} onChange={e => updateArrayItem(i, 'platform', e.target.value, 'socialLinks')}><option value="Facebook">Facebook</option><option value="Instagram">Instagram</option><option value="Twitter">Twitter</option><option value="Linkedin">Linkedin</option><option value="Youtube">Youtube</option></select>
                                            <input aria-label={`${link.platform} URL`} className="border p-2 rounded text-sm flex-1" placeholder="URL" value={link.url} onChange={e => updateArrayItem(i, 'url', e.target.value, 'socialLinks')}/>
                                            <ConfirmDeleteBtn targetId={`socialLinks-${i}`} onConfirm={() => deleteArrayItem('socialLinks', i)} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* --- HERO TAB --- */}
                    {tab === 'hero' && (
                        <div className="bg-white p-6 rounded shadow space-y-4 max-w-4xl">
                            <div><label className="text-xs font-bold block mb-1">Hero Title</label><input aria-label="Hero Title" className="w-full border p-2 rounded" value={localContent.heroTitle || ''} onChange={e=>setLocalContent({...localContent, heroTitle:e.target.value})}/></div>
                            <div><label className="text-xs font-bold block mb-1">Hero Subtitle</label><textarea aria-label="Hero Subtitle" className="w-full border p-2 rounded" rows="2" value={localContent.heroSubtitle || ''} onChange={e=>setLocalContent({...localContent, heroSubtitle:e.target.value})}/></div>
                            <div className="border-t pt-4 mt-4">
                                <h3 className="font-bold mb-4">About Section</h3>
                                <div><label className="text-xs font-bold block mb-1">About Title</label><input aria-label="About Section Title" className="w-full border p-2 rounded" value={localContent.aboutTitle || ''} onChange={e=>setLocalContent({...localContent, aboutTitle:e.target.value})}/></div>
                                <div className="mt-4"><label className="text-xs font-bold block mb-1">About Content</label><textarea aria-label="About Section Content" className="w-full border p-2 rounded" rows="6" value={localContent.aboutText || ''} onChange={e=>setLocalContent({...localContent, aboutText:e.target.value})}/></div>
                            </div>
                            <div className="border-t pt-4 mt-4">
                                <h3 className="font-bold mb-4">Display Pricing</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div><label className="text-xs font-bold block mb-1">Regular Clean From</label><input aria-label="Regular Clean Price" className="w-full border p-2 rounded" value={localContent.pricingRegular || ''} onChange={e=>setLocalContent({...localContent, pricingRegular:e.target.value})}/></div>
                                    <div><label className="text-xs font-bold block mb-1">Bond Clean From</label><input aria-label="Bond Clean Price" className="w-full border p-2 rounded" value={localContent.pricingBond || ''} onChange={e=>setLocalContent({...localContent, pricingBond:e.target.value})}/></div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* --- SERVICES TAB --- */}
                    {tab === 'services' && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {(localContent.services || []).map((s, i) => (
                                    <div key={i} className="bg-white p-4 rounded shadow border relative group">
                                        <div className="absolute top-2 right-2">
                                            <ConfirmDeleteBtn targetId={`services-${i}`} onConfirm={() => deleteArrayItem('services', i)} className="bg-white shadow-sm" />
                                        </div>
                                        <div className="mb-2"><label className="text-[10px] font-bold text-gray-400">TITLE</label><input aria-label="Service Title" className="w-full border p-2 font-bold rounded" value={s.title} onChange={e=>updateArrayItem(i, 'title', e.target.value, 'services')} /></div>
                                        <div className="mb-2"><label className="text-[10px] font-bold text-gray-400">PRICE TEXT</label><input aria-label="Service Price Display Text" className="w-full border p-2 text-sm rounded" value={s.price} onChange={e=>updateArrayItem(i, 'price', e.target.value, 'services')} /></div>
                                        <div className="mb-2"><label className="text-[10px] font-bold text-gray-400">DESCRIPTION</label><textarea aria-label="Service Description" className="w-full border p-2 text-sm rounded" rows="2" value={s.desc} onChange={e=>updateArrayItem(i, 'desc', e.target.value, 'services')} /></div>
                                        <div className="mb-2"><label className="text-[10px] font-bold text-gray-400">IMAGE URL</label><input aria-label="Service Image URL" className="w-full border p-1 text-xs rounded" value={s.image} onChange={e=>updateArrayItem(i, 'image', e.target.value, 'services')} /></div>
                                        {s.image && <img src={s.image} alt={`Preview of ${s.title}`} loading="lazy" decoding="async" className="w-full h-32 object-cover bg-gray-100 rounded mt-2"/>}
                                    </div>
                                ))}
                                <button type="button" onClick={()=>addItem('services', {title:'New Service', price:'$100', desc:'Description', image:''})} className="bg-gray-100 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center p-8 hover:bg-gray-200 text-gray-500 transition-colors h-full min-h-[300px]">
                                    <Plus size={32} aria-hidden="true" /><span className="font-bold mt-2">Add Service</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* --- GALLERY TAB --- */}
                    {tab === 'gallery' && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {(localContent.gallery || []).map((g, i) => (
                                    <div key={i} className="bg-white p-4 rounded shadow border relative">
                                        <div className="absolute top-2 right-2">
                                            <ConfirmDeleteBtn targetId={`gallery-${i}`} onConfirm={() => deleteArrayItem('gallery', i)} className="bg-white shadow-sm" />
                                        </div>
                                        <div className="mb-4"><label className="text-xs font-bold">Project Title</label><input aria-label="Gallery Project Title" className="w-full border p-2 font-bold rounded" value={g.title} onChange={e=>updateArrayItem(i, 'title', e.target.value, 'gallery')} /></div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div><label className="text-xs">Before Image URL</label><input aria-label="Before Image URL" className="w-full border p-1 text-xs" value={g.before} onChange={e=>updateArrayItem(i, 'before', e.target.value, 'gallery')}/><img src={g.before} alt="Before preview" loading="lazy" decoding="async" className="h-20 w-full object-cover mt-1 bg-gray-100"/></div>
                                            <div><label className="text-xs">After Image URL</label><input aria-label="After Image URL" className="w-full border p-1 text-xs" value={g.after} onChange={e=>updateArrayItem(i, 'after', e.target.value, 'gallery')}/><img src={g.after} alt="After preview" loading="lazy" decoding="async" className="h-20 w-full object-cover mt-1 bg-gray-100"/></div>
                                        </div>
                                    </div>
                                ))}
                                <button type="button" onClick={()=>addItem('gallery', {title:'New Project', before:'', after:''})} className="bg-gray-100 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center p-8 font-bold text-gray-500 hover:bg-gray-200 transition-colors">
                                    <Plus size={32} aria-hidden="true" /> <span>Add Project</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* --- TESTIMONIALS TAB --- */}
                    {tab === 'testimonials' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {(localContent.testimonials || []).map((t, i) => (
                                <div key={i} className="bg-white p-4 rounded shadow border relative">
                                    <div className="absolute top-2 right-2">
                                        <ConfirmDeleteBtn targetId={`testimonials-${i}`} onConfirm={() => deleteArrayItem('testimonials', i)} className="bg-white shadow-sm" />
                                    </div>
                                    <div className="mb-2 grid grid-cols-3 gap-2">
                                        <div className="col-span-2"><label className="text-[10px] font-bold text-gray-400">NAME</label><input aria-label="Reviewer Name" className="w-full border p-1 rounded text-sm" value={t.name} onChange={e=>updateArrayItem(i, 'name', e.target.value, 'testimonials')} /></div>
                                        <div><label className="text-[10px] font-bold text-gray-400">RATING</label><input aria-label="Rating out of 5" type="number" max="5" className="w-full border p-1 rounded text-sm" value={t.rating} onChange={e=>updateArrayItem(i, 'rating', parseInt(e.target.value), 'testimonials')} /></div>
                                    </div>
                                    <div className="mb-2"><label className="text-[10px] font-bold text-gray-400">ROLE</label><input aria-label="Reviewer Role" className="w-full border p-1 rounded text-sm" value={t.role} onChange={e=>updateArrayItem(i, 'role', e.target.value, 'testimonials')} /></div>
                                    <div className="mb-2"><label className="text-[10px] font-bold text-gray-400">REVIEW</label><textarea aria-label="Review Text" className="w-full border p-1 rounded text-sm" rows="3" value={t.text} onChange={e=>updateArrayItem(i, 'text', e.target.value, 'testimonials')} /></div>
                                    <div><label className="text-[10px] font-bold text-gray-400">PHOTO URL</label><div className="flex gap-2 items-center"><input aria-label="Reviewer Photo URL" className="w-full border p-1 rounded text-xs" value={t.image} onChange={e=>updateArrayItem(i, 'image', e.target.value, 'testimonials')} />{t.image && <img src={t.image} alt="User Avatar" loading="lazy" decoding="async" className="w-8 h-8 rounded-full object-cover"/>}</div></div>
                                </div>
                            ))}
                            <button type="button" onClick={()=>addItem('testimonials', {name:'Name', role:'Customer', rating:5, text:'Review...', image:''})} className="bg-gray-100 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center p-8 font-bold text-gray-500 hover:bg-gray-200">
                                <Plus size={24} aria-hidden="true" /> <span>Add Review</span>
                            </button>
                        </div>
                    )}

                    {/* --- PARTNERS TAB --- */}
                    {tab === 'partners' && (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {(localContent.trustedLogos || []).map((l, i) => (
                                <div key={i} className="bg-white p-4 rounded shadow border relative flex flex-col items-center text-center">
                                    <div className="absolute top-1 right-1">
                                        <ConfirmDeleteBtn targetId={`trustedLogos-${i}`} onConfirm={() => deleteArrayItem('trustedLogos', i)} />
                                    </div>
                                    <div className="w-full mb-2"><label className="text-[10px] font-bold text-gray-400">NAME</label><input aria-label="Partner Name" className="w-full border p-1 rounded text-center text-sm" value={l.name} onChange={e=>updateArrayItem(i, 'name', e.target.value, 'trustedLogos')} /></div>
                                    <div className="w-full mb-2"><label className="text-[10px] font-bold text-gray-400">ICON</label><select aria-label="Partner Icon" className="w-full border p-1 rounded text-center text-sm" value={l.icon} onChange={e=>updateArrayItem(i, 'icon', e.target.value, 'trustedLogos')}><option value="Building">Building</option><option value="Briefcase">Briefcase</option><option value="Award">Award</option><option value="Handshake">Handshake</option><option value="Globe">Globe</option><option value="Gem">Gem</option></select></div>
                                    <div className="w-full"><label className="text-[10px] font-bold text-gray-400">OR IMAGE</label><input aria-label="Partner Image URL" className="w-full border p-1 rounded text-center text-xs" value={l.image} onChange={e=>updateArrayItem(i, 'image', e.target.value, 'trustedLogos')} />{l.image && <img src={l.image} alt="Partner Logo Preview" loading="lazy" decoding="async" className="mt-2 h-8 mx-auto object-contain"/>}</div>
                                </div>
                            ))}
                            <button type="button" onClick={()=>addItem('trustedLogos', {name:'Partner', icon:'Building', image:''})} className="bg-gray-100 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center p-4 font-bold text-gray-500 hover:bg-gray-200"><Plus size={24} aria-hidden="true" /> <span>Add Partner</span></button>
                        </div>
                    )}

                    {/* --- IMAGES TAB --- */}
                    {tab === 'images' && (
                        <div className="grid grid-cols-1 gap-6 bg-white p-6 rounded shadow max-w-4xl">
                            <div className="space-y-4">
                                <div><label className="text-xs font-bold block mb-1">Hero Background Image</label><input aria-label="Hero Background Image URL" className="w-full border p-2 rounded" value={localContent.heroImage || ''} onChange={e=>setLocalContent({...localContent, heroImage:e.target.value})}/>{localContent.heroImage && <img src={localContent.heroImage} alt="Hero Background preview" loading="lazy" decoding="async" className="mt-2 w-full h-40 object-cover rounded bg-gray-100"/>}</div>
                                <div><label className="text-xs font-bold block mb-1">About Us Image</label><input aria-label="About Us Image URL" className="w-full border p-2 rounded" value={localContent.aboutImage || ''} onChange={e=>setLocalContent({...localContent, aboutImage:e.target.value})}/>{localContent.aboutImage && <img src={localContent.aboutImage} alt="About Us preview" loading="lazy" decoding="async" className="mt-2 w-full h-40 object-cover rounded bg-gray-100"/>}</div>
                                <div><label className="text-xs font-bold block mb-1">CTA Background Image</label><input aria-label="Call To Action Background Image URL" className="w-full border p-2 rounded" value={localContent.ctaImage || ''} onChange={e=>setLocalContent({...localContent, ctaImage:e.target.value})}/>{localContent.ctaImage && <img src={localContent.ctaImage} alt="CTA Background preview" loading="lazy" decoding="async" className="mt-2 w-full h-40 object-cover rounded bg-gray-100"/>}</div>
                            </div>
                        </div>
                    )}

                    {/* --- FAQ TAB --- */}
                    {tab === 'faq' && (
                        <div className="space-y-4 max-w-4xl">
                            {(localContent.faqs || []).map((f, i) => (
                                <div key={i} className="bg-white p-4 rounded shadow border relative">
                                    <div className="absolute top-4 right-4">
                                        <ConfirmDeleteBtn targetId={`faqs-${i}`} onConfirm={() => deleteArrayItem('faqs', i)} />
                                    </div>
                                    <div className="pr-12 mb-4"><label className="text-xs font-bold block mb-1">Question</label><input aria-label="FAQ Question" className="w-full border p-2 rounded font-bold" value={f.q} onChange={e=>updateArrayItem(i, 'q', e.target.value, 'faqs')} /></div>
                                    <div><label className="text-xs font-bold block mb-1">Answer</label><textarea aria-label="FAQ Answer" className="w-full border p-2 rounded text-sm" rows="2" value={f.a} onChange={e=>updateArrayItem(i, 'a', e.target.value, 'faqs')} /></div>
                                </div>
                            ))}
                            <button type="button" onClick={()=>addItem('faqs', {q:'Question?', a:'Answer.'})} className="w-full bg-blue-50 border-2 border-dashed border-blue-200 rounded p-4 font-bold text-blue-600 hover:bg-blue-100 flex justify-center gap-2"><Plus size={20} aria-hidden="true" /> Add FAQ Item</button>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
});

Dashboard.displayName = 'Dashboard';
export default Dashboard;