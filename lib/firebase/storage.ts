// lib/firebase/storage.ts
import { storage } from './config';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import logger from '../utils/logger';

export const MAX_FILE_SIZE_B = 20 * 1024 * 1024; // 20 MB

/**
 * Validates file size and mime types based on strict specifications
 */
export function validateStorageFile(file: File): { valid: boolean; error?: string } {
  if (file.size > MAX_FILE_SIZE_B) {
    return { valid: false, error: 'File size exceeds maximum permited size (20MB Limit).' };
  }

  const disallowedExtensions = ['.exe', '.sh', '.bat', '.js'];
  const nameLower = file.name.toLowerCase();
  if (disallowedExtensions.some(ext => nameLower.endsWith(ext))) {
    return { valid: false, error: 'Executables and scripts (.exe, .sh, .bat) are strictly disallowed for agency security.' };
  }

  return { valid: true };
}

/**
 * Uploads a file inside Firebase Storage under the correct convention:
 * /projects/{projectId}/files/{fileId}_{originalName}
 */
export async function uploadProjectFile(
  projectId: string,
  fileId: string,
  file: File,
  onProgress?: (progress: number) => void
): Promise<string> {
  const filePath = `projects/${projectId}/files/${fileId}_${file.name}`;
  const fileRef = ref(storage, filePath);

  return new Promise((resolve, reject) => {
    const uploadTask = uploadBytesResumable(fileRef, file);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        if (onProgress) onProgress(progress);
      },
      (error) => {
        logger.error('storage', `Upload failed for path ${filePath}:`, error);
        reject(error);
      },
      async () => {
        try {
          const downloadUrl = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(downloadUrl);
        } catch (err) {
          reject(err);
        }
      }
    );
  });
}
