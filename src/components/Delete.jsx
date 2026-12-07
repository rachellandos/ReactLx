import { useState } from "react";

export default function Delete() {
    const [isActive, setActive] = useState(false);

    return (
        <div>
            {isActive ? (
                <div data-testid="alert" className="alert theme-danger" id="alert">
                    <h2>Are you sure?</h2>
                    <p>These changes can't be reverted!</p>
                    <button onClick={() => setActive(false)}>Proceed</button>
                </div>
            ) : (
                <button onClick={() => setActive(true)} className="btn-solid theme-danger">
                    Delete
                </button>
            )}
        </div>
    );
}