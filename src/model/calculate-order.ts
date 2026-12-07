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

    const answer: ICalculateOrderResponse = {
        total: 0,
        subtotal: 0,
        delivery: 0,
        urgency: 0,
    };

    answer.subtotal = count * price;
    answer.delivery = isPickupMethod(method) ? 0 : 300;
    answer.urgency = isUrgent ? 500 : 0;

    answer.total = answer.subtotal + answer.delivery + answer.urgency;

    return answer;
}
