import { normalizePublicMenu } from "@/features/public-menu/mappers/public-menu-mapper";
import { assertRawMenuRestaurant } from "@/features/public-menu/validation/public-menu-schema";
import type { PublicMenuViewModel } from "@/features/public-menu/types/public-menu";

export function normalizePublicMenuPayload(payload: unknown): PublicMenuViewModel {
  if (payload === null) {
    return normalizePublicMenu(null);
  }

  assertRawMenuRestaurant(payload);
  return normalizePublicMenu(payload);
}
