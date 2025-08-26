// // TASK 1
// class Book {
//     constructor(title, author, genre, available) {
//         this.title = title;
//         this.author = author;
//         this.genre = genre;
//         this.available = available;
//     }
//     getDetails() {
//         console.log(`Title: ${this.title}, Author: ${this.author}, Genre: ${this.genre}, Available: ${this.available ? "Yes" : "No"}`);
//     }
//     markAsBorrowed() {
//         this.available = false;
//         console.log(`${this.title}'s been borrowed`);
//     }
//     markAsReturned() {
//         this.available = true;
//         console.log(`${this.title}'s been returned`);
//     }
// }
// const harryPotter = new Book("Harry Potter", "J.K Rowling", "Fiction", true);
// const atomicHabits = new Book("Atomic Habits", "James Clear", "Science", true);
// const twelweRulesForLife = new Book("12 Rules For Life", "Jordan Peterson", "Science", false);

// class Library {
//     constructor(books) {
//         this.books = books;
//     }
//     addBook(book) {
//         const doesExist = this.books.find(item => item.title === book.title);
//         if (!doesExist) {
//             this.books = [...this.books, book];
//             console.log(`${book.title} is added successfully`);
//         } else {
//             console.log(`${book.title} has already been added`);
//         }
//     }
//     removeBook(title) {
//         const doesExist = this.books.find(item => item.title === title.trim());
//         if (doesExist) {
//             this.books = this.books.filter(item => item.title !== title.trim());
//             console.log(`${title.trim()} is deleted successfully`);
//         } else {
//             console.log(`${title.trim()} is not found in library to remove`);
//         }
//     }
//     searchByGenre(genre) {
//         console.log(this.books.filter((item) => item.genre.includes(genre)));
//     }
//     listAvailableBooks() {
//         console.log(this.books.filter(item => item.available));
//     }
// }

// const AlisherNavoiyLibrary = new Library([harryPotter]);
// AlisherNavoiyLibrary.addBook(harryPotter);
// AlisherNavoiyLibrary.addBook(atomicHabits);
// AlisherNavoiyLibrary.addBook(atomicHabits); // no addition as of the rules
// AlisherNavoiyLibrary.removeBook("Atomic Habits ");
// AlisherNavoiyLibrary.removeBook("Atomic"); // no delete as of its inexistence
// AlisherNavoiyLibrary.addBook(atomicHabits);
// AlisherNavoiyLibrary.searchByGenre("Fiction");
// AlisherNavoiyLibrary.addBook(twelweRulesForLife);
// AlisherNavoiyLibrary.listAvailableBooks();

// console.log(AlisherNavoiyLibrary);









// TASK 2
class Bus {
    constructor(id, route, seats, reservedSeats) {
        this.id = id;
        this.route = route;
        this.seats = seats;
        this.reservedSeats = reservedSeats;
    }
    getDetails() {
        console.log(`ID: ${this.id}, Route: ${this.route}, Seats: ${this.seats}, ReservedSeats: ${this.reservedSeats}`);
    }
    reserveSeat() {
        this.seats -= 1;
        this.reservedSeats += 1;
        console.log("Seat is reserved successfully");
    }
    cancelReservation() {
        this.seats += 1;
        this.reservedSeats -= 1;
        console.log("Reserved seat is cancelled");
    }
}

const bus8 = new Bus(8, "A", 22, 6);
const bus38 = new Bus(38, "A", 38, 16);
const bus147 = new Bus(147, "C", 22, 9);
const bus56 = new Bus(56, "C", 18, 5);
bus8.getDetails();
bus8.reserveSeat();
bus8.cancelReservation();

console.log(bus8);


class BusSystem {
    constructor(buses) {
        this.buses = buses;
    }
    addBus(bus) {
        const doesExist = this.buses.find(item => item.id === bus.id);
        if (!doesExist) {
            this.buses = [...this.buses, bus];
            console.log(`${bus.id} bus is added successfully`);
        } else {
            console.log(`${bus.id} bus has already been added`);
        }
    }
    listBuses() {
        console.log(this.buses.map(item => `Bus ${item.id}`));
    }
    searchByRoute(route) {
        const doesExist = this.buses.find(item => item.route === route.trim());
        if (doesExist) {
            console.log(this.buses.filter(item => item.route === route.trim()));
        } else {
            console.log(`No bus matches route ${route.trim()}`)
        }
    }
    reserveSeat(busId) {
        this.buses = this.buses.map((item) => {
            return item.id === busId ? { ...item, reservedSeats: item.reservedSeats + 1, seats: item.seats - 1 } : item;
        });
    }
    cancelReservation(busId) {
        this.buses = this.buses.map(item => item.id === busId ? { ...item, reservedSeats: item.reservedSeats -= 1, seats: item.seats + 1 } : item);
    }
}

const tashkentBusSystem = new BusSystem([bus8]);
tashkentBusSystem.addBus(bus38);
tashkentBusSystem.listBuses();
tashkentBusSystem.searchByRoute("A");
tashkentBusSystem.searchByRoute("N");
tashkentBusSystem.reserveSeat(8);
tashkentBusSystem.cancelReservation(8);

console.log(tashkentBusSystem);