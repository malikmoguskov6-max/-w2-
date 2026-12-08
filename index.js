// class User {
//     constructor(name , age) {
//         this.name = name
//         this.age = age
//     }
// }

// let user = new User("Иван", 26)
// let user2 = new User("Maga", 27)
// let user3 = new User("Alex", 25)
// console.log(user);
// console.log(user2);
// console.log(user3);


class Car {
    constructor(marka, model, year, color) {
        this.marka = marka;
        this.model = model;
        this.year = year;
        this.color = color;
    }

    getInfo() {
        return `Марка: ${this.marka}, Модель: ${this.model}, Год: ${this.year}, Цвет: ${this.color}`;
    }
}

let car1 = new Car("mersedes", "bens", 2001, "Blak");
let car2 = new Car("BMW", "M5", 2008, "red");
let car3 = new Car("Audi", "RS6", 2016, "green");
let car4 = new Car("lada", "granta", 2022, "blu");

console.log(car1.getInfo());
console.log(car2.getInfo());
console.log(car3.getInfo());
console.log(car4.getInfo());

