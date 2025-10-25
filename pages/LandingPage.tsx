
import React from 'react';
import { NavLink } from 'react-router-dom';
import { ModelViewer } from '../components/ModelViewer';

export function LandingPage() {
    return (
        <div className="space-y-24">
            {/* Hero Section */}
            <section className="text-center pt-16">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
                        From Prompt to Product
                    </span>
                </h1>
                <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 mb-8">
                    Create Sustainable Innovation with AI & 3D Printing. Your imagination is the only limit.
                </p>
                <div className="flex justify-center items-center space-x-4">
                    <NavLink
                        to="/playground"
                        className="bg-emerald-500 text-white font-bold py-3 px-8 rounded-full hover:bg-emerald-600 transition-transform transform hover:scale-105 duration-300"
                    >
                        Start Creating
                    </NavLink>
                    <a
                        href="https://wa.me/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-gray-700 text-gray-200 font-bold py-3 px-8 rounded-full hover:bg-gray-600 transition-transform transform hover:scale-105 duration-300"
                    >
                        Tanya AI Kami
                    </a>
                </div>
            </section>

            {/* Interactive Preview & Eco Counter */}
            <section className="grid md:grid-cols-2 gap-12 items-center">
                <div className="bg-gray-800/50 rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-emerald-500/10">
                   <ModelViewer src="https://modelviewer.dev/shared-assets/models/Astronaut.glb" alt="A 3D model of an astronaut" />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold">See Your Ideas Come to Life</h2>
                    <p className="text-gray-400">
                        Our interactive preview lets you inspect every detail of your AI-generated creation before it becomes a reality. Rotate, zoom, and envision the future you're building.
                    </p>
                    <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg border border-white/10 text-center">
                        <p className="text-emerald-400 text-4xl font-bold">12.4 kg</p>
                        <p className="text-gray-300 mt-2">plastic saved by our community</p>
                    </div>
                </div>
            </section>
            
            {/* Scroll Narrative */}
            <section className="text-center">
                <h2 className="text-3xl font-bold mb-12">How It Works: Your Idea, Realized.</h2>
                <div className="relative grid md:grid-cols-3 gap-8">
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent hidden md:block"></div>
                    <div className="relative bg-gray-800/50 p-6 rounded-xl border border-white/10 z-10">
                        <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-emerald-500 text-white rounded-full h-10 w-10 flex items-center justify-center font-bold text-lg">1</div>
                        <h3 className="font-bold text-xl mt-6 mb-2">Text Prompt</h3>
                        <p className="text-gray-400">Describe your vision. A futuristic chair, a custom drone part, or a piece of art. The more detail, the better.</p>
                    </div>
                    <div className="relative bg-gray-800/50 p-6 rounded-xl border border-white/10 z-10">
                        <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-emerald-500 text-white rounded-full h-10 w-10 flex items-center justify-center font-bold text-lg">2</div>
                        <h3 className="font-bold text-xl mt-6 mb-2">AI Image Generation</h3>
                        <p className="text-gray-400">Our AI interprets your prompt and generates a high-quality visual concept, giving you a first look at your idea.</p>
                    </div>
                    <div className="relative bg-gray-800/50 p-6 rounded-xl border border-white/10 z-10">
                        <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-emerald-500 text-white rounded-full h-10 w-10 flex items-center justify-center font-bold text-lg">3</div>
                        <h3 className="font-bold text-xl mt-6 mb-2">3D Model Creation</h3>
                        <p className="text-gray-400">With a click, the 2D concept is transformed into a printable 3D model, ready for the final step: physical creation.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
