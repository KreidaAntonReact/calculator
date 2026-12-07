import type { IOrder } from "../interfaces/order.ts";
import { calculateOrder } from "./calculate-order.ts";
import { validateOrder } from "./validate-order.ts";

export const printOrder = (order: IOrder): void => {
    const { name } = order;
    const errorMessage = validateOrder(order);

    if (!!errorMessage) {
        console.log(`Ошибка заказа «${name}»: ${errorMessage}`);
        return;
    }

    const { total, subtotal, delivery, urgency } = calculateOrder(order);

    console.log(`${name} | подытог: ${subtotal} | доставка: ${delivery} | срочность: ${urgency} | итого: ${total}`);
}
