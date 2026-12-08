import { supabase } from './supabase.js';

// Course Catalog
export async function getCourses() {
  const { data, error } = await supabase
    .from('courses')
    .select('id, title, description, category, level, thumbnail_url')
    .eq('is_published', true)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

// S'inscrire à un cours
export async function enroll(courseId) {
  const { data: { user } } = await supabase.auth.getUser();
  const { error } = await supabase
    .from('enrollments')
    .insert({ user_id: user.id, course_id: courseId });
  if (error) throw error;
}

// My Learning
export async function getMyLearning() {
  const { data, error } = await supabase
    .from('enrollments')
    .select('progress, courses(id, title, thumbnail_url)');
  if (error) throw error;
  return data;
}

// Live Revision (sessions à venir)
export async function getUpcomingLive() {
  const { data, error } = await supabase
    .from('live_sessions')
    .select('*')
    .gte('starts_at', new Date().toISOString())
    .order('starts_at');
  if (error) throw error;
  return data;
}

// Enregistrer un score de quiz
export async function saveAttempt(quizId, score) {
  const { data: { user } } = await supabase.auth.getUser();
  const { error } = await supabase
    .from('quiz_attempts')
    .insert({ user_id: user.id, quiz_id: quizId, score });
  if (error) throw error;
}