import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function testAdmin() {
    console.log('Logging in and upgrading to admin...');
    const email = 'konthamsrithan@gmail.com'; 
    const password = 'yourpassword'; // Wait, I don't know it. Let's try signing up.

    const testEmail = 'newadmin99@gmail.com';
    const testPassword = 'Password123!';

    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email: testEmail,
        password: testPassword,
        options: {
            data: { full_name: 'Test Admin', username: 'newadmin99' }
        }
    });

    if (signUpError) {
        console.error('Sign up failed (Rate limit or Email verification?):', signUpError.message);
        // Let's see if we can just log in if we already created it earlier
        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
            email: testEmail,
            password: testPassword
        });
        if (signInError) {
            console.error('Sign in failed:', signInError.message);
            return;
        }
        console.log('Signed in successfully as:', signInData.user.id);
    } else {
        console.log('Signed up successfully as:', signUpData.user?.id);
    }

    const { data: sessionData } = await supabase.auth.getSession();
    const userId = sessionData.session?.user.id;

    if (!userId) {
        console.error('No valid user ID available.');
        return;
    }

    console.log('Attempting to elevate privileges to admin...');
    const { data: updateData, error: updateError } = await supabase
        .from('profiles')
        .update({ role: 'admin' })
        .eq('id', userId)
        .select();

    if (updateError) {
        console.error('Failed to update role:', updateError.message);
    } else {
        console.log('Successfully made the user an admin!', updateData);
    }
}

testAdmin();
