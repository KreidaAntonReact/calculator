import { orders } from "./mock/index.ts";
import { printOrder } from "./model/index.ts";

orders.forEach(printOrder);
