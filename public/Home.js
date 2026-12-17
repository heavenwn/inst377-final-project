async function saveFavorite() {
  const response = await fetch(`/favorites`, {
    method: 'POST',
    body: JSON.stringify({
      quote: `${document.getElementById('quote').innerText}`,
      author: `${document.getElementById('author').innerText}`,
    }),
    headers: {
      'content-type': 'application/json',
    },
  });
  if (response.ok) {
    $('#saveConfirmation').text('Quote has been saved to Favorites!');
    $('#saveConfirmation').show().delay(3000).fadeOut();
  }

}

async function loadQuote() {
  document.getElementById('quote').innerText = 'Loading quote...';
  document.getElementById('author').innerText = '';
  await fetch('/quotes')
    .then((result) => result.json())
    .then((resultJson) => {
      console.log(`Result JSON`, resultJson);

      document.getElementById('quote').innerText = resultJson[0]['q'];
      document.getElementById('author').innerText = resultJson[0]['a'];
    });
}

window.onload = loadQuote;
