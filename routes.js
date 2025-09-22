const express = require('express');
const { registerUser, loginUser } = require('./controllers/user');
const { getBookReviews, addOrUpdateBookReview, deleteBookReview } = require('./controllers/reviews');
const { getBooks, getBookByIsbn, getBooksByAuthor, getBooksByTitle } = require('./controllers/general');

const router = express.Router();

// Auth routes
router.post('/register', registerUser);
router.post('/customer/login', loginUser);

// General endpoints
router.get('/', getBooks);
router.get('/isbn/:isbn', getBookByIsbn);
router.get('/author/:author', getBooksByAuthor);
router.get('/title/:title', getBooksByTitle);

// Book review routes
router.get('/review/:isbn', getBookReviews);
router.post('/review/:isbn', addOrUpdateBookReview);
router.delete('/auth/review/:isbn', deleteBookReview);

module.exports = router;
