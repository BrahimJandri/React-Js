export default function ProductList() {
    const products = [
        {id: 1, name: "Laptop", price: 999 },
        {id: 2, name: "Smartphone", price: 699 },
        {id: 3, name: "Tablet", price: 499 },
    ];

    return (
        <div>
            <h1>Product List</h1>
            {products.map(products => (
                <div key={products.id}>
                    <h2>Product Name: {products.name}</h2>     
                    <h2>Price: ${products.price}</h2>
                </div>
            ))}
        </div>
    );
}