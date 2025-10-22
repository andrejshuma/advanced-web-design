function printCategorySummary(category, products) {
    let summary = {
        "count":0,
        "value":0,
    }
    products.forEach(product => {
        if(product.category === category){
            summary["count"] = ++summary["count"]
            summary["value"] = summary["value"] += (product.price * product.stock)
        }
    })

    console.log(category, summary)
}

async function fetchData(){


    try {
        let response = await fetch("https://dummyjson.com/products");

        if (response.ok) {
            let data = await response.json(); // Parse the response body as JSON
            let products = data.products;

            let categories = new Set(products.map(product => product.category).sort())
            console.log(categories)

            products.forEach(product => calculateAverageReviewRating(product))
            
            let productsSortedByReviewRatings = products.sort((p1,p2) => p1.averageReviewRating - p2.averageReviewRating)
            let productsWithLowestReviewRatings = productsSortedByReviewRatings.slice(0,3)
            let productsWithHighestReviewRatings =  productsSortedByReviewRatings.slice(productsSortedByReviewRatings.length-3)
            
            categories.forEach(category => printCategorySummary(category,products))

            let lowStockProductsSortedByStock = products.filter(product => product.stock < 10).sort((p1,p2) => p1.stock - p1.stock)
            //console.log(lowStockProductsSortedByStock.forEach(product => console.log(`Low stock: ${product.title}, stock: ${product.stock}`)))

            let productsWithBiggestDiscounts = products.sort((p1,p2) => p2.discountPercentage - p1.discountPercentage).slice(0,5)

            productsWithBiggestDiscounts.forEach(product => console.log(`${product.title} - ${product.price} - ${product.discountPercentage}%`))

        } else {
            console.error(`HTTP Error: ${response.status} ${response.statusText}`);
        }
    } catch (error) {
        console.error("Fetch error:", error); // Handle network or other errors
    }
}

function calculateAverageReviewRating(product) {
    if(product.reviews.length === 0)
        product.averageReviewRating = 0
    else{
        let sum =0
        product.reviews.forEach(review => {
            sum+=review.rating
        })
        product.averageReviewRating = sum/product.reviews.length
    }

}

fetchData()