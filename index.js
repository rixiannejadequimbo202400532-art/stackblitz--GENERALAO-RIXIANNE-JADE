const express = require('express');
const app = express();

app.use(express.json());

let books = [{ id: 1, title: 'Noli Me Tangere', available: true }];

let borrowings = [];

//  GET all books
app.get('/books', (req, res) => {
  res.json(books);
});

//  POST add new book
app.post('/books', (req, res) => {
  const newBook = {
    id: books.length + 1,
    title: req.body.title,
    available: true,
  };
  books.push(newBook);
  res.json(newBook);
});

//  PUT update book
app.put('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find((b) => b.id === id);

  if (book) {
    book.title = req.body.title || book.title;
    res.json(book);
  } else {
    res.status(404).json({ message: 'Book not found' });
  }
});

//  DELETE book
app.delete('/books/:id', (req, res) => {
  books = books.filter((b) => b.id != req.params.id);
  res.json({ message: 'Book deleted' });
});

//  POST borrow a book
app.post('/borrow', (req, res) => {
  const { bookId, borrower } = req.body;
  const book = books.find((b) => b.id === bookId);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  if (!book.available) {
    return res.status(400).json({ message: 'Book already borrowed' });
  }

  book.available = false;

  const record = {
    id: borrowings.length + 1,
    bookId,
    borrower,
    date: new Date(),
  };

  borrowings.push(record);
  res.json(record);
});

//  PUT return book
app.put('/return/:id', (req, res) => {
  const record = borrowings.find((r) => r.id == req.params.id);

  if (!record) {
    return res.status(404).json({ message: 'Record not found' });
  }

  const book = books.find((b) => b.id === record.bookId);
  if (book) book.available = true;

  res.json({ message: 'Book returned' });
});

//  GET all borrow records
app.get('/borrowings', (req, res) => {
  res.json(borrowings);
});

app.listen(3000, () => console.log('Server running on port 3000'));
