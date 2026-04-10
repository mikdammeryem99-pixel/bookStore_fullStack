import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchBooks, deleteBook } from '../api/api'

function BookPage() {
  const [books, setBooks] = useState([])

  const loadBooks = async () => {
    const data = await fetchBooks()
    setBooks(data)
  }

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchBooks()
      setBooks(data)
    }

    fetchData()
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer ce livre ?')) return
    await deleteBook(id)
    loadBooks()
  }

  return (
    <div>

      {/* PAGE HEADER */}
      <div className="page-header">
        <div>
          <h1>Bibliothèque</h1>
          <p>{books.length} livre{books.length !== 1 ? 's' : ''} dans la collection</p>
        </div>
        <Link className="btn" to="/books/add">
          ＋ Ajouter un livre
        </Link>
      </div>

      {/* LIST */}
      {books.length === 0 ? (
        <div className="empty-state">
          <h3>Aucun livre pour l'instant</h3>
          <p>Commencez par ajouter votre premier livre à la collection.</p>
          <Link className="btn" to="/books/add">Ajouter un livre</Link>
        </div>
      ) : (
        <div className="books-container">
          {books.map((book) => (
            <div className="book-card" key={book._id}>

              <div className="book-img-wrapper">
                <img
                  src={book.image || "https://placehold.co/400x280/1a1815/c9a84c?text=📚"}
                  className="book-img"
                  alt={book.title}
                />
              </div>

              <div className="book-card-body">
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">{book.author}</p>
                <p className="book-price">{book.price} €</p>

                {book.category?.name && (
                  <span className="book-category-tag">{book.category.name}</span>
                )}

                <div className="book-actions">
                  <Link className="btn" to={`/books/detail/${book._id}`}>
                    Voir
                  </Link>
                  <Link className="btn btn-ghost" to={`/books/edit/${book._id}`}>
                    Éditer
                  </Link>
                  <button className="btn btn-danger" onClick={() => handleDelete(book._id)}>
                    ✕
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  )
}

export default BookPage
