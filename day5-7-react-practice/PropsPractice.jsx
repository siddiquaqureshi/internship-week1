function Greeting(props) {
    return <h3>Hello, {props.name}! You are {props.age} years old.</h3>;
}

function PropsPractice() {
    return (
        <div>
            <Greeting name="Ali" age={21}/>
            <Greeting name="Sara" age={22}/>
        </div>
    );
}
export default PropsPractice;