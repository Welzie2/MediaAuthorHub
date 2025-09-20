const express = require('express');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');

const app = express();
const PORT = process.env.PORT || 3001; // Changed to 3001 to avoid port conflict

// Set EJS as template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Use express-ejs-layouts
app.use(expressLayouts);
app.set('layout', 'layout'); // This tells it to use layout.ejs as the main layout

// Serve static files (CSS, images, etc.)
app.use(express.static(path.join(__dirname, 'public')));

// Middleware for parsing form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.render('index', { 
        title: 'Home - Professional Zookeeping',
        currentPage: 'home'
    });
});

app.get('/about', (req, res) => {
    res.render('about', { 
        title: 'About - Professional Zookeeping',
        currentPage: 'about'
    });
});

app.get('/zookeepers', (req, res) => {
    res.render('zookeepers', { 
        title: 'Meet Our Zookeepers - Professional Zookeeping',
        currentPage: 'zookeepers'
    });
});

app.get('/animals', (req, res) => {
    res.render('animals', { 
        title: 'Our Animals - Professional Zookeeping',
        currentPage: 'animals'
    });
});

app.get('/daily', (req, res) => {
    res.render('daily', { 
        title: 'Daily Life - Professional Zookeeping',
        currentPage: 'daily'
    });
});

app.get('/contact', (req, res) => {
    res.render('contact', { 
        title: 'Contact Us - Professional Zookeeping',
        currentPage: 'contact'
    });
});

// Handle contact form submission
app.post('/contact', (req, res) => {
    const { name, email, message } = req.body;
    console.log('Contact form submission:', { name, email, message });
    res.render('contact', { 
        title: 'Contact Us - Professional Zookeeping',
        currentPage: 'contact',
        success: 'Thank you for your message! We will get back to you soon.'
    });
});

app.listen(PORT, () => {
    console.log(`Zookeeper website running on http://localhost:${PORT}`);
}); 