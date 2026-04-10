import { useEffect, useState, useContext } from 'react'
import { useParams, Link } from 'react-router-dom'
import { fetchBookById, fetchBooks } from '../api/api'
import { CartContext } from '../context/CartContext'

function BookDetailPage() {
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [relatedBooks, setRelatedBooks] = useState([])

  const { addToCart } = useContext(CartContext) // 🛒 ADD


  useEffect(() => {
    const fetchData = async () => {
      const bookData = await fetchBookById(id)
      setBook(bookData)
      const allBooks = await fetchBooks()
      setRelatedBooks(
        allBooks.filter(b => b.category?._id === bookData.category?._id && b._id !== bookData._id)
      )
    }

    fetchData()
  }, [id])

  if (!book) return (
    <div style={{ padding: 80, textAlign: 'center', color: 'var(--muted)' }}>
      Chargement…
    </div>
  )

  return (
    <div>

      {/* BREADCRUMB */}
      <div style={{ padding: '24px 48px 0', display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, color: 'var(--muted)' }}>
        <Link to="/books" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Bibliothèque</Link>
        <span>›</span>
        <span style={{ color: 'var(--cream-dim)' }}>{book.title}</span>
      </div>

      {/* DETAIL */}
      <div className="card">
        <div className="detail-container">

          {/* IMAGE */}
          <div className="detail-image">
            <img
              src={book.image || "https://placehold.co/200x300"}
              alt={book.title}
            />
          </div>

          {/* CONTENT */}
          <div className="detail-content">

            {book.category?.name && (
              <span className="book-category-tag" style={{ marginBottom: 12 }}>
                {book.category.name}
              </span>
            )}

            <h1>{book.title}</h1>
            <p className="author">✍️ {book.author}</p>
            <p className="price">{book.price} €</p>

            <div className="description-box">
              <h3>Description</h3>
              <p>{book.description || "Aucune description disponible pour ce livre."}</p>
            </div>

            {/* 🛒 BUTTON ADD */}
            <button
              className="btn"
              style={{ marginTop: 15 }}
              onClick={() => addToCart(book)}
            >
              🛒 Ajouter au panier
            </button>

            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              <Link className="btn btn-ghost" to={`/books/edit/${book._id}`}>
                ✏️ Modifier
              </Link>
              <Link className="btn btn-ghost" to="/books">
                ← Retour
              </Link>
            </div>

          </div>
        </div>
      </div>

      {/* RELATED */}
      {relatedBooks.length > 0 && (
        <div className="related-section">
          <h2>Livres similaires</h2>
          <div className="books-container" style={{ padding: 0 }}>
            {relatedBooks.slice(0, 4).map((b) => (
              <div className="book-card" key={b._id}>
                <div className="book-img-wrapper">
                  <img
                    src={b.image || "https://placehold.co/400x280"}
                    className="book-img"
                    alt={b.title}
                  />
                </div>
                <div className="book-card-body">
                  <h3 className="book-title">{b.title}</h3>
                  <p className="book-author">{b.author}</p>
                  <p className="book-price">{b.price} €</p>
                  <Link className="btn" to={`/books/detail/${b._id}`} style={{ marginTop: 8, width: '100%', justifyContent: 'center' }}>
                    Voir
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  )
}

export default BookDetailPage
