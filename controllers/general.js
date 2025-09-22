const books = require('../db/booksdb');

//====================================================================================================
// Example: Fetching book details by ISBN using Axios (async/await and Promises)
/*
const axios = require('axios');

// Using async/await
async function fetchBookByIsbnAsync(isbn) {
  try {
    const response = await axios.get(`http://localhost:3000/isbn/${isbn}`);
    console.log('Book details (async/await):', response.data);
  } catch (error) {
    console.error('Error (async/await):', error.message);
  }
}

// Using Promises
function fetchBookByIsbnPromise(isbn) {
  axios.get(`http://localhost:3000/isbn/${isbn}`)
    .then(response => {
      console.log('Book details (Promise):', response.data);
    })
    .catch(error => {
      console.error('Error (Promise):', error.message);
    });
}

// fetchBookByIsbnAsync(1);
// fetchBookByIsbnPromise(1);
*/

//====================================================================================================
// Example: Fetching books using Axios (async/await and Promises)
/*
const axios = require('axios');

// Using async/await
async function fetchBooksAsync() {
  try {
    const response = await axios.get('http://localhost:3000/');
    console.log('Books (async/await):', response.data);
  } catch (error) {
    console.error('Error (async/await):', error.message);
  }
}

// Using Promises
function fetchBooksPromise() {
  axios.get('http://localhost:3000/')
    .then(response => {
      console.log('Books (Promise):', response.data);
    })
    .catch(error => {
      console.error('Error (Promise):', error.message);
    });
}

// fetchBooksAsync();
// fetchBooksPromise();
*/

//====================================================================================================
// Example: Fetching book details by Author using Axios (async/await and Promises)
/*
const axios = require('axios');

// Using async/await
async function fetchBooksByAuthorAsync(author) {
  try {
    const response = await axios.get(`http://localhost:3000/author/${encodeURIComponent(author)}`);
    console.log('Books by author (async/await):', response.data);
  } catch (error) {
    console.error('Error (async/await):', error.message);
  }
}

// Using Promises
function fetchBooksByAuthorPromise(author) {
  axios.get(`http://localhost:3000/author/${encodeURIComponent(author)}`)
    .then(response => {
      console.log('Books by author (Promise):', response.data);
    })
    .catch(error => {
      console.error('Error (Promise):', error.message);
    });
}

// fetchBooksByAuthorAsync('Jane Austen');
// fetchBooksByAuthorPromise('Jane Austen');
*/

//====================================================================================================
// Example: Fetching book details by Title using Axios (async/await and Promises)
/*
const axios = require('axios');

// Using async/await
async function fetchBooksByTitleAsync(title) {
  try {
    const response = await axios.get(`http://localhost:3000/title/${encodeURIComponent(title)}`);
    console.log('Books by title (async/await):', response.data);
  } catch (error) {
    console.error('Error (async/await):', error.message);
  }
}

// Using Promises
function fetchBooksByTitlePromise(title) {
  axios.get(`http://localhost:3000/title/${encodeURIComponent(title)}`)
    .then(response => {
      console.log('Books by title (Promise):', response.data);
    })
    .catch(error => {
      console.error('Error (Promise):', error.message);
    });
}

// fetchBooksByTitleAsync('Things Fall Apart');
// fetchBooksByTitlePromise('Things Fall Apart');
*/
const generalController = {
  getBooks: (req, res) => {
    const bookList = Object.entries(books).map(([id, info]) => ({ id, ...info }));
    res.json(bookList);
  },

  getBookByIsbn: (req, res) => {
    const isbn = req.params.isbn;
    const book = books[isbn];
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json({ id: isbn, ...book });
  },

  getBooksByAuthor: (req, res) => {
    const author = req.params.author.toLowerCase();
    const matches = Object.entries(books)
      .filter(([id, info]) => info.author.toLowerCase() === author)
      .map(([id, info]) => ({ id, ...info }));
    if (matches.length === 0) {
      return res.status(404).json({ message: 'No books found for this author' });
    }
    res.json(matches);
  },

  getBooksByTitle: (req, res) => {
    const title = req.params.title.toLowerCase();
    const matches = Object.entries(books)
      .filter(([id, info]) => info.title.toLowerCase() === title)
      .map(([id, info]) => ({ id, ...info }));
    if (matches.length === 0) {
      return res.status(404).json({ message: 'No books found for this title' });
    }
    res.json(matches);
  },
};

module.exports = generalController;
