import { useState } from "react";

function Input() {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [data, setData] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        setData({ name, age });
        setName("");
        setAge("");
    };

    return (
        <div>
            <h2>Simple Form</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <br /><br />

                <input
                    type="number"
                    placeholder="Enter Age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />
                <br /><br />

                <button type="submit">Submit</button>
            </form>

            {data && (
                <div>
                    <h3>Submitted Data</h3>
                    <p>Name: {data.name}</p>
                    <p>Age: {data.age}</p>
                </div>
            )}
        </div>
    );
}

export default Input;