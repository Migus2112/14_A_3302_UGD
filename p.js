class Coffee {
  constructor(name, size) {
    this.name = name;
    this.size = size;
    this.price = size === "small" ? 15000 : 22000;
  }

  describe() {
    return `Coffee ${this.name} (${this.size}) - Rp${this.price}`;
  }
}

class Tea {
  constructor(name, size) {
    this.name = name;
    this.size = size;
    this.price = size === "small" ? 12000 : 18000;
  }

  describe() {
    return `Tea ${this.name} (${this.size}) - Rp${this.price}`;
  }
}

class DrinkFactory {
  static createDrink(type, name, size) {
    if (size !== "small" && size !== "large") {
      throw new Error("Invalid size!");
    }

    const normalizedType = String(type).toLowerCase();
    if (normalizedType === "coffee") {
      return new Coffee(name, size);
    }
    if (normalizedType === "tea") {
      return new Tea(name, size);
    }

    throw new Error("Unknown drink type!");
  }
}

class OrderManager {
  constructor() {
    if (OrderManager.instance) {
      return OrderManager.instance;
    }
    this.orders = [];
    OrderManager.instance = this;
  }

  addOrder(drink) {
    this.orders.push(drink);
  }

  printReceipt() {
    const count = this.orders.length;
    const subtotal = this.orders.reduce((sum, item) => sum + item.price, 0);
    const discount = count >= 2 ? subtotal * 0.1 : 0;
    const total = subtotal - discount;

    for (const order of this.orders) {
      console.log(order.describe());
    }
    console.log(`Total pesanan: ${count}`);
    console.log(`Subtotal: Rp${subtotal}`);
    console.log(`Diskon (10%): Rp${discount}`);
    console.log(`Total bayar: Rp${total}`);
  }
}

const m1 = new OrderManager();
const m2 = new OrderManager();
console.log(`Singleton valid: ${m1 === m2}`);

m1.addOrder(DrinkFactory.createDrink("coffee", "Latte", "large"));
m2.addOrder(DrinkFactory.createDrink("TEA", "Lemon", "small"));

try {
  DrinkFactory.createDrink("juice", "Mango", "small");
} catch (err) {
  console.log(`Error: ${err.message}`);
}

try {
  DrinkFactory.createDrink("tea", "Lemon", "medium");
} catch (err) {
  console.log(`Error: ${err.message}`);
}

m1.printReceipt();