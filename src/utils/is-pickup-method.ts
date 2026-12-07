import type { TDeliveryMethod } from "../interfaces/index";

export const isPickupMethod = (method: TDeliveryMethod): method is "pickup" => {
    return method === "pickup";
}
