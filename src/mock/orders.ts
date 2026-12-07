import type { IOrder } from "../interfaces/index.ts";

export const orders: IOrder[] = [
    {
        name: 'Набор стикеров',
        price: 250,
        isUrgent: false,
        method: 'pickup',
        count: 4,
    },
    {
        name: 'Футболка',
        price: 1200,
        isUrgent: true,
        method: 'courier',
        count: 2,
    },
    {
        name: 'Значок',
        price: 150,
        isUrgent: false,
        method: 'pickup',
        count: 0,
    },
    {
        name: 'Плакат',
        price: -100,
        isUrgent: false,
        method: 'courier',
        count: 1,
    }
];
