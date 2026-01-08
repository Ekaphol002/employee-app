import {createClient} from '@supabase/supabase-js';

const supabaseUrl = 'https://jteihyrkiwcubwzmvddb.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp0ZWloeXJraXdjdWJ3em12ZGRiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc3OTIwNDQsImV4cCI6MjA4MzM2ODA0NH0.aGjs99Bia-_cB5zcCq8ONKQ0YklpB1vlDKd0TeJlcNY';

export const supabase = createClient(supabaseUrl, supabaseKey);