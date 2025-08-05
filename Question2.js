let isWalking = true;
console.log(typeof isWalking);

let ages = [12, 15, 18];
delete ages[2];
console.log(ages);


class Car{
    constructor(name, sellingPrice){
        this.name = name;
        this.sellingPrice = sellingPrice;
    }
    AvailableCar(){
        console.log(`The ${this.name} is available for sell at ${this.sellingPrice}`);
    }
}

const car = new Car("Toyota", 100000);
console.log(car instanceof Car);