import type { TDeliveryMethod } from "../interfaces/index.ts";

export const isPickupMethod = (method: TDeliveryMethod): method is "pickup" => {
    return method === "pickup";
}
