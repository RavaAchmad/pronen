
import React from 'react';

export function Footer() {
    return (
        <footer className="bg-gray-900/50 border-t border-white/10 mt-16">
            <div className="container mx-auto px-4 py-6 text-center text-gray-400 text-sm">
                <p>&copy; {new Date().getFullYear()} Ravion Lab. All rights reserved.</p>
                <p className="mt-1">Creating Sustainable Innovation with AI & 3D Printing.</p>
            </div>
        </footer>
    );
}
