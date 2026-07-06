import { useState } from 'react';

function ConditionalPractice() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [items, setItems] = useState([]);

    return (
        <div>
            {isLoggedIn ? (
             <p>Welcome back!</p>
            ): (
                <p>Please log in.</p>
            )}

            <button onClick= {() => setIsLoggedIn(!isLoggedIn)}>
              Toggle Login    
            </button> 

            <hr />
            {items.length === 0 ? (
                <p>No items yet.</p>
            ) : (
                <ul>{items.map((item,index) => <li key={index}>{item}</li>)}
                    </ul>
            )}       

            <button onClick={() => setItems([...items, 'Item ${items.length + 1}'])}>
            Add Item
            </button>
        </div>
    );
}
export default ConditionalPractice;