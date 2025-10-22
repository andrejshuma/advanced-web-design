let products = [
    { id: 1, name: "Keyboard", price: 30, qty: 2, inStock: true },
    { id: 2, name: "Mouse", price: 15, qty: 1, inStock: false },
    { id: 3, name: "Monitor", price: 120, qty: 1, inStock: true },
    { id: 4, name: "Headphones", price: 45, qty: 3, inStock: true },
    { id: 5, name: "USB Cable", price: 8, qty: 5, inStock: false }
]

let productsInStock = products.filter(product => product.inStock)
let productsInStockByNmae = productsInStock.map(product => product.name)

let sum=0

products.forEach(product => sum+=product.price)