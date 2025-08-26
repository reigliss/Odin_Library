var myLibrary = [];
var book_cnt = 0;

class Book {
    constructor(uuid, title, author, page_cnt, finished) {
        this.uuid = uuid;
        this.title = title;
        this.author = author;
        this.page_cnt = page_cnt;
        this.finished = finished;
    }
}

function addBookToLibrary(title, author, page_cnt, finished) {
    const uuid = crypto.randomUUID(); 
    let tmp = new Book(uuid, title, author, page_cnt, finished);
    myLibrary.push(tmp);
    console.log(tmp.title);
}

function displayBooks() {
    console.log(myLibrary);
    const books = document.getElementById("books");
    while(books.firstChild) {
        books.removeChild(books.firstChild);
    }

    for (const book of myLibrary) {
        console.log(book.title);


        
        const bookDiv = document.createElement("div");
        bookDiv.className = "book";

        const xButton = document.createElement("button");
        xButton.id = "x";
        xButton.textContent = "x";
        bookDiv.appendChild(xButton);
        
        const titleH1 = document.createElement("h1");
        titleH1.textContent = book.title;
        bookDiv.appendChild(titleH1);
        const authorH2 = document.createElement("h2");
        authorH2.textContent = book.author;
        bookDiv.appendChild(authorH2);
        const pagesH3 = document.createElement("h3");
        pagesH3.textContent = book.page_cnt;
        bookDiv.appendChild(pagesH3);
        const pagesH4 = document.createElement("h4");
        pagesH4.textContent = "pages";
        bookDiv.appendChild(pagesH4);

        books.appendChild(bookDiv);

        xButton.addEventListener('click', function () {
            const book = this.parentElement;
            const title = book.children[1].textContent;
            var tmp = [];
            for (const entry of myLibrary) {
                if (entry.title != title) {
                    tmp.push(entry);
                }
            }

            myLibrary = tmp;

            while(book.firstChild) {
                book.removeChild(book.firstChild);
            }
            book.remove();
        })
    }
}

const registerInterface = document.getElementById("register-book");
const newBook = document.getElementById("new-book");
const submit = document.getElementById("submit");
const cancel = document.getElementById("cancel");
const showLibrary = document.getElementById("show-library");
const books = document.getElementById("books");
const xButton = document.getElementById("x");
var libraryVisible = false;

newBook.addEventListener('click', function() {
    newBook.style.display = "none";
    registerInterface.style.display = 'flex';
    console.log("newbook click event initialized");
});
submit.addEventListener('click', function(event) {
    event.preventDefault();
    registerInterface.style.display = 'none';
    newBook.style.display = 'inline-block';

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = document.getElementById("pages").value;

    addBookToLibrary(title, author, pages, false);
    displayBooks();
});
cancel.addEventListener('click', function(event) {
    event.preventDefault();
    registerInterface.style.display = 'none';
    newBook.style.display = "inline-block";
});
showLibrary.addEventListener('click', function () {
    if (libraryVisible) {
        books.style.display = "none";
        showLibrary.textContent = "Show Library";
        libraryVisible = false;
    }
    else {
        books.style.display = "grid";
        showLibrary.textContent = "Hide Library";
        libraryVisible = true;
    }
});

addBookToLibrary("Harry Potter", "JK Rowling", 1000, false);
addBookToLibrary("The Hunger Games", "Suzanne Collins", 600, false);
addBookToLibrary("The Maze Runner", "James Dashner", 300, true);

displayBooks();