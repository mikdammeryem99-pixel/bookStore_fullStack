import { useState } from 'react'

function ContactPage() {

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Message envoyé ")
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="contact-container">

      <h1> Contactez-nous</h1>
      <p>Une question ? N'hésitez pas à nous écrire </p>

      <form className="contact-form" onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Votre nom"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Votre email"
          value={form.email}
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Votre message"
          value={form.message}
          onChange={handleChange}
        />

        <button type="submit" className="btn">
          Envoyer
        </button>

      </form>

    </div>
  )
}

export default ContactPage