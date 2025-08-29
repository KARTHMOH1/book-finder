import React from 'react';

const BookCard = ({ book }) => {
  const coverId = book.cover_i;
  const imageUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : 'https://via.placeholder.com/150x200?text=No+Cover';

  return (
    <div className="bg-white shadow-md rounded-md p-4">
      <img src={imageUrl} alt={book.title} className="w-full h-48 object-cover mb-4 rounded" />
      <h2 className="text-lg font-semibold">{book.title}</h2>
      <p className="text-sm text-gray-600">Author: {book.author_name?.join(', ') || 'Unknown'}</p>
      <p className="text-sm text-gray-600">First Published: {book.first_publish_year || 'N/A'}</p>
    </div>
  );
};

export default BookCard;