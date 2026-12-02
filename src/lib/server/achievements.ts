import { env } from "$env/dynamic/private";

export function getAchievements(current: number | null, now = Date.now(), config: Record<string, string | undefined> = env) {
  return Array.from({ length: 5 }, (_, index) => {
    const number = index + 1;
    const prefix = `CONQUISTA_${number}_`;
    const mode = config[`${prefix}MODO`];
    const goal = Number(config[`${prefix}META`]);
    const date = config[`${prefix}DATA`] || "";
    const forced = config[`${prefix}LIBERACAO_MANUAL`] === "true";
    const validGoal = Number.isSafeInteger(goal) && goal > 0;
    const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
    const dateTime = dateMatch ? Date.parse(`${date}T00:00:00-03:00`) : NaN;
    const validDate = dateMatch && Number.isFinite(dateTime) &&
      new Date(dateTime - 3 * 60 * 60 * 1000).toISOString().slice(0, 10) === date;
    const unlocked = forced ||
      (mode === "meta" && validGoal && current !== null && current >= goal) ||
      (mode === "data" && !!validDate && now >= dateTime);

    if (!forced && ((mode === "meta" && !validGoal) || (mode === "data" && !validDate) || (mode !== "meta" && mode !== "data"))) {
      console.warn(`Configuração inválida para a conquista ${number}.`);
    }

    return {
      number,
      image: `/conquistas/conquista-${number}.png`,
      unlocked,
      mode: mode === "meta" || mode === "data" ? mode : null,
      goal: validGoal ? goal : null,
      date: validDate ? date : null,
    };
  });
}