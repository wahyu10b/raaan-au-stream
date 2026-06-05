window.RAAAN_PLATFORM_CONFIG = Object.freeze({
  version: '1.0.0.0.14',
  storageMode: 'supabase',
  registerEnabled: false,
  supabaseUrl: window.__RAAAN_SUPABASE_URL__ || '',
  supabaseAnonKey: window.__RAAAN_SUPABASE_ANON_KEY__ || '',
  storageBucket: 'raaan-au-assets',
  imageCompression: {
    enabled: true,
    scale: 0.5,
    quality: 0.82,
    preferredMimeType: 'image/webp'
  },
  encryption: {
    enabled: true,
    mode: 'aes-gcm',
    keySource: 'user-passphrase',
    storage: 'encrypted_payload_only'
  },
  realtime: {
    enabled: true,
    table: 'au_projects',
    syncEvent: 'raaan:projects-changed'
  }
});
