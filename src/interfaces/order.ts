import type { TDeliveryMethod } from "./delivery-method";

export interface IOrder {
    name: string;
    price: number;
    method: TDeliveryMethod;
    isUrgent: boolean;
    count: number;
}
