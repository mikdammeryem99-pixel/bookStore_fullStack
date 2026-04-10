function CategoryCard({ nom, description }) {
  return (
    <div>
      <h3>Catégorie</h3>
      <p><b>Nom :</b> {nom}</p>
      <p><b>Description :</b> {description}</p>
    </div>
  );
}

export default CategoryCard;