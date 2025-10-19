const express = require('express');
const app = express();

// Middleware to parse URL-encoded bodies (from HTML forms)
app.use(express.urlencoded({ extended: true }));
// Serve static files from public directory
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.send('Hello, World!!1');
    });
    
     app.get('/api/courses', (req, res) => {
         res.send([1,2,3]);
     });
app.get ('/api/posts:year/:month', (req, res) => {
    res.send(req.params);
});

// Route to serve login page
app.get('/login', (req, res) => {
    res.sendFile(__dirname + '/public/login.html');
});

// Route to handle login form submission
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    // Simple authentication logic (replace with real logic as needed)
    if (username === 'admin' && password === 'password') {
        res.send('Login successful!');
    } else {
        res.send('Invalid credentials.');
    }
});

 
//PORT
 const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Listening on port ${port}...` );
});
