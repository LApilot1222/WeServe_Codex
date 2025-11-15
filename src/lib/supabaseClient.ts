import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://gxuoajirqmzowiinehlw.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd4dW9hamlycW16b3dpaW5laGx3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1MjI4NzAsImV4cCI6MjA3ODA5ODg3MH0.f5cNnoG6SFW1j97eY7518gD8BWhthjjIssfkrXT03tc";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
