class Drink {
  #temp;

  constructor(name, size, price, temp) {
    this.name = name;
    this.size = size;
    this.price = price;
    this.temp = temp;
  }

  getInfo(components) {
    return {
      name: this.name,
      size: this.size,
      price: this.price,
      temp: this.temp,
      components: components,
    };
  }

  getTemp() {
    return this.temp;
  }

  setTemp(temp) {
    this.temp = temp;
    return this.temp;
  }

  #prepareDrink(temp) {
    return `при температуре ${this.setTemp(temp)}°C`;
  }

  serveDrink(components, temp = this.temp) {
    return `
      ${this.name} готов с
      ${components.join(", ")} ${this.#prepareDrink(temp)}`;
  }
}

class Cacao extends Drink {
  constructor(name, size, price, temp, cocoaBrew, syrup) {
    super(name, size, price, temp);
    this.cocoaBrew = cocoaBrew;
    this.syrup = syrup;
  }

  getInfo() {
    return super.getInfo([this.cocoaBrew, this.syrup]);
  }

  serveDrink() {
    return super.serveDrink([this.cocoaBrew, this.syrup]);
  }
}

class Tea extends Drink {
  constructor(name, size, price, temp, teaBrew, milk, syrup) {
    super(name, size, price, temp);
    this.teaBrew = teaBrew;
    this.milk = milk;
    this.syrup = syrup;
  }

  getInfo() {
    return super.getInfo([this.teaBrew, this.milk, this.syrup]);
  }

  serveDrink() {
    return super.serveDrink([this.teaBrew, this.milk, this.syrup]);
  }
}
class Coffee extends Drink {
  constructor(name, size, price, temp, coffeeBrew, milk, syrup) {
    super(name, size, price, temp);
    this.coffeeBrew = coffeeBrew;
    this.milk = milk;
    this.syrup = syrup;
  }

  getInfo() {
    return super.getInfo([this.coffeeBrew, this.milk, this.syrup]);
  }

  serveDrink() {
    return super.serveDrink([this.coffeeBrew, this.milk, this.syrup]);
  }
}

const late = new Cacao(
  "Late",
  "small",
  "100 рублей",
  30,
  "какао",
  "клубничный сироп",
);

const coffee = new Coffee(
  "Coffee",
  "small",
  "120 рублей",
  35,
  "кофе",
  "молоко",
  "ванильный сироп",
);

const blackTea = new Tea(
  "BlackTea",
  "small",
  "70 рублей",
  40,
  "чёрный чай",
  "молоко",
  "корица",
);

console.log(late.getInfo());
console.log(coffee.getInfo());
console.log(blackTea.getInfo());
console.log(late.serveDrink());
console.log(coffee.serveDrink());
console.log(blackTea.serveDrink());

class Cafe {
  constructor(cafe, location) {
    this.cafe = cafe;
    this.location = location;
  }

  getInfo() {
    return { cafe: this.cafe, location: this.location };
  }

  orderDrink(drink, components, temp = drink.getTemp()) {
    
    return drink.serveDrink(components, temp);
  }
}

const cafe = new Cafe("Солнце", "ул. Ленина24");

console.log(cafe.getInfo());
console.log(cafe.orderDrink(blackTea));
console.log(cafe.orderDrink(late));
console.log(cafe.orderDrink(coffee));

