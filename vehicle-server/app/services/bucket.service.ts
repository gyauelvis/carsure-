// services/bucket.service.ts
import { createClient, SupabaseClient } from '@supabase/supabase-js';

export interface AuthenticatedUser {
    id: string;
    email?: string;
    [key: string]: any;
}

export interface UploadResult {
    data: any;
    url: string;
    filePath: string;
}

export class BucketService {
    private supabase: SupabaseClient;

    constructor() {
        // Initialize Supabase client
        const supabaseUrl = process.env.SUPABASE_URL!;
        const supabaseKey = process.env.SUPABASE_ANON_KEY!;

        if (!supabaseUrl || !supabaseKey) {
            throw new Error('Missing Supabase environment variables');
        }

        this.supabase = createClient(supabaseUrl, supabaseKey);
    }

    /**
     * Set user session from JWT token
     * @param token - JWT token from Authorization header
     */
    async setUserSession(token: string): Promise<void> {
        const { data, error } = await this.supabase.auth.getUser(token);

        if (error || !data.user) {
            throw new Error('Invalid authentication token');
        }

        // Set the session for this client instance
        await this.supabase.auth.setSession({
            access_token: token,
            refresh_token: '', // Not needed for this operation
        });
    }

    /**
     * Validates user authentication
     * @param token - JWT token from Authorization header
     * @returns Promise<AuthenticatedUser>
     */
    private async validateAuthentication(token?: string): Promise<AuthenticatedUser> {
        if (!token) {
            throw new Error('Authentication token is required');
        }

        const { data: { user }, error } = await this.supabase.auth.getUser(token);

        if (error) {
            throw new Error(`Authentication validation failed: ${error.message}`);
        }

        if (!user) {
            throw new Error('User not authenticated. Please sign in to upload files.');
        }

        return user;
    }

    /**
     * Creates a new storage bucket
     * @param bucketName - Name of the bucket to create
     * @param token - JWT token from Authorization header
     * @returns Promise<any>
     */
    async createBucket(bucketName: string, token?: string): Promise<any> {
        await this.validateAuthentication(token);

        const { data, error } = await this.supabase.storage.createBucket(bucketName);

        if (error) {
            console.error(`Error creating bucket ${bucketName}:`, error);
            throw new Error(`Failed to create bucket: ${error.message}`);
        }

        return data;
    }

    /**
     * Deletes a storage bucket
     * @param bucketName - Name of the bucket to delete
     * @param token - JWT token from Authorization header
     * @returns Promise<any>
     */
    async deleteBucket(bucketName: string, token?: string): Promise<any> {
        await this.validateAuthentication(token);

        const { data, error } = await this.supabase.storage.deleteBucket(bucketName);

        if (error) {
            console.error(`Error deleting bucket ${bucketName}:`, error);
            throw new Error(`Failed to delete bucket: ${error.message}`);
        }

        return data;
    }

    /**
     * Uploads a file to the specified bucket
     * @param bucketName - Name of the bucket
     * @param file - File buffer or File object
     * @param vin - Vehicle identification number
     * @param token - JWT token from Authorization header
     * @returns Promise<UploadResult>
     */
    async uploadFile(bucketName: string, file: Buffer | File, vin: string, token?: string): Promise<UploadResult> {
        const user = await this.validateAuthentication(token);

        // Create a unique file path
        const timestamp = Date.now();
        const fileName = file instanceof File ? file.name : `file_${timestamp}`;
        const filePath = `${vin}_${timestamp}_${fileName}`;

        console.log(`Uploading file: ${fileName} to bucket: ${bucketName} for VIN: ${vin}`);

        console.log(`User ${user.email} uploading file: ${fileName} to bucket: ${bucketName}`);

        const { data, error } = await this.supabase.storage
            .from(bucketName)
            .upload(filePath, file);

        if (error) {
            console.error(`Error uploading file ${fileName}:`, error);
            throw new Error(`Failed to upload file: ${error.message}`);
        }

        // Get the public URL
        const url = await this.getFileUrl(bucketName, filePath);

        return {
            data,
            url,
            filePath
        };
    }

    /**
     * Gets the public URL for a file
     * @param bucketName - Name of the bucket
     * @param filePath - Path to the file
     * @returns Promise<string>
     */
    async getFileUrl(bucketName: string, filePath: string): Promise<string> {
        const { data } = this.supabase.storage
            .from(bucketName)
            .getPublicUrl(filePath);

        if (!data?.publicUrl) {
            throw new Error(`Failed to get public URL for file: ${filePath}`);
        }

        return data.publicUrl;
    }

    /**
     * Uploads multiple files to the specified bucket
     * @param bucketName - Name of the bucket
     * @param files - Array of files to upload
     * @param vin - Vehicle identification number
     * @param token - JWT token from Authorization header
     * @returns Promise<UploadResult[]>
     */
    async uploadMultipleFiles(bucketName: string, files: (Buffer | File)[], vin: string, token?: string): Promise<UploadResult[]> {
        const user = await this.validateAuthentication(token);

        console.log(`User ${user.email} uploading ${files.length} files to bucket: ${bucketName}`);

        const uploadPromises = files.map(file => this.uploadFile(bucketName, file, vin, token));

        try {
            return await Promise.all(uploadPromises);
        } catch (error) {
            console.error('Error uploading multiple files:', error);
            throw new Error(`Failed to upload multiple files: ${error}`);
        }
    }

    /**
     * Deletes a file from the bucket
     * @param bucketName - Name of the bucket
     * @param filePath - Path to the file to delete
     * @param token - JWT token from Authorization header
     * @returns Promise<any>
     */
    async deleteFile(bucketName: string, filePath: string, token?: string): Promise<any> {
        await this.validateAuthentication(token);

        const { data, error } = await this.supabase.storage
            .from(bucketName)
            .remove([filePath]);

        if (error) {
            console.error(`Error deleting file ${filePath}:`, error);
            throw new Error(`Failed to delete file: ${error.message}`);
        }

        return data;
    }

    /**
     * Lists files in a bucket
     * @param bucketName - Name of the bucket
     * @param folderPath - Optional folder path to list files from
     * @param token - JWT token from Authorization header
     * @returns Promise<any[]>
     */
    async listFiles(bucketName: string, folderPath?: string, token?: string): Promise<any[]> {
        await this.validateAuthentication(token);

        const { data, error } = await this.supabase.storage
            .from(bucketName)
            .list(folderPath);

        if (error) {
            console.error(`Error listing files in bucket ${bucketName}:`, error);
            throw new Error(`Failed to list files: ${error.message}`);
        }

        return data || [];
    }
}