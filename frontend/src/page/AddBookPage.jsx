import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { addBook, fetchCategories } from '../api/api'

function AddBookPage() {
  const navigate = useNavigate()
  const [categories, setCategories] = useState([])

  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    price: '',
    category: '',
    image: '',
    description: ''
  })

  useEffect(() => {
    fetchCategories().then(setCategories)
  }, [])

  const handleAdd = async (e) => {
    e.preventDefault()
    await addBook(newBook)
    navigate('/books')
  }

  const set = (field) => (e) => setNewBook({ ...newBook, [field]: e.target.value })

  return (
    <div className="card">

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h2 style={{ marginBottom: 0 }}>Ajouter un livre</h2>
          <p style={{ color: 'var(--muted)', fontSize: 14, marginTop: 4 }}>
            Remplissez les informations du nouveau livre
          </p>
        </div>
        <Link className="btn btn-ghost" to="/books">← Retour</Link>
      </div>

      <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 560 }}>

        <div className="form-group">
          <label>Titre</label>
          <input
            placeholder="Ex: Le Petit Prince"
            value={newBook.title}
            onChange={set('title')}
            required
          />
        </div>

        <div className="form-group">
          <label>Auteur</label>
          <input
            placeholder="Ex: Antoine de Saint-Exupéry"
            value={newBook.author}
            onChange={set('author')}
          />
        </div>

        <div className="form-group">
          <label>Prix (€)</label>
          <input
            placeholder="Ex: 12.99"
            type="number"
            step="0.01"
            value={newBook.price}
            onChange={set('price')}
          />
        </div>

        <div className="form-group">
          <label>Image URL</label>
          <input
            placeholder="https://example.com/cover.jpg"
            value={newBook.image}
            onChange={set('image')}
          />
        </div>

        <div className="form-group">
          <label>Catégorie</label>
          <select value={newBook.category} onChange={set('category')}>
            <option value="">Choisir une catégorie</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            placeholder="Résumé ou description du livre..."
            value={newBook.description}
            onChange={set('description')}
          />
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
          <button className="btn" type="submit">Ajouter le livre</button>
          <Link className="btn btn-ghost" to="/books">Annuler</Link>
        </div>

      </form>
    </div>
  )
}

export default AddBookPage
