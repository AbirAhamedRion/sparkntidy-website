import React, { useState, useEffect, Suspense, lazy, useCallback } from 'react';
import { doc, onSnapshot } from "firebase/firestore";
import { db, sanitizedAppId } from './lib/firebase';
import { defaultContent } from './lib/constants';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Spinner } from './components/ui/Shared';
import TopBar from './components/layout/TopBar';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BookingModal from './components/booking/BookingModal';
import WhatsAppButton from './components/WhatsAppButton';

// Lazy Load Pages
const HomePage = lazy(() => import('./pages/HomePage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const Login = lazy(() => import('./pages/admin/Login'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const NotFound = lazy(() => import('./pages/NotFound'));

const AppShell = () => {
    const { isAdmin, loading: authLoading } = useAuth();
    const [view, setView] = useState('home');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedService, setSelectedService] = useState('');
    const [prefillData, setPrefillData] = useState({});

    // --- PRO FIX 1: Local Storage Caching ---
    // Instead of starting with defaultContent, check if they have visited before.
    const [content, setContent] = useState(() => {
        const cachedContent = localStorage.getItem('sparkntidy_content_cache');
        return cachedContent ? JSON.parse(cachedContent) : defaultContent;
    });

    // --- PRO FIX 2: App Ready State ---
    // If we have cached content, the app is ready instantly. If not, wait for Firebase.
    const [isAppReady, setIsAppReady] = useState(!!localStorage.getItem('sparkntidy_content_cache'));

    // Custom Routing Logic
    const handleNavigate = useCallback((newView) => {
        setView(newView);
        const url = newView === 'home' ? '/' : `/${newView}`;
        if (window.location.pathname !== url) {
            window.history.pushState({ view: newView }, '', url);
        }
    }, []);

    // Sync state with URL path
    useEffect(() => {
        const path = window.location.pathname.replace('/', '').toLowerCase();
        if (path && path !== '') setView(path);

        const handlePopState = () => {
            const currentPath = window.location.pathname.replace('/', '').toLowerCase() || 'home';
            setView(currentPath);
        };
        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    const handleBookNow = useCallback((serviceName = '', data = {}) => {
        setSelectedService(serviceName);
        setPrefillData(data);
        setIsModalOpen(true);
    }, []);

    // SEO Title Updater
    useEffect(() => {
        const siteName = content.logoText || "SparkNtidy";
        const pageTitles = {
            'home': `${siteName} - Professional Cleaning Services`,
            'services': `Our Services - ${siteName}`,
            'about': `About Us - ${siteName}`,
            'contact': `Contact Us - ${siteName}`,
            'login': `Admin Login - ${siteName}`,
            'dashboard': `CMS Dashboard - ${siteName}`
        };
        document.title = pageTitles[view] || `404 - Page Not Found | ${siteName}`;
    }, [view, content.logoText]);

    // Load Live Content & Update Cache
    useEffect(() => {
        try {
            const unsubscribe = onSnapshot(doc(db, 'artifacts', sanitizedAppId, 'public', 'data', 'content', 'siteContent'), (docSnap) => {
                if (docSnap.exists()) {
                    const newData = docSnap.data();
                    setContent(newData);
                    // Save the real content to their browser for instant loading next time
                    localStorage.setItem('sparkntidy_content_cache', JSON.stringify(newData));
                }
                // Tell the app to hide the loading spinner
                setIsAppReady(true);
            }, (error) => {
                console.warn("Using default content:", error.message);
                setIsAppReady(true);
            });
            return unsubscribe;
        } catch (e) {
            console.warn("Firebase offline");
            setIsAppReady(true);
        }
    }, []);

    // Scroll restoration
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [view]);

    // --- PRO FIX 3: Global Loading Screen ---
    // If the app is connecting for the very first time, show a professional spinner instead of fake text.
    if (!isAppReady) {
        return (
            <div className="h-screen w-screen flex flex-col justify-center items-center bg-white">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600 mb-4"></div>
                <h2 className="text-xl font-semibold text-gray-700">Loading SparkNtidy...</h2>
            </div>
        );
    }

    if (view === 'login') return <Suspense fallback={<Spinner/>}><Login navigate={handleNavigate} /></Suspense>;
    if (view === 'dashboard' && isAdmin) return <Suspense fallback={<Spinner/>}><Dashboard content={content} setContent={setContent} navigate={handleNavigate} /></Suspense>;
    if (view === 'dashboard' && authLoading) return <Spinner />;
    if (view === 'dashboard' && !isAdmin) { handleNavigate('login'); return <Spinner/>; }

    const knownPages = ['home', 'services', 'about', 'contact', 'login', 'dashboard'];
    const isNotFound = !knownPages.includes(view);

    return (
        <div className="font-sans text-gray-800 antialiased bg-white overflow-x-hidden w-full">
            <TopBar content={content} />
            <Navbar content={content} navigate={handleNavigate} currentView={view} handleBookNow={handleBookNow} />

            <main id="main-content">
                <Suspense fallback={<Spinner />}>
                    {view === 'home' && <HomePage content={content} navigate={handleNavigate} handleBookNow={handleBookNow} />}
                    {view === 'services' && <ServicesPage content={content} handleBookNow={handleBookNow} />}
                    {view === 'about' && <AboutPage content={content} />}
                    {view === 'contact' && <ContactPage content={content} />}
                    {isNotFound && <NotFound navigate={handleNavigate} />}
                </Suspense>
            </main>

            <Footer content={content} navigate={handleNavigate} />
            <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} selectedService={selectedService} prefillData={prefillData} content={content} />
            <WhatsAppButton number={content.whatsappNumber} />
        </div>
    );
};

export default function App() {
    return (
        <AuthProvider>
            <AppShell />
        </AuthProvider>
    );
}