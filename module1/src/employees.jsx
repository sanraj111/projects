

const employees = [
    { id: 1, name: 'John Smith', position: 'Developer' },
    { id: 2, name: 'Jane Doe', position: 'Designer' },
    { id: 3, name: 'Bob Johnson', position: 'Manager' },
    { id: 4, name: 'Sanraj Bhosale', position: 'Student' }
];

const App = () => (
    <div>
        <h1>Employee List</h1>
        <ul>
            {employees.map(emp => (
                <li key={emp.id}>{emp.name} - {emp.position}</li>
            ))}
        </ul>
    </div>
);

ReactDOM.render(<App />, document.getElementById('root'));