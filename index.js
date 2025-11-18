// index.js
import express from 'express';

const app = express();
const port = process.env.PORT || 3000;

//token
const API_SECRET = "12token12345_SUPER_SECRET_TOKEN";

app.get('/', (req, res) => {
  res.send('Server is running');
});

app.get('/debug-secret', (req, res) => {
  res.json({
    message: "",
    secret: API_SECRET,
  });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port10}`);
});
