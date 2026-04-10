import { useState } from 'react';

function BookLike({ titre, auteur }) {
  const [likes, setLikes] = useState(0);

  return (
    <div>
      <h3>{titre}</h3>
      <p>Auteur : {auteur}</p>
      <p>Likes : {likes}</p>
      <button onClick={() => setLikes(likes + 1)}>Aimer</button>
    </div>
  );
}

export default BookLike;