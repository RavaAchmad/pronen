// services/ravionApi.ts

const BASE_API = 'https://api.ravion.web.id';
const API_KEY = 'terranis';

// --- Mendefinisikan Tipe Data dari Backend ---

// Struktur response umum dari API kita
interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Tipe data untuk hasil text-to-image
interface TextToImageResponse {
  process_id: number;
  image_url: string;
}

// Tipe data untuk hasil image-to-3d dan text-to-3d
interface ModelGenerationResponse {
  process_id: number;
  model_url: string;
  image_url?: string; // Opsional untuk text-to-3d
}

// Tipe data untuk item di public preview (sesuai backend)
export interface ApiPublicPreviewItem {
  prompt: string;
  image_url: string;
  model_url: string;
  created_at: string;
}

// Tipe data untuk statistik (sesuai backend)
export interface ApiStats {
  total_models_generated: number;
  active_users: number;
  estimated_plastic_waste_saved_kg: number;
}


// --- Helper Function untuk API Call ---

/**
 * Fungsi pembungkus (wrapper) untuk fetch yang menangani otentikasi,
 * parsing JSON, dan penanganan error dasar.
 * @param endpoint Path API yang akan dipanggil (contoh: '/ai/stats')
 * @param options Opsi untuk request fetch (method, body, dll.)
 */
async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${BASE_API}${endpoint}`;
  
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    // Jika response tidak OK (status bukan 2xx), lempar error
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'An unknown API error occurred.' }));
      throw new Error(errorData.message || `API request failed with status ${response.status}`);
    }

    const result: ApiResponse<T> = await response.json();

    // Jika API mengembalikan success: false
    if (!result.success) {
      throw new Error(result.message);
    }
    
    return result.data;

  } catch (error) {
    console.error(`API call to ${endpoint} failed:`, error);
    // Melempar kembali error agar bisa ditangani di level komponen UI
    throw error;
  }
}


// --- Implementasi Fungsi API ---

/**
 * Memanggil POST /ai/text-to-image
 * @param prompt Prompt dari user.
 * @param userId ID user yang sedang login (wajib oleh backend).
 */
export async function textToImage(prompt: string, userId: string): Promise<{ imageUrl: string }> {
    console.log(`Calling REAL textToImage API with prompt: ${prompt}`);
    const endpoint = `/api/text-to-image?apikey=${API_KEY}`;
    
    const responseData = await apiFetch<TextToImageResponse>(endpoint, {
        method: 'POST',
        body: JSON.stringify({ prompt, user_id: userId }),
    });

    return { imageUrl: responseData.image_url };
}

/**
 * Memanggil POST /ai/image-to-3d
 * @param imageUrl URL gambar yang akan diubah.
 * @param userId ID user yang sedang login (wajib oleh backend).
 */
export async function imageTo3d(imageUrl: string, userId: string): Promise<{ modelUrl: string }> {
    console.log(`Calling REAL imageTo3d API with imageUrl: ${imageUrl}`);
    const endpoint = `/api/image-to-3d?apikey=${API_KEY}`;
    
    const responseData = await apiFetch<ModelGenerationResponse>(endpoint, {
        method: 'POST',
        body: JSON.stringify({ image_url: imageUrl, user_id: userId, mode: 'full' }),
    });

    return { modelUrl: responseData.model_url };
}

/**
 * Memanggil POST /ai/text-to-3d (Full Pipeline)
 * @param prompt Prompt dari user.
 * @param userId ID user yang sedang login (wajib oleh backend).
 */
export async function textTo3d(prompt: string, userId: string): Promise<{ modelUrl: string }> {
    console.log(`Calling REAL textTo3d API with prompt: ${prompt}`);
    const endpoint = `/api/text-to-3d?apikey=${API_KEY}`;
    
    const responseData = await apiFetch<ModelGenerationResponse>(endpoint, {
        method: 'POST',
        body: JSON.stringify({ prompt, user_id: userId }),
    });

    return { modelUrl: responseData.model_url };
}

/**
 * Memanggil GET /ai/public-preview (tanpa API Key)
 */
export async function getPublicPreview(): Promise<ApiPublicPreviewItem[]> {
    console.log('Fetching REAL public preview...');
    const endpoint = '/api/public-preview';
    return apiFetch<ApiPublicPreviewItem[]>(endpoint);
}

/**
 * Memanggil GET /ai/stats
 */
export async function getStats(): Promise<ApiStats> {
    console.log('Fetching REAL AI stats...');
    const endpoint = `/api/stats?apikey=${API_KEY}`;
    return apiFetch<ApiStats>(endpoint);
}