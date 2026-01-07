import { todayDate } from "../services/getDate.js";

export class Library {
  constructor() {
    this.libraryArray = [];
  }

  static addBook(library, book) {
    library.libraryArray.push(book);
  }


  validateBook(book){
    try{
      if (!book.id || typeof book.id !== "string"){
        console.log("id wrong");
      }
      if (!book.title || typeof book.title !== "string"){
        console.log("id wrong");
      }
      if (!book.category || typeof book.category !== "string"){
        console.log("id wrong");
      }
      if (!book.copies || typeof book.copies !== "number"){
        console.log("id wrong");
      }
      
    } catch (err) {

    }
  }

}

export class Book {
  constructor(id, title, category, copies) {
    this.id = id;
    this.title = title;
    this.category = category;
    this.copies = copies;
    this.expiresAt = null;
  }
}

const yairLab = new Library();

const book1 = new Book("1000", "hp", "b", 2);
Library.addBook(yairLab, book1);

const bookId = String(Number(yairLab.libraryArray[yairLab.libraryArray.length - 1].id) + 1)

const book2 = new Book(bookId, "hp", "b", 2);
Library.addBook(yairLab, book2);

console.log(yairLab);
console.log(typeof new Date().toString());


console.log(todayDate().split());

console.log(new Date());



