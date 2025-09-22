const books = require('../db/booksdb');
const jwt = require('jsonwebtoken');
const SECRET_KEY = 'supersecretkey'; // Use env variable in production

// Get reviews for a specific book by ISBN
function getBookReviews(req, res) {
	const { isbn } = req.params;
	const book = books[isbn];
	if (!book) {
		return res.status(404).json({ message: 'Book not found' });
	}
	const reviewsObj = book.reviews || {};
	// Convert reviews object to array of { user, review }
	const reviewsArr = Object.entries(reviewsObj).map(([user, review]) => ({ user, review }));
	res.json(reviewsArr);
}

// Add or modify a review for a book by ISBN
function addOrUpdateBookReview(req, res) {
	const { isbn } = req.params;
	const { review, username } = req.body;
	// JWT should be passed in Authorization header
	const authHeader = req.headers['authorization'];
	const token = authHeader && authHeader.split(' ')[1];
	if (!token) {
		return res.status(401).json({ message: 'JWT token required in Authorization header.' });
	}
	let decoded;
	try {
		decoded = jwt.verify(token, SECRET_KEY);
	} catch (err) {
		return res.status(403).json({ message: 'Invalid or expired token.' });
	}
	// Use username from token if not provided in body
	const user = username || decoded.username;
	if (!user) {
		return res.status(400).json({ message: 'Username is required.' });
	}
	if (!review) {
		return res.status(400).json({ message: 'Review is required.' });
	}
	const book = books[isbn];
	if (!book) {
		return res.status(404).json({ message: 'Book not found' });
	}
	// Add or update review for this user
	book.reviews = book.reviews || {};
	const isUpdate = book.reviews.hasOwnProperty(user);
	book.reviews[user] = review;
	res.json({ message: isUpdate ? 'Review updated.' : 'Review added.', reviews: book.reviews });
}

// Delete a review for a book by ISBN (only by the logged-in user)
function deleteBookReview(req, res) {
	const { isbn } = req.params;
	// JWT should be passed in Authorization header
	const authHeader = req.headers['authorization'];
	const token = authHeader && authHeader.split(' ')[1];
	if (!token) {
		return res.status(401).json({ message: 'JWT token required in Authorization header.' });
	}
	let decoded;
	try {
		decoded = jwt.verify(token, SECRET_KEY);
	} catch (err) {
		return res.status(403).json({ message: 'Invalid or expired token.' });
	}
	const user = decoded.username;
	if (!user) {
		return res.status(400).json({ message: 'Username not found in token.' });
	}
	const book = books[isbn];
	if (!book) {
		return res.status(404).json({ message: 'Book not found' });
	}
	if (!book.reviews || !book.reviews[user]) {
		return res.status(404).json({ message: 'Review by this user not found.' });
	}
	// Delete the user's review
	delete book.reviews[user];
	res.json({ message: 'Review deleted.', reviews: book.reviews });
}

module.exports = { getBookReviews, addOrUpdateBookReview, deleteBookReview };
