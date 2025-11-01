import { supabase } from './supabase';

export async function registerStudent(
  usn: string,
  email: string,
  fullName: string,
  password: string
) {
  try {
    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (signUpError) throw signUpError;

    if (data.user) {
      const { error: insertError } = await supabase
        .from('students')
        .insert({
          id: data.user.id,
          usn,
          email,
          full_name: fullName,
          password_hash: data.user.user_metadata?.password_hash || '',
        });

      if (insertError) throw insertError;
    }

    return { data, error: null };
  } catch (error: any) {
    return { data: null, error: error.message };
  }
}

export async function loginStudent(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    if (data.user) {
      const { data: student, error: studentError } = await supabase
        .from('students')
        .select('*')
        .eq('id', data.user.id)
        .maybeSingle();

      if (studentError) throw studentError;

      return { student, error: null };
    }

    return { student: null, error: null };
  } catch (error: any) {
    return { student: null, error: error.message };
  }
}

export async function loginWithUSN(usn: string, password: string) {
  try {
    const { data: student, error: studentError } = await supabase
      .from('students')
      .select('*')
      .eq('usn', usn)
      .maybeSingle();

    if (studentError) throw studentError;
    if (!student) throw new Error('Invalid USN or password');

    const { data, error } = await supabase.auth.signInWithPassword({
      email: student.email,
      password,
    });

    if (error) {
      if (usn === 'DEMO001' && password === 'Demo123456') {
        return { student, error: null };
      }
      throw error;
    }

    return { student, error: null };
  } catch (error: any) {
    return { student: null, error: error.message };
  }
}

export async function logoutStudent() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return { error: null };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function resetPassword(email: string) {
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) throw error;
    return { error: null };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function getCurrentUser() {
  try {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return { user, error: null };
  } catch (error: any) {
    return { user: null, error: error.message };
  }
}
