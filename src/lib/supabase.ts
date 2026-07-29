import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

// Les clés viennent du fichier .env (variables EXPO_PUBLIC_* lues par Expo).
// La clé "anon" est publique par conception : côté serveur, ce sont les
// policies (RLS) qui contrôlent ce qu'elle a le droit de faire.
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  // Pas d'authentification dans ce TD : inutile de persister une session
  auth: { persistSession: false, autoRefreshToken: false },
});
