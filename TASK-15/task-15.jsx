import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
function Home() {
    return <h1>Welcome to Home Page</h1>;
}
function About() {
    return <h1>This is About Page</h1>;
}
function Blog() {
    return <h1>Welcome to Blog Page</h1>;
}
function App() {
    return (
        <BrowserRouter>
            <div>
                <h1>My React Website</h1>
                <nav>
                    <Link to="/">Home</Link> |{" "}
                    <Link to="/about">About</Link> |{" "}
                    <Link to="/blog">Blog</Link>
                </nav>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/blog" element={<Blog />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}
export default App;
