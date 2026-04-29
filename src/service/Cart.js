async function addItem(userCart, item) {
  userCart.push(item);
}

async function deleteItem(userCart, name) {}

async function removeItem(userCart, index) {}

async function calculateTotal(userCart) {
  const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
  const resultNormalized = result.toString().replace(".", ",");
  console.log(`R$ ${resultNormalized}`);
}

export { addItem, calculateTotal, deleteItem, removeItem };
