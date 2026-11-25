function Hello() {
    return <h2>Hello World!</h2>;
}
function App() {
    let name = "Lokesh";
    let age = 19;
    return (
        <div>
            <h1>My First React App</h1>
            <Hello />
            <h3>Welcome {name}</h3>
            <h3>My Age is {age}</h3>
            <h3>Sum is {10 + 20}</h3>
        </div>
    );
}
export default App;
