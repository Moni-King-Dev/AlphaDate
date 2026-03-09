import { createClient } from 'npm:@supabase/supabase-js@2.57.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface UserProfile {
  id?: string;
  name: string;
  age: number;
  gender: string;
  location: string;
  interests: string[];
  profile_picture?: string;
  bio?: string;
}

interface MatchResult {
  user: UserProfile;
  compatibilityScore: number;
}

function calculateCompatibility(user1: UserProfile, user2: UserProfile): number {
  let score = 0;
  
  const sharedInterests = user1.interests.filter(interest => 
    user2.interests.includes(interest)
  ).length;
  
  const interestScore = (sharedInterests / Math.max(user1.interests.length, user2.interests.length)) * 50;
  score += interestScore;
  
  const ageDiff = Math.abs(user1.age - user2.age);
  let ageScore = 0;
  if (ageDiff <= 2) ageScore = 30;
  else if (ageDiff <= 5) ageScore = 20;
  else if (ageDiff <= 10) ageScore = 10;
  else ageScore = 5;
  score += ageScore;
  
  if (user1.gender !== user2.gender && user1.gender !== 'other' && user2.gender !== 'other') {
    score += 20;
  }
  
  return Math.min(Math.round(score), 100);
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    if (req.method === 'POST') {
      const userProfile: UserProfile = await req.json();

      let userId = userProfile.id;
      if (!userId) {
        const { data: newUser, error: insertError } = await supabase
          .from('users')
          .insert({
            name: userProfile.name,
            age: userProfile.age,
            gender: userProfile.gender,
            location: userProfile.location,
            interests: userProfile.interests,
            profile_picture: userProfile.profile_picture || '',
            bio: userProfile.bio || '',
            is_sample: false,
          })
          .select()
          .single();

        if (insertError) throw insertError;
        userId = newUser.id;
      }

      const { data: candidates, error: fetchError } = await supabase
        .from('users')
        .select('*')
        .neq('id', userId);

      if (fetchError) throw fetchError;

      if (!candidates || candidates.length === 0) {
        return new Response(
          JSON.stringify({ error: 'No potential matches found' }),
          {
            status: 404,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          }
        );
      }

      let bestMatch: MatchResult | null = null;
      let highestScore = 0;

      for (const candidate of candidates) {
        const score = calculateCompatibility(userProfile, candidate);
        if (score > highestScore) {
          highestScore = score;
          bestMatch = {
            user: candidate,
            compatibilityScore: score,
          };
        }
      }

      if (bestMatch) {
        await supabase.from('matches').insert({
          user_id: userId,
          matched_user_id: bestMatch.user.id,
          compatibility_score: bestMatch.compatibilityScore,
        });

        return new Response(
          JSON.stringify(bestMatch),
          {
            status: 200,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          }
        );
      }

      return new Response(
        JSON.stringify({ error: 'No suitable match found' }),
        {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      {
        status: 405,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});