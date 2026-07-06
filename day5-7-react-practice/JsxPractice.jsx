function JsxPractice() {
    const name = "Siddiqua";
    const isStudent = true;

    return (
        <div>
            <h2>Hello, {name}!</h2>
            <p>2 + 2 = {2 + 2}</p>
            {isStudent && <p>You are currently a student.</p>}
        </div>
    );
}

export default JsxPractice;