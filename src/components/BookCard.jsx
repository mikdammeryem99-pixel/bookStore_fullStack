function BookCard({ titre, auteur, categorie }) {
  return (
    <div className="card">
      <h3>{titre}</h3>
      <p><b>Auteur :</b> {auteur}</p>
      <p><b>Catégorie :</b> {categorie}</p>
    </div>
  );
}

export default BookCard;