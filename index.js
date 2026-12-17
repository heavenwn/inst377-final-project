const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());  
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/Home.html', { root: __dirname });
});

app.get('/quotes', async (req, res) => {
  console.log('Attempting to get a Quote');

  const quote = await fetch(
    'https://zenquotes.io/api/random',
  ).then((result) => result.json());

  res.json(quote);
});


app.get('/favorites', async (req, res) => {
  console.log('Attempting to get all Favorites');

  const { data, error } = await supabase.from('favorites').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Recieved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.post('/favorites', async (req, res) => {
  console.log('Attempting to add Favorite');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const quote = req.body.quote;
  const author = req.body.author;

  if (!quote || !author) {
    res.statusCode = 400;
    res.json({
      message: `Quote and author is required`,
    });
    return;
  }

  const { data, error } = await supabase
    .from('favorites')
    .insert([
      {
        quote: quote,
        author: author,
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.delete('/favorites/:id', async (req, res) => {
  console.log('Attempting to remove Favorite');

  const id = req.params.id;

  const{ error } = await supabase
    .from('favorites')
    .delete()
    .eq('id', id);

    if (error) {
      res.statusCode = 500;
      res.json({
      message: 'An error occurred when removing your quote',
    });
    } else {
      res.json({
        message: 'Quote removed successfully',
      });
    }
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});
