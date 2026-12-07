import type { IOrder } from "../interfaces/index.ts";
import { isPickupMethod } from "../utils/is-pickup-method.ts";

interface ICalculateOrderResponse {
    total: number;
    subtotal: number;
    delivery: number;
    urgency: number;
}

export const calculateOrder = (order: IOrder): ICalculateOrderResponse => {
    const { price, count, isUrgent, method } = order;

    const subtotal = price * count;
    const delivery = isPickupMethod(method) ? 0 : 300;
    const urgency = isUrgent ? 500 : 0;

    return {
        subtotal,
        delivery,
        urgency,
        total: subtotal + delivery + urgency
    }
}
