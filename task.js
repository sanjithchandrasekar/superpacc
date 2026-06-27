const products = [
    {
        id: 1,
        name: "Laptop",
        price: 60000,
        category: "Electronics",
        rating: 4.5,
        inStock: true,
    },
    {
        id: 2,
        name: "Mobile",
        price: 20000,
        category: "Electronics",
        rating: 4.2,
        inStock: false,
    },
    {
        id: 3,
        name: "Shoes",
        price: 3000,
        category: "Fashion",
        rating: 4.0,
        inStock: true,
    },
    {
        id: 4,
        name: "Watch",
        price: 5000,
        category: "Fashion",
        rating: 3.8,
        inStock: true,
    },
    {
        id: 5,
        name: "Headphones",
        price: 2500,
        category: "Electronics",
        rating: 4.3,
        inStock: true,
    },
    {
        id: 6,
        name: "T-shirt",
        price: 1000,
        category: "Fashion",
        rating: 3.5,
        inStock: false,
    },
];

// 1. Get all product names using map.
const productNames = products.map((product) => {
    return product.name;
});
console.log(productNames);

// 2. Get only prices using map.
const productPrices = products.map((product) => {
    return product.price;
});
console.log(productPrices);

// 3. Add 10% tax to each product price using map.
const productsWithTax = products.map((product) => {
    // Return a new object so we don't mutate the original
    return { ...product, price: product.price + (product.price * 0.1) };
});
console.log(productsWithTax);

// 4. Get products that are in stock using filter.
const inStockProducts = products.filter((product) => {
    return product.inStock === true;
});
console.log(inStockProducts);

// 5. Get products with price greater than 5000 using filter.
const expensiveProducts = products.filter((product) => {
    return product.price > 000;
});
console.log(expensiveProducts);

// 6. Get names of all Electronics products using filter + map.

const electronicsproduct =products.filter((product)=>{
    return product.category=="Electronics";
});
console.log(electronicsproduct);
// 7. Get total price of all products using reduce.
const totalprice = products.reduce((total,product)=>{
    return total+product.price;
},0);
console.log(totalprice);

// 8. Get total price of only in-stock products using filter + reduce.
const instocktotal=products.filter((product)=>{
    return product.inStock==true;
}).reduce((total,product)=>{
    return total+product.price;
},0);
console.log(instocktotal);
// 9. Get average rating of all products using reduce.
const averagerating=products.reduce((total,product)=>{
    return total+product.rating;
},0)/products.length;
console.log(averagerating)
// 10. Convert products into format: 'Name - Price' using map.
const productnameprice = products.map((product)=>{
    return product.name+" - "+product.price;
});
console.log(productnameprice);
// 11. Count how many products are in each category using reduce.
const countcategory=products.reduce((total,product)=>{
    return total+product.category;
},0);
console.log(countcategory);
// 12. Find the most expensive product using reduce.
const expensiveproduct=products.reduce((max,product)=>{
    return product.price>max.price?product:max;
});
console.log(expensiveproduct);

// 13. Get total price category-wise using reduce.
const categoryprice=products.reduce((total,product)=>{
    return total+product.price;
},0);
console.log(categoryprice);

// 14. Get only names of products with rating above 4 using filter + map.
const ratingabove4=products.filter((product)=>{
    return product.rating>4;
}).map((product)=>{
    return product.name;
});
console.log(ratingabove4);

// 15. Check if all products are in stock using reduce or every.
const allinstock=products.every((product)=>{
    return product.inStock==true;
});
console.log(allinstock);
// 16. Create a cart total with discount (if total > 50000 apply 10%) using reduce.
const carttotal=products.reduce((total,product)=>{
    return total+product.price;
},0);
console.log(carttotal);
// 17. Group products by category using reduce.
const categorywise=products.reduce((total,product)=>{
    return total+product.category;
},0);
console.log(categorywise);
// 18. Get the product with highest rating in each category.
const highestrating=products.reduce((max,product)=>{
    return product.rating>max.rating?product:max;
});
console.log(highestrating);

// 19. Get total stock value using reduce.
const totalstockvalue=products.reduce((total,product)=>{
    return total+product.price;
},0);
console.log(totalstockvalue);

// 20. Get total price of in-stock Electronics products using chaining.

