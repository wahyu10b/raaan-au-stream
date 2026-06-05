import { encryptJson, decryptJson } from './crypto-aes-gcm.js';
import { compressImageFile } from './image-compression.js';

export class RaaanSupabaseStorageAdapter {
  constructor(client, options = {}) {
    this.client = client;
    this.bucket = options.bucket || 'raaan-au-assets';
    this.projectTable = options.projectTable || 'au_projects';
    this.assetTable = options.assetTable || 'au_assets';
    this.passphraseProvider = options.passphraseProvider || (() => window.prompt('Masukkan kunci enkripsi AU'));
    this.imageCompression = {
      enabled: true,
      scale: 0.5,
      quality: 0.82,
      ...(options.imageCompression || {})
    };
  }

  async currentUser() {
    const { data, error } = await this.client.auth.getUser();
    if (error) throw error;
    return data.user;
  }

  async listProjects() {
    const { data, error } = await this.client
      .from(this.projectTable)
      .select('*')
      .order('updated_at', { ascending: false });
    if (error) throw error;
    return data || [];
  }

  async saveProject(project) {
    const user = await this.currentUser();
    if (!user) throw new Error('Login Supabase diperlukan.');
    const passphrase = await this.passphraseProvider();
    const encrypted = await encryptJson(project, passphrase);
    const metadata = project.meta || {};
    const payload = {
      owner_id: user.id,
      slug: project.id || project.storyId || null,
      title: metadata.title || project.title || 'Tanpa Judul',
      description: metadata.description || project.description || '',
      status: metadata.status || 'ongoing',
      visibility: metadata.visibility || 'private',
      cover_url: metadata.cover || project.cover || '',
      metadata,
      ...encrypted,
      content_hash: await this.hashProject(project)
    };
    const { data, error } = await this.client
      .from(this.projectTable)
      .upsert(payload, { onConflict: 'slug' })
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async loadProject(row) {
    if (!row.payload_ciphertext) return row.metadata || row.data_json || row;
    const passphrase = await this.passphraseProvider();
    return decryptJson(row, passphrase);
  }

  async uploadImage(file, options = {}) {
    const user = await this.currentUser();
    if (!user) throw new Error('Login Supabase diperlukan.');
    const compressed = await compressImageFile(file, this.imageCompression);
    const safeName = (compressed.file?.name || file.name || 'image.webp').replace(/[^a-zA-Z0-9._-]/g, '_');
    const projectId = options.projectId || 'global';
    const folder = options.folder || 'images';
    const path = `${user.id}/${projectId}/${folder}/${Date.now()}_${safeName}`;
    const { data, error } = await this.client.storage
      .from(this.bucket)
      .upload(path, compressed.file || compressed.blob || file, {
        cacheControl: '31536000',
        upsert: false,
        contentType: compressed.mimeType || file.type || 'image/webp'
      });
    if (error) throw error;
    const { data: publicData } = this.client.storage.from(this.bucket).getPublicUrl(data.path);
    const publicUrl = publicData.publicUrl;
    await this.client.from(this.assetTable).insert({
      owner_id: user.id,
      project_id: options.projectUuid || null,
      bucket: this.bucket,
      path: data.path,
      public_url: publicUrl,
      mime_type: compressed.mimeType || file.type || '',
      size_bytes: compressed.compressedBytes || file.size || 0
    });
    return { publicUrl, path: data.path, compressed };
  }

  subscribeAuthorProjects(ownerId, callback) {
    return this.client
      .channel('raaan-au-projects-' + ownerId)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: this.projectTable,
        filter: 'owner_id=eq.' + ownerId
      }, callback)
      .subscribe();
  }

  async hashProject(project) {
    const encoded = new TextEncoder().encode(JSON.stringify(project));
    const digest = await crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
}
