export default function UserList() {
    const users = [
        {id: 1, name: "Alice", age: 25 },
        {id: 2, name: "Bob", age: 30 },
        {id: 3, name: "Charlie", age: 35 },
    ];

    return (
        <div>
            <h1>User List</h1>
            {users.map(user => (
                <div key={users.id}>
                    <h2>Name: {user.name}</h2>     
                    <h2>Age: {user.age}</h2>     
                </div>
                ))} 
        </div>
    );
}