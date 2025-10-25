import React, { useState } from 'react';
// Ganti nama service agar konsisten dengan API kita
import { textToImage, imageTo3d, textTo3d } from '../services/geminiService'; 
import { ModelViewer } from '../components/ModelViewer';
import { supabase } from '../services/supabaseClient'; // Impor Supabase client

// --- Mockup Auth Context untuk mendapatkan user_id ---
// Di aplikasi nyata, ini akan datang dari Supabase Auth atau context management Anda.
const MOCK_USER = { id: 'a1b2c3d4-e5f6-7890-1234-567890abcdef' }; 
// ---------------------------------------------------

type GenerationMode = 'text-to-image' | 'image-to-3d' | 'text-to-3d';

const Loader = ({ status }: { status: string }) => (
    <div className="flex flex-col items-center justify-center space-y-3">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-400"></div>
        <p className="text-emerald-300">{status}</p>
    </div>
);

const ModeButton = ({ label, currentMode, targetMode, setMode }: { label: string, currentMode: GenerationMode, targetMode: GenerationMode, setMode: (mode: GenerationMode) => void }) => {
    const isActive = currentMode === targetMode;
    return (
        <button
            onClick={() => setMode(targetMode)}
            className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-300 ${isActive ? 'bg-emerald-500 text-white' : 'bg-gray-700/60 text-gray-300 hover:bg-gray-600'}`}
        >
            {label}
        </button>
    );
};

export function PlaygroundPage() {
    const [mode, setMode] = useState<GenerationMode>('text-to-image');
    const [prompt, setPrompt] = useState<string>('A synthwave cat driving a DeLorean');
    const [imageFile, setImageFile] = useState<File | null>(null); // State untuk File, bukan Base64

    const [imageUrl, setImageUrl] = useState<string | null>(null); // Bisa URL upload atau URL hasil AI
    const [modelUrl, setModelUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [loadingStatus, setLoadingStatus] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    // Fungsi untuk membersihkan state saat mode diganti (UX Improvement)
    const handleSetMode = (newMode: GenerationMode) => {
        setMode(newMode);
        setError(null);
        setImageUrl(null);
        setModelUrl(null);
        setImageFile(null);
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            const file = event.target.files[0];
            setImageFile(file); // Simpan objek File
            setImageUrl(URL.createObjectURL(file)); // Buat URL lokal untuk preview langsung
            setModelUrl(null); // Reset 3D model
        }
    };

    const handleSubmit = async () => {
        // Ambil user dari context Auth (di sini kita pakai mock)
        const user = MOCK_USER;
        if (!user) {
            setError("You must be logged in to generate content.");
            return;
        }

        setError(null);
        setIsLoading(true);
        setLoadingStatus('Connecting to AI...');
        
        // Reset hasil sebelumnya
        if (mode !== 'image-to-3d') setImageUrl(null);
        setModelUrl(null);

        try {
            if (mode === 'text-to-image') {
                if (!prompt) throw new Error('Please enter a prompt.');
                setLoadingStatus('Generating image...');
                const result = await textToImage(prompt, user.id);
                setImageUrl(result.imageUrl);
            } 
            else if (mode === 'image-to-3d') {
                if (!imageFile) throw new Error('Please upload an image.');

                // LANGKAH 1: Upload ke Supabase Storage
                setLoadingStatus('Uploading image to secure storage...');
                const fileName = `${user.id}/${Date.now()}_${imageFile.name}`;
                const { error: uploadError } = await supabase.storage
                    .from('images') // Nama bucket Anda
                    .upload(fileName, imageFile);
                if (uploadError) throw new Error(`Storage Error: ${uploadError.message}`);

                // LANGKAH 2: Dapatkan URL publik dari file yang diupload
                const { data: { publicUrl } } = supabase.storage
                    .from('images')
                    .getPublicUrl(fileName);
                if (!publicUrl) throw new Error('Could not get public URL for the image.');

                // LANGKAH 3: Kirim URL ke backend
                setLoadingStatus('Generating 3D model from image...');
                const result = await imageTo3d(publicUrl, user.id);
                setModelUrl(result.modelUrl);
            } 
            else if (mode === 'text-to-3d') {
                if (!prompt) throw new Error('Please enter a prompt.');
                setLoadingStatus('Pipeline started: Text-to-Image...');
                // Di aplikasi production, Anda mungkin ingin memanggil endpoint /ai/text-to-3d
                // Tapi untuk demo step-by-step, ini juga bisa:
                const imageResult = await textToImage(prompt, user.id);
                setImageUrl(imageResult.imageUrl);
                
                setLoadingStatus('Pipeline running: Image-to-3D...');
                const modelResult = await imageTo3d(imageResult.imageUrl, user.id);
                setModelUrl(modelResult.modelUrl);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
            setLoadingStatus('');
        }
    };
    
    // ... sisa dari JSX (renderInput, return, dll) tidak perlu diubah, kecuali `setMode` ...
    // ... Ganti semua `setMode={setMode}` menjadi `setMode={handleSetMode}` ...

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-center text-4xl font-bold mb-2">AI Playground</h1>
            <p className="text-center text-gray-400 mb-8">Bring your ideas to life. Start with a prompt or an image.</p>
            
            <div className="bg-gray-800/50 p-6 rounded-2xl border border-white/10 shadow-lg space-y-4">
                <div className="flex justify-center space-x-2 mb-4">
                    <ModeButton label="Text-to-Image" currentMode={mode} targetMode="text-to-image" setMode={handleSetMode} />
                    <ModeButton label="Image-to-3D" currentMode={mode} targetMode="image-to-3d" setMode={handleSetMode} />
                    <ModeButton label="Text-to-3D" currentMode={mode} targetMode="text-to-3d" setMode={handleSetMode} />
                </div>
                {/* renderInput tetap sama */}
                {
                    (() => {
                        switch (mode) {
                            case 'text-to-image':
                            case 'text-to-3d':
                                return (
                                    <textarea
                                        value={prompt}
                                        onChange={(e) => setPrompt(e.target.value)}
                                        placeholder="e.g., A bio-luminescent mushroom lamp"
                                        className="w-full p-4 bg-gray-900/70 border border-gray-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors duration-300 min-h-[100px]"
                                    />
                                );
                            case 'image-to-3d':
                                return (
                                    <div className="w-full min-h-[100px] p-4 bg-gray-900/70 border-2 border-dashed border-gray-600 rounded-lg flex flex-col items-center justify-center text-center">
                                        <input
                                            type="file"
                                            id="file-upload"
                                            accept="image/png, image/jpeg"
                                            onChange={handleFileChange}
                                            className="hidden"
                                        />
                                        <label htmlFor="file-upload" className="cursor-pointer text-emerald-400 font-semibold hover:text-emerald-300">
                                            {imageFile ? imageFile.name : "Upload an Image"}
                                        </label>
                                        <p className="text-xs text-gray-500 mt-1">PNG or JPG</p>
                                    </div>
                                );
                            default: return null;
                        }
                    })()
                }
                
                <div className="flex justify-center">
                    <button onClick={handleSubmit} disabled={isLoading} className="bg-emerald-500 text-white font-bold py-3 px-8 rounded-full hover:bg-emerald-600 transition-transform transform hover:scale-105 duration-300 disabled:bg-gray-600 disabled:scale-100 disabled:cursor-not-allowed">
                        {isLoading ? 'Generating...' : 'Generate'}
                    </button>
                </div>
                {error && <p className="text-red-400 text-center pt-2">{error}</p>}
            </div>

            <div className="mt-8 grid md:grid-cols-2 gap-8">
                {/* Image Preview */}
                <div className="bg-gray-800/50 p-4 rounded-2xl border border-white/10 flex flex-col items-center justify-center min-h-[400px]">
                    <h2 className="text-2xl font-bold mb-4 text-gray-300">Image Preview</h2>
                    {isLoading && mode !== 'image-to-3d' && <Loader status={loadingStatus} />}
                    {imageUrl && !isLoading && <img src={imageUrl} alt="AI generated or uploaded" className="rounded-lg object-contain w-full h-auto max-h-[400px]" />}
                    {!imageUrl && !isLoading && <p className="text-gray-500 text-center">Your generated or uploaded image will appear here.</p>}
                </div>

                {/* 3D Preview */}
                <div className="bg-gray-800/50 p-4 rounded-2xl border border-white/10 flex flex-col items-center justify-center min-h-[400px]">
                    <h2 className="text-2xl font-bold mb-4 text-gray-300">3D Model</h2>
                    {isLoading && (mode === 'image-to-3d' || mode === 'text-to-3d') && <Loader status={loadingStatus} />}
                    {modelUrl && !isLoading && (
                        <div className="w-full h-full flex flex-col">
                            <ModelViewer src={modelUrl} alt="Generated 3D model" />
                            <div className="flex space-x-2 mt-4">
                                <button onClick={() => console.log('Saving to library...')} className="flex-1 bg-gray-700 text-gray-200 font-bold py-2 px-4 rounded-full hover:bg-gray-600 transition-colors">Save to Library</button>
                                <button onClick={() => console.log('Sending to WhatsApp...')} className="flex-1 bg-green-600 text-white font-bold py-2 px-4 rounded-full hover:bg-green-700 transition-colors">Send to WhatsApp</button>
                            </div>
                        </div>
                    )}
                    {!modelUrl && !isLoading && <p className="text-gray-500 text-center">Your 3D model preview will appear here.</p>}
                </div>
            </div>
        </div>
    );
}