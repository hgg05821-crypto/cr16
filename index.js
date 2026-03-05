// Задача 1
class Figure {
    getArea() {
        throw new Error("Method getArea() must be implemented");
    }
}

class Circle extends Figure {
    constructor(radius) {
        super();
        this.radius = radius;
    }

    getArea() {
        return Math.PI * this.radius ** 2;
    }
}
const circle = new Circle(5);
console.log(`Площадь круга: ${circle.getArea()}`);

// Задача 2
class Transport {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }
}

class Car extends Transport {
    constructor(brand, year, doors) {
        super(brand, year);
        this.doors = doors; 
    }
}

class Bike extends Transport {
    constructor(brand, year, type) {
        super(brand, year);
        this.type = type;
    }
}
const car = new Car('Toyota', 2020, 4);
console.log(`Car: ${car.brand}, ${car.year}, doors: ${car.doors}`);

const bike = new Bike('Yamaha', 2018, 'Sport');
console.log(`Bike: ${bike.brand}, ${bike.year}, type: ${bike.type}`);

// Задача 3
class Employee {
    constructor(name) {
        this.name = name;
    }

    calculateSalary() {
        throw new Error("Method calculateSalary() must be implemented");
    }
}

class Manager extends Employee {
    constructor(name, baseSalary, bonus) {
        super(name);
        this.baseSalary = baseSalary;
        this.bonus = bonus;
    }

    calculateSalary() {
        return this.baseSalary + this.bonus;
    }
}

class Developer extends Employee {
    constructor(name, hourlyRate, hoursWorked) {
        super(name);
        this.hourlyRate = hourlyRate;
        this.hoursWorked = hoursWorked;
    }

    calculateSalary() {
        return this.hourlyRate * this.hoursWorked;
    }
}
const manager = new Manager('Alice', 5000, 1500);
console.log(`Manager salary: ${manager.calculateSalary()}`);

const developer = new Developer('Bob', 50, 160);
console.log(`Developer salary: ${developer.calculateSalary()}`);

// Задача 4
class Animal {
    sound() {
        console.log('Some generic animal sound');
    }
}

class Cat extends Animal {
    sound() {
        console.log('Meow');
    }
}

class Dog extends Animal {
    sound() {
        console.log('Woof');
    }
}

class Cow extends Animal {
    sound() {
        console.log('Moo');
    }
}
const animals = [new Cat(), new Dog(), new Cow()];
animals.forEach(animal => animal.sound());

// Задача 5
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }

    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}

class Square extends Rectangle {
    constructor(side) {
        super(side, side);
    }
}
const rect = new Rectangle(4, 5);
console.log(`Rectangle area: ${rect.getArea()}, perimeter: ${rect.getPerimeter()}`);

const square = new Square(6);
console.log(`Square area: ${square.getArea()}, perimeter: ${square.getPerimeter()}`);

// Задача 6
class Book {
    constructor(title, author, pages) {
        this.title = title;
        this.author = author;
        this.pages = pages;
    }
}

class Fiction extends Book {
    constructor(title, author, pages, genre) {
        super(title, author, pages);
        this.genre = genre;
    }
}

class NonFiction extends Book {
    constructor(title, author, pages, field) {
        super(title, author, pages);
        this.field = field;
    }
}
const fictionBook = new Fiction('1984', 'George Orwell', 328, 'Dystopian');
console.log(`Fiction: ${fictionBook.title} genre: ${fictionBook.genre}`);

const nonFictionBook = new NonFiction('A Brief History of Time', 'Stephen Hawking', 212, 'Physics');
console.log(`NonFiction: ${nonFictionBook.title} field: ${nonFictionBook.field}`);

// Задача 7
class Product {
    constructor(name, basePrice) {
        this.name = name;
        this.basePrice = basePrice;
    }

    getPrice() {
        return this.basePrice;
    }
}

class DiscountedProduct extends Product {
    constructor(name, basePrice, discountPercent) {
        super(name, basePrice);
        this.discountPercent = discountPercent;
    }

    getPrice() {
        return this.basePrice * (1 - this.discountPercent / 100);
    }
}

class PremiumProduct extends Product {
    constructor(name, basePrice, premiumFee) {
        super(name, basePrice);
        this.premiumFee = premiumFee;
    }

    getPrice() {
        return this.basePrice + this.premiumFee;
    }
}
const product = new Product('Basic', 100);
console.log(`Product price: ${product.getPrice()}`);

const discountProduct = new DiscountedProduct('Discounted', 200, 10);
console.log(`Discounted product price: ${discountProduct.getPrice()}`);

const premiumProduct = new PremiumProduct('Premium', 300, 50);
console.log(`Premium product price: ${premiumProduct.getPrice()}`);

// Задача 8
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    constructor(name, age, studentId) {
        super(name, age);
        this.studentId = studentId;
    }

    study() {
        console.log(`${this.name} is studying`);
    }
}

class Teacher extends Person {
    constructor(name, age, subject) {
        super(name, age);
        this.subject = subject;
    }

    teach() {
        console.log(`${this.name} teaches ${this.subject}`);
    }
}
const student = new Student('John', 20, 'S123');
student.study();

const teacher = new Teacher('Ms. Smith', 40, 'Math');
teacher.teach();

// Задача 9
class Animal {
    sleep() {
        console.log('Animal is sleeping');
    }
}

class Mammal extends Animal {
    feedMilk() {
        console.log('Mammal is feeding milk');
    }
}

class Dog extends Mammal {
    bark() {
        console.log('Dog barks');
    }
}
const dog = new Dog();
dog.sleep();
dog.feedMilk();
dog.bark();

// Задача 10
class Shape {
    getArea() {
        throw new Error("Method getArea() must be implemented");
    }
}

class Triangle extends Shape {
    constructor(base, height) {
        super();
        this.base = base;
        this.height = height;
    }

    getArea() {
        return (this.base * this.height) / 2;
    }
}

class RectangleShape extends Shape {
    constructor(width, height) {
        super();
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }
}

const triangle = new Triangle(10, 5);
console.log(`Triangle area: ${triangle.getArea()}`);

const rectangleShape = new RectangleShape(4, 6);
console.log(`Rectangle area: ${rectangleShape.getArea()}`);