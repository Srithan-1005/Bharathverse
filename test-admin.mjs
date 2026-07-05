import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://qbtjixrndzcxcvhvgoju.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFidGppeHJuZHpjeGN2aHZnb2p1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ2NTEzOTYsImV4cCI6MjA4MDIyNzM5Nn0.KalaeAqA2q7C4W3nPZfTi1rO0uBMgLSOYEEH85iwOCE';
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function testAdmin() {
    console.log('Registering a new account...');
    
    const testEmail = `bharatverse_admin_123@gmail.com`;
    const testPassword = 'Password123!';

    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email: testEmail,
        password: testPassword,
        options: {
            data: { full_name: 'Super Admin', username: `superadmin_123` }
        }
    });

    if (signUpError && !signUpError.message.includes('User already registered')) {
        console.error('Sign up failed:', signUpError.message);
        return;
    } 

    console.log('Success creating user... logging in...');
    const { data: sessionData, error: sessionError } = await supabase.auth.signInWithPassword({
        email: testEmail,
        password: testPassword
    });

    if (sessionError || !sessionData.session) {
        console.log('Sign in failed:', sessionError?.message, sessionData);
        return;
    }

    const userId = sessionData.user.id;

    console.log('Attempting to elevate privileges to admin...');
    const { data: updateData, error: updateError } = await supabase
        .from('profiles')
        .update({ role: 'admin' })
        .eq('id', userId)
        .select();

    if (updateError) {
        console.error('Failed to update role. Did you run the SQL script?', updateError.message);
    } else {
        console.log('Successfully made the user an admin!', updateData);
        console.log(`\n\nSUCCESS! USE THESE CREDENTIALS:\nEmail: ${testEmail}\nPassword: ${testPassword}\n\n`);
    }
}

testAdmin();
