type StudyTimerSession = {
  scheduled_at?: string | null;
  created_at?: string | null;
  duration_minutes?: number | null;
};

// Remaining study seconds for a session, anchored to its scheduled start and
// using its real duration. Full duration before it starts, 0 once it ends.
export const computeStudyRemaining = (
  session: StudyTimerSession,
  now: number
): number => {
  const anchor = session.scheduled_at || session.created_at;
  const start = anchor ? new Date(anchor).getTime() : now;
  const durationSeconds = (session.duration_minutes || 60) * 60;
  const elapsed = Math.floor((now - start) / 1000);
  return Math.max(0, Math.min(durationSeconds, durationSeconds - elapsed));
};
