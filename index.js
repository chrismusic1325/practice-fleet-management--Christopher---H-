/*
Classes and Inheritance | Lesson 1
Practice: Fleet Management

Scenario:
You have been hired to help a logistics company build a system to manage its fleet of vehicles.

The system should be able to:

1. Create individual vehicles with properties like type, make, model, year, and mileage.
2. Add a method to update the mileage of a vehicle when it is used.
3. Add a method to display the details of the vehicle in a user-friendly format.
4. Instantiate multiple vehicles from the class and test your methods.

Tasks

1. Define the Vehicle Class
   - Constructor should include properties:
     type
     make
     model
     year
     mileage
   - Use default value for mileage (e.g. 0)

2. Add Methods
   - drive(distance)
     Increases vehicle mileage by the given distance.
   - getDetails()
     Returns a formatted string describing the vehicle.

3. Create and Use Vehicle Objects
   - Instantiate at least three vehicle objects.
   - Use drive() to simulate trips and update mileage.
   - Use getDetails() to print updated information.
*/


// Vehicle Class Solution

class Vehicle {
  constructor(type, make, model, year, mileage = 0) {
    this.type = type;
    this.make = make;
    this.model = model;
    this.year = year;
    this.mileage = mileage;
  }

  // Updates mileage after a trip
  drive(distance) {
    this.mileage += distance;
  }

  // Displays vehicle details
  getDetails() {
    return `${this.year} ${this.make} ${this.model} (${this.type}) - Mileage: ${this.mileage} miles`;
  }
}


// Create Vehicle Objects

const car1 = new Vehicle("Car", "Nissan", "Altima", 2022, 7000);
const car2 = new Vehicle("Car", "Hyundai", "Elantra", 2020, 15000);
const truck = new Vehicle("Truck", "Ford", "F-150", 2018, 47000);
const motorcycle = new Vehicle("Motorcycle", "Honda", "CBR500R", 2022, 3000);


// Simulate Trips

car1.drive(100);
car2.drive(200);
truck.drive(140);
motorcycle.drive(70);


// Display Updated Vehicle Information

console.log(car1.getDetails());
console.log(car2.getDetails());
console.log(truck.getDetails());
console.log(motorcycle.getDetails());

const vehicles = [car1, car2, truck, motorcycle];

vehicles.forEach(v => {

  console.log(v.getDetails());

});