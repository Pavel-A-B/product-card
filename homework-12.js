class Tool {
  constructor(type, brand, model, cost) {
    this.type = type;
    this.brand = brand;
    this.model = model;
    this.cost = cost;
  }

  toolInfo() {
    console.log(
      `${this.type}  ${this.model} от компании ${this.brand}, стоимостью ${this.cost} рублей.`,
    );
  }
}

class ElToll extends Tool {
  constructor(type, brand, model, cost, battery) {
    super(type, brand, model, cost);
    this.battery = battery;
  }

  elToolInfo() {
    console.log(
      `${this.type} ${this.model} от компании ${this.brand}, ёмкостью ${this.battery}mAh, стоимость ${this.cost} рублей.`,
    );
  }
}

const drill = new Tool("Дрель", "Bosh", "K20", 10000);
drill.toolInfo();

const elDrill = new ElToll("Дрель", "Bosh", "E20", 15000, "48000");
elDrill.elToolInfo();
