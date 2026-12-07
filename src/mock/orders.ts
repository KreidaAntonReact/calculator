import { IOrder } from "../interfaces/order";

export const orders: IOrder[] = [
    {
        name: 'Sticker pack',
        price: 250,
        isUrgent: false,
        method: 'pickup',
        count: 4,
    },
    {
        name: 'T-shirt',
        price: 1200,
        isUrgent: true,
        method: 'courier',
        count: 2,
    }
];
