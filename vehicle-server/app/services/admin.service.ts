import { supabaseAdmin } from "../../lib/supabase";

export async function createCustomsOfficerUser(email: string, password: string, metadata: Record<string, any> = {}): Promise<any> {
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        phone: metadata.phoneNumber || null,
        user_metadata: metadata,
    });

    if (error) {
        console.error("Error creating customs officer user:", error);
        throw error;
    }

    return data;
}

export async function getCustomsOfficerUserById(userId: string): Promise<any> {
    const { data, error } = await supabaseAdmin.auth.admin.getUserById(userId);

    if (error) {
        console.error("Error fetching customs officer user by ID:", error);
        throw error;
    }

    return data;
}

export async function updateCustomsOfficerUser(userId: string, updates: Record<string, any>): Promise<any> {
    const { data, error } = await supabaseAdmin.auth.admin.updateUserById(userId, updates);

    if (error) {
        console.error("Error updating customs officer user:", error);
        throw error;
    }

    return data;
}

export async function getAllCustomsOfficersFromSupabase(): Promise<any[]> {
    const { data, error } = await supabaseAdmin.auth.admin.listUsers();
    if (error) {
        console.error("Error fetching all customs officers:", error);
        throw error;
    }
    return data.users || [];
}