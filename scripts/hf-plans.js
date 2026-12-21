async function hfReadPlans(client,athleteId){
  const { data: plans, error: plansError } = await client
    .from('training_plans')
    .select('id,athlete_id,name,objective,training_phase,start_date,end_date,status,published_at,approved_at,notes')
    .eq('athlete_id', athleteId)
    .eq('status', 'active')
    .not('published_at', 'is', null)
    .order('start_date', { ascending: false });
  if (plansError) throw plansError;
  const publishedPlans = plans || [];
  if (!publishedPlans.length) return [];
  const planIds = publishedPlans.map(plan => plan.id);
  const [weeksResult, sessionsResult] = await Promise.all([
    client.from('training_plan_weeks').select('*').in('plan_id', planIds).order('week_number'),
    client.from('training_plan_sessions').select('*').in('plan_id', planIds).order('week_number').order('day_number').order('session_order')
  ]);
  if (weeksResult.error) throw weeksResult.error;
  if (sessionsResult.error) throw sessionsResult.error;
  const sessions = sessionsResult.data || [];
  const sessionIds = sessions.map(session => session.id);
  let items = [];
  if (sessionIds.length) {
    const itemsResult = await client.from("training_plan_items").select("*").in("plan_session_id", sessionIds).order("sequence_number");
    if (itemsResult.error) throw itemsResult.error;
    items = itemsResult.data || [];
  }
  const itemIds = items.map(item => item.id);
  let blocks = [];
  if (itemIds.length) {
    const blocksResult = await client.from("training_plan_item_blocks").select("*").in("plan_item_id", itemIds).order("sequence_number");
    if (blocksResult.error) throw blocksResult.error;
    blocks = blocksResult.data || [];
  }
  const weeks = weeksResult.data || [];
  const weekMap = new Map(weeks.map(week => [String(week.plan_id)+":"+String(week.week_number), week]));
  for (const session of sessions) {
    const key = String(session.plan_id)+":"+String(session.week_number);
    if (!weekMap.has(key)) weekMap.set(key, { plan_id: session.plan_id, week_number: Number(session.week_number)||1, period: "preparatorio", notes: "" });
  }
  const effectiveWeeks = [...weekMap.values()];
  return publishedPlans.map(plan => ({
    ...plan,
    weeks: effectiveWeeks.filter(week => week.plan_id === plan.id).sort((a,b) => Number(a.week_number)-Number(b.week_number)).map(week => ({
      ...week,
      sessions: sessions.filter(session => session.plan_id === plan.id && Number(session.week_number) === Number(week.week_number))
        .sort((a,b) => Number(a.day_number)-Number(b.day_number) || Number(a.session_order)-Number(b.session_order))
        .map(session => ({
          ...session,
          exercises: items.filter(item => item.plan_session_id === session.id).sort((a,b) => Number(a.sequence_number)-Number(b.sequence_number)).map(item => ({
            ...item,
            blocks: blocks.filter(block => block.plan_item_id === item.id).sort((a,b) => Number(a.sequence_number)-Number(b.sequence_number))
          }))
        }))
    }))
  }));
}
