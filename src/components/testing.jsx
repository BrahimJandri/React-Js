export default function Test() {

    const names = ["Alice", "Bob", "Charlie", "Diana"];

    return (
        <main>
            <h2>Testing Component</h2>
            <ul>
                {names.map((name, index) => (
                    <li key={index}>{name}</li>
                ))}
            </ul>
        </main>
    );
}