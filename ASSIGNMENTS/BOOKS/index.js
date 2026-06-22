class Book{
    constructor(title, author, year, available){
       this.title = title;
       this.author = author;
       this.year = year;
       this.available = true;
    }
    read(){
        console.log(`The title of the book is ${this.title}, written by ${this.author} in ${this.year}`)
    }
}
class Library{
    constructor(){
   this.books = [];
    }
   addBook(book){
    this.books.push(book);
   }
   borrowBook(title){
     const found = this.books.find(book=>book.title===title);
     found.available = false;
   }
   returnBook(title){
     const found = this.books.find(book=>book.title===title);
     found.available = true;
   }
   listAvailableBooks(available){
    const avBooks = this.books.filter(book=> book.available===true);
   }
}

const poet = new Book("Poetry", "Ogbu Grace", 2019);
const book2 = new Book("Tale of Kings", "samuel", 2026);
const book3 = new Book("theFox", "Kani", 2024);
const library = new Library();
library.addBook(poet);
library.addBook(book2);
library.addBook(book3);
console.log(library.books);