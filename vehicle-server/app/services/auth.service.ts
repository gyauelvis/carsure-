import { supabase } from "../../lib/supabase";

export async function signInUser(email: string, password: string): Promise<any> {
    console.log("Signing in user with email:", email);
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) {
        console.error("Error signing in user:", error);
        console.error("Error signing in:", error);
        throw error;
    }
    
    return {
        user: data.user,
        session: data.session
    }
}

export async function signOut(): Promise<void> {
    const { error } = await supabase.auth.signOut();

    if (error) {
        console.error("Error signing out:", error);
        throw error;
    }
}

export async function getCurrentUser(): Promise<any> {
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error) {
        console.error("Error fetching current user:", error);
        throw error;
    }

    return user;
}

export async function resetPassword(email: string): Promise<void> {
    const { error } = await supabase.auth.resetPasswordForEmail(email);

    if (error) {
        console.error("Error resetting password:", error);
        throw error;
    }
}

export async function updateUserMetadata(metadata: Record<string, any>): Promise<any> {
    const { data, error } = await supabase.auth.updateUser({
        data: metadata,
    });

    if (error) {
        console.error("Error updating user metadata:", error);
        throw error;
    }

    return data;
}

export async function getUserById(userId: string): Promise<any> {
    const { data, error } = await supabase.auth.getUser(userId);

    if (error) {
        console.error("Error fetching user by ID:", error);
        throw error;
    }

    return data;
}

export async function getUserFromToken(token: string): Promise<any> {
    return await supabase.auth.getUser(token);
}
