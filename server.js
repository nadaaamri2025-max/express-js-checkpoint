// require express
const express = require('express')

// 2 create an instance of express
const app = express()
// configuration
app.set('view engine', 'ejs');
app.set('views', './views');
// middleware
app.use(express.static('public'))
// route
app.get('/', (req, res) => {
    res.render('home')
})
// page services
app.get('/services', (req, res) => {
    res.render('services')
})
// page contact
app.get('/contact', (req, res) => {
    res.render('contact')
})















// ---------------------fin de la page---------------------
// 3 declare a port number
const PORT = 3500

// 4 launch a server on the port number
app.listen(PORT, (err) => {
    err
        ? console.log(err)
        : console.log(`Server is running on port ${PORT}🐧`)
})