const userDiv = document.getElementById("user");

async function getUser() {

    try {

        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const user = await response.json();

        userDiv.innerHTML = `
            <h2>${user.name}</h2>
            <p><strong>Username:</strong> ${user.username}</p>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
            <p><strong>Website:</strong> ${user.website}</p>
        `;

    } catch (error) {

        userDiv.innerHTML = `<p>${error.message}</p>`;
        console.error(error);

    }

}

getUser();