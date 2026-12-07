import type { IOrder } from "../interfaces/order";
import { calculateOrder } from "./calculate-order";

export const printOrder = (order: IOrder): void => {
    const { name } = order;
    const { total, subtotal, delivery, urgency } = calculateOrder(order);

    console.log(`${name} | подытог: ${subtotal} | доставка: ${delivery} | срочность: ${urgency} | итого: ${total}`);
}
