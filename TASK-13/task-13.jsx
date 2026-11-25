function ProductCard(props) {
    return (
        <div style={{border: "1px solid black", padding: "15px", margin: "10px", width: "200px"}}>
            <img src={props.image} width="150" height="120" />
            <h2>{props.title}</h2>
            <p>{props.description}</p>
        </div>
    );
}

function App() {
    return (
        <div>
            <h1>My Products</h1>

            <ProductCard
                image="https://via.placeholder.com/150"
                title="Laptop"
                description="This is a good laptop."
            />

            <ProductCard
                image="https://via.placeholder.com/150"
                title="Mobile"
                description="This is a good mobile."
            />

            <ProductCard
                image="https://via.placeholder.com/150"
                title="Headphones"
                description="This is a good headphone."
            />
        </div>
    );
}
export default App;
