import type { IOrder } from "../interfaces/index.ts";

const errorMessages = {
    name: 'Название заказа не может быть пустым',
    price: 'Цена должна быть неотрицательным конечным числом',
    count: 'Количество должно быть целым числом больше 0',
}

export const validateOrder = (order: IOrder): string | null => {
    const { name, price, count } = order;

    const isNameValid = !!name.trim();
    const isPriceValid = Number.isFinite(price) && price >= 0;
    const isCountValid = Number.isInteger(count) && count > 0;

    if (!isNameValid) {
        return errorMessages.name;
    }

    if (!isPriceValid) {
        return errorMessages.price;
    }

    if (!isCountValid) {
        return errorMessages.count;
    }

    return null;
}
