var products = [];

products.push({name: "rohith", price: 243, category: "Furniture", inStock: true});
products.push({ name: 'sabari', price: 247, category: 'Electronics', inStock: true });
products.push({ name: 'sanjith', price: 267, category: 'Food', inStock: true });
products.push({ name: 'shanjay', price: 277, category: 'Clothing', inStock: false });
products.push({ name: 'sivaramakrishnan', price: 291, category: 'Electronics', inStock: false });
products.push({name: "soorya", price: 294, category: "Mobile", inStock: true});


var editIndex = -1;

function displayProducts(productsToShow) {
    var container = document.getElementById("productContainer");
    container.innerHTML = "";

    var total = 0;

    for (var i = 0; i < productsToShow.length; i++) {
        var product = productsToShow[i];
        
        total = total + product.price;

        var stockText = "Out of Stock";
        if (product.inStock == true) {
            stockText = "In Stock";
        }

        var productHTML = "<div class='product'>";
        productHTML += "<h2>" + product.name + "</h2>";
        productHTML += "<p>₹" + product.price + "</p>";
        productHTML += "<p>" + product.category + "</p>";
        productHTML += "<p>" + stockText + "</p>";
        
        var originalIndex = products.indexOf(product);

        productHTML += "<button class='btn-edit' onclick='editProduct(" + originalIndex + ")'>Edit</button> ";
        productHTML += "<button class='btn-delete' onclick='deleteProduct(" + originalIndex + ")'>Delete</button>";
        productHTML += "</div>";

        container.innerHTML += productHTML;
    }

    document.getElementById("totalValue").innerHTML = "Total Value: ₹" + total;
}

function addProduct() {
    var name = document.getElementById("nameInput").value;
    var price = Number(document.getElementById("priceInput").value);
    var category = document.getElementById("categoryInput").value;
    var inStock = document.getElementById("stockInput").checked;

    if (name == "" || isNaN(price)) {
        alert("Please enter a valid name and price!");
        return;
    }

    if (editIndex == -1) {
        var newProduct = {
            name: name,
            price: price,
            category: category,
            inStock: inStock
        };
        products.push(newProduct);
    } else {
        products[editIndex].name = name;
        products[editIndex].price = price;
        products[editIndex].category = category;
        products[editIndex].inStock = inStock;
        
        editIndex = -1;
        document.getElementById("addBtn").innerHTML = "Add Product";
    }

    document.getElementById("nameInput").value = "";
    document.getElementById("priceInput").value = "";
    document.getElementById("categoryInput").value = "Electronics";
    document.getElementById("stockInput").checked = false;

    displayProducts(products);
}

function deleteProduct(index) {
    products.splice(index, 1);
    displayProducts(products);
}

function editProduct(index) {
    var product = products[index];

    document.getElementById("nameInput").value = product.name;
    document.getElementById("priceInput").value = product.price;
    document.getElementById("categoryInput").value = product.category;
    document.getElementById("stockInput").checked = product.inStock;

    editIndex = index;
    
    document.getElementById("addBtn").innerHTML = "Update Product";
}

function searchProduct() {
    var searchText = document.getElementById("searchInput").value.toLowerCase();
    var filteredProducts = [];

    for (var i = 0; i < products.length; i++) {
        var productName = products[i].name.toLowerCase();
        
        if (productName.includes(searchText)) {
            filteredProducts.push(products[i]);
        }
    }

    displayProducts(filteredProducts);
}

function filterProduct() {
    var selectedCategory = document.getElementById("filterCategory").value;
    var filteredProducts = [];

    if (selectedCategory == "All") {
        displayProducts(products);
        return;
    }

    for (var i = 0; i < products.length; i++) {
        if (products[i].category == selectedCategory) {
            filteredProducts.push(products[i]);
        }
    }

    displayProducts(filteredProducts);
}

function sortAscending() {
    products.sort(function(a, b) {
        return a.price - b.price;
    });
    displayProducts(products);
}

function sortDescending() {
    products.sort(function(a, b) {
        return b.price - a.price;
    });
    displayProducts(products);
}

displayProducts(products);





