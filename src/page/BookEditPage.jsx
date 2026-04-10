import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { fetchBookById, updateBook, fetchCategories } from '../api/api'

function BookEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [categories, setCategories] = useState([])

  const [book, setBook] = useState({
    title: '', author: '', price: '',
    category: '', image: '', description: ''
  })

  useEffect(() => {
    fetchBookById(id).then((data) => {
      setBook({
        title: data.title || '',
        author: data.author || '',
        price: data.price || '',
        category: data.category?._id || '',
        image: data.image || '',
        description: data.description || ''
      })
    })
    fetchCategories().then(setCategories)
  }, [id])

  const handleChange = (e) => setBook({ ...book, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    await updateBook(id, book)
    navigate('/books')
  }

  return (
    <div className="card">

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h2 style={{ marginBottom: 0 }}>Modifier le livre</h2>
          <p style={{ color: 'var(--muted)', fontSize: 14, marginTop: 4 }}>
            Mettez à jour les informations du livre
          </p>
        </div>
        <Link className="btn btn-ghost" to="/books">← Retour</Link>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 560 }}>

        <div className="form-group">
          <label>Titre</label>
          <input name="title" value={book.title} onChange={handleChange} placeholder="Titre du livre" />
        </div>

        <div className="form-group">
          <label>Auteur</label>
          <input name="author" value={book.author} onChange={handleChange} placeholder="Nom de l'auteur" />
        </div>

        <div className="form-group">
          <label>Prix (€)</label>
          <input name="price" type="number" step="0.01" value={book.price} onChange={handleChange} placeholder="Ex: 14.99" />
        </div>

        <div className="form-group">
          <label>Image URL</label>
          <input name="image" value={book.image} onChange={handleChange} placeholder="https://..." />
        </div>

        <div className="form-group">
          <label>Catégorie</label>
          <select name="category" value={book.category} onChange={handleChange}>
            <option value="">Choisir une catégorie</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea name="description" value={book.description} onChange={handleChange} placeholder="Résumé..." />
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
          <button className="btn" type="submit">Enregistrer les modifications</button>
          <Link className="btn btn-ghost" to="/books">Annuler</Link>
        </div>

      </form>
    </div>
  )
}

export default BookEditPage
