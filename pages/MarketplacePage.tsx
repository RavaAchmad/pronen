
import React, { useState, useEffect } from 'react';
import { ModelViewer } from '../components/ModelViewer';
import { getPublicPreview } from '../services/geminiService';

type MarketplaceItem = {
    id: number;
    name: string;
    useCase: string;
    author: string;
    price: string;
    modelSrc: string;
};

const ProductCard = ({ item }: { item: MarketplaceItem }) => (
    <div className="bg-gray-800/50 rounded-2xl border border-white/10 overflow-hidden group transition-all duration-300 hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-500/10">
        <div className="h-64 bg-gray-900">
             <ModelViewer src={item.modelSrc} alt={item.name} />
        </div>
        <div className="p-4">
            <p className="text-sm text-emerald-400">{item.useCase}</p>
            <h3 className="text-lg font-bold text-white mt-1">{item.name}</h3>
            <p className="text-sm text-gray-400">by {item.author}</p>
            <div className="mt-4 flex justify-between items-center">
                <span className="text-xl font-semibold text-white">{item.price}</span>
                <button className="bg-transparent border border-emerald-500 text-emerald-400 font-bold text-sm py-2 px-4 rounded-full hover:bg-emerald-500 hover:text-white transition-colors duration-300">
                    Details
                </button>
            </div>
             <button className="w-full mt-2 bg-gray-700 text-gray-200 font-bold py-2 px-4 rounded-full hover:bg-gray-600 transition-colors duration-300">
                Create My Version
            </button>
        </div>
    </div>
);


export function MarketplacePage() {
    const [items, setItems] = useState<MarketplaceItem[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                setError(null);
                setIsLoading(true);
                const data = await getPublicPreview();
                setItems(data);
            } catch (err) {
                setError('Failed to load marketplace items. Please try again later.');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchItems();
    }, []);

    const useCases = ['All', ...new Set(items.map(item => item.useCase))];
    
    return (
        <div>
            <h1 className="text-center text-4xl font-bold mb-2">Curated Innovation</h1>
            <p className="text-center text-gray-400 mb-8">Discover unique products designed by our community.</p>

            <div className="flex justify-center space-x-2 mb-8">
                {useCases.map(useCase => (
                    <button key={useCase} className="px-4 py-2 text-sm rounded-full bg-gray-700/60 hover:bg-emerald-500/50 transition-colors">
                        {useCase}
                    </button>
                ))}
            </div>

            {isLoading && <p className="text-center text-gray-400">Loading creations...</p>}
            {error && <p className="text-center text-red-400">{error}</p>}

            {!isLoading && !error && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {items.map(item => (
                        <ProductCard key={item.id} item={item} />
                    ))}
                </div>
            )}
        </div>
    );
}
