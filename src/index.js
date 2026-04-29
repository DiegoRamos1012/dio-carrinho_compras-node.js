import createItem from "./service/Item.js";
import * as cartService from "./service/cart.js";

const myCart = [];

const item1 = await createItem("Hotwheels Ferrari", 20.99, 1);
const item2 = await createItem("Hotwheels Lamborghini", 39.99, 3);

await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

console.log("Valor total do seu carrinho: ")
await cartService.calculateTotal(myCart);