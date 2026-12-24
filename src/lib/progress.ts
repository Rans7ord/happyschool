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
  const { error } = await getSupabase()
    .from("attempts")
    .update({ completed_at: new Date().toISOString() })
    .eq("id", attemptId);
  if (error) throw new Error(error.message);
}
