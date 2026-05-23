// Vehicle Class
class Vehicle {
    constructor(type, make, model, year, mileage = 0) {
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage;
    }

    drive(distance) {
        this.mileage += distance;
        console.log(`${this.make} ${this.model} drove ${distance} miles.`);
    }

    getDetails() {
        return `
Type: ${this.type}
Make: ${this.make}
Model: ${this.model}
Year: ${this.year}
Mileage: ${this.mileage} miles
`;
    }
}

const car = new Vehicle("Car", "Toyota", "Camry", 2020, 15000);
const truck = new Vehicle("Truck", "Ford", "F-150", 2019, 30000);
const motorcycle = new Vehicle("Motorcycle", "Honda", "CBR500R", 2022);

car.drive(120);
truck.drive(250);
motorcycle.drive(75);

console.log(car.getDetails());
console.log(truck.getDetails());
console.log(motorcycle.getDetails());
