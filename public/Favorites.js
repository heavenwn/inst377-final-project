async function loadFavorites() {
  await fetch('/favorites')
    .then((result) => result.json())
    .then((resultJson) => {
      console.log(`Result JSON`, resultJson);

      const favoritesList = document.getElementById('favoritesList');
      favoritesList.innerHTML = '';

      resultJson.forEach((favorite) => {
        const quote = document.createElement('p');
        const author = document.createElement('p');
        const date = document.createElement('p');
        quote.className = 'favorite-quote';
        author.className = 'favorite-author';
        date.className = 'favorite-date';

        const removeButton = document.createElement('button');
        removeButton.innerText = 'Remove';
        removeButton.onclick = () => {
            removeFavorite(favorite['id']);
        };

        quote.innerText = favorite['quote'];
        author.innerText = favorite['author'];
        date.innerText = 'Saved on: ' + dayjs(favorite['created_at']).format('MM/DD/YYYY');

        favoritesList.appendChild(quote);
        favoritesList.appendChild(author);
        favoritesList.appendChild(date);
        favoritesList.appendChild(removeButton);
      });
    });
}

async function removeFavorite(id) {
  await fetch(`/favorites/${id}`, {
    method: 'DELETE',
  }).then((result) => result.json());
    await loadFavorites();
  }


window.onload = loadFavorites;