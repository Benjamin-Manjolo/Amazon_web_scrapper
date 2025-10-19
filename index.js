const express = require('express');
const request = require('request-promise');


const app = express();
const PORT = process.env.PORT || 5000 ;

const apiKey = `71f5a85b5dba54d7e3f68cf78b0d067d`;
const baseUrl = `http://api.scraperapi.com?api_key=${apiKey}&autopase=true`;

app.use (express.json());

app.get('/',(req,res)=>{
    res.send('welcome to web scrapper API');
})

//Get product details
app.get('/products/:productId',async (req,res)=>{
    const {productId } = req.params;

    try {
        const response = await request(`${baseUrl}&url=https://www.amazon.com/dp/${productId}`);
        res.json.parse((response));
    } catch (error) {
        res.json(error); 
    }
})

//Get product review
app.get('/products/:productId/reviews',async (req,res)=>{
    const {productId } = req.params;

    try {
        const response = await request(`${baseUrl}&url=https://www.amazon.com/product-reviews/${productId}`);
        res.json.parse((response));
    } catch (error) {
        res.json(error); 
    }
})
//Get product offers
app.get('/products/:productId/offers',async (req,res)=>{
    const {productId } = req.params;

    try {
        const response = await request(`${baseUrl}&url=https://www.amazon.com/gp/offer-listing/${productId}`);
        res.json.parse((response));
    } catch (error) {
        res.json(error); 
    }
})

//Get search-results
app.get('/search/:searchQuery',async (req,res)=>{
    const {searchQuery } = req.params;

    try {
        const response = await request(`${baseUrl}&url=https://www.amazon.com/s?k=${searchQuery}`);
        res.json.parse((response));
    } catch (error) {
        res.json(error); 
    }
})
app.listen(PORT,()=>console.log(`server running on port ${PORT}`));