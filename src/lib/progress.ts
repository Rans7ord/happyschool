import { getSupabase } from "./supabase";

// Which child is playing, remembered for this browser tab only.
const KEY = "happyschool.childId";

export const setPlayingChild = (id: string) => sessionStorage.setItem(KEY, id);
export const clearPlayingChild = () => sessionStorage.removeItem(KEY);

// Returns null when nobody was handed the device, so nothing is saved.
export async function startAttempt(activity: string, version: number) {
  const childId = sessionStorage.getItem(KEY);
  if (!childId) return null;
  const { data, error } = await getSupabase()
    .from("attempts")
    .insert({ child_id: childId, activity, version })
    .select("id")
    .single();
  if (error) throw new Error(error.message);
  return data.id as string;
}

export async function saveAnswer(attemptId: string, questionIndex: number, response: number, isCorrect: boolean) {
  const { error } = await getSupabase()
    .from("answer_events")
    .insert({ attempt_id: attemptId, question_index: questionIndex, response, is_correct: isCorrect });
  if (error) throw new Error(error.message);
}

export async function finishAttempt(attemptId: string) {
  const supabase = getSupabase();
  const now = new Date().toISOString();
  const { data, error } = await supabase
    .from("attempts")
    .update({ completed_at: now })
    .eq("id", attemptId)
    .select("child_id")
    .single();
  if (error) throw new Error(error.message);

  // The first finished activity completes onboarding.
  const stage = await supabase
    .from("child_onboarding")
    .update({ stage: "completed", completed_at: now, updated_at: now })
    .eq("child_id", data.child_id)
    .eq("stage", "intro_complete");
  if (stage.error) throw new Error(stage.error.message);
}

// One star for each correct answer the playing child has saved.
export async function countStars() {
  const childId = sessionStorage.getItem(KEY);
  if (!childId) return null;
  const { count, error } = await getSupabase()
    .from("answer_events")
    .select("id, attempts!inner(child_id)", { count: "exact", head: true })
    .eq("attempts.child_id", childId)
    .eq("is_correct", true);
  if (error) throw new Error(error.message);
  return count ?? 0;
}

// The playing child's companion, or null if there is none yet.
export async function playingLook() {
  const childId = sessionStorage.getItem(KEY);
  if (!childId) return null;
  const { data, error } = await getSupabase()
    .from("children")
    .select("character_config")
    .eq("id", childId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data?.character_config?.bodyColor ? data.character_config : null;
}
