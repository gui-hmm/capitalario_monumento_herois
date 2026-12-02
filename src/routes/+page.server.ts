import {
  getCurrentCounter,
  incrementCurrentCounter,
} from "$lib/database/upstash";
import { getAchievements } from "$lib/server/achievements";
import { fail } from "@sveltejs/kit";
import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async () => {
  let current: number | null = null;
  try {
    current = await getCurrentCounter();
  } catch (error) {
    console.error("Erro ao carregar o contador:", error);
  }

  return { current, achievements: getAchievements(current) };
};

export const actions: Actions = {
  counter: async ({ request }) => {
    const data = await request.formData();
    const increment = data.get("increment");
    const incrementBy = typeof increment === "string" && /^\d+$/.test(increment) ? Number(increment) : NaN;
    if (!Number.isSafeInteger(incrementBy) || incrementBy < 1 || incrementBy > 50) {
      return fail(400, { message: "Escolha entre 1 e 50 confios." });
    }

    try {
      await incrementCurrentCounter(incrementBy);
      return { success: true };
    } catch (error) {
      console.error("Erro ao registrar confios:", error);
      return fail(503, { message: "Não foi possível confirmar o registro. Recarregue a página e confira o total antes de tentar novamente." });
    }
  },
};
