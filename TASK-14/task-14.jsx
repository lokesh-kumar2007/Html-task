import { useState } from 'react';
function App() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [result, setResult] = useState(false);
    function handleSubmit(e) {
        e.preventDefault();
        setResult(true);
    }
    return (
        <div>
            <h1>Contact Form</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <br /><br />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <br /><br />

                <textarea
                    placeholder="Enter Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />
                <br /><br />
                <button type="submit">Submit</button>
            </form>
            {result && (
                <div>
                    <h2>Submitted Details</h2>
                    <p>Name: {name}</p>
                    <p>Email: {email}</p>
                    <p>Message: {message}</p>
                </div>
            )}
        </div>
    );
}
export default App;
