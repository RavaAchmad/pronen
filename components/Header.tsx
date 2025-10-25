
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const LeafIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


export function Header() {
    const [hasNewPromo, setHasNewPromo] = useState(true);

    const navLinkClasses = "px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300";
    const activeLinkClasses = "bg-emerald-500/20 text-emerald-300";
    const inactiveLinkClasses = "text-gray-300 hover:bg-gray-700/50 hover:text-white";

    return (
        <header className="sticky top-0 z-50 bg-gray-900/70 backdrop-blur-lg border-b border-white/10">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <NavLink to="/" className="flex items-center space-x-2 text-xl font-bold text-emerald-400">
                        <LeafIcon />
                        <span>Ravion Lab</span>
                    </NavLink>
                    <nav className="hidden md:flex items-center space-x-4">
                        <NavLink to="/" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}>Home</NavLink>
                        <NavLink to="/playground" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}>AI Playground</NavLink>
                        <NavLink to="/marketplace" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}>Marketplace</NavLink>
                        <NavLink to="/dashboard" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}>Dashboard</NavLink>
                    </nav>
                    <div className="flex items-center">
                        <button className="relative p-2 rounded-full hover:bg-gray-700/50 transition-colors" onClick={() => setHasNewPromo(false)}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            {hasNewPromo && (
                                <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-cyan-400 ring-2 ring-gray-900"></span>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
