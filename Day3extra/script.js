const fetchBtn = document.getElementById('fetchBtn');
const postsContainer = document.getElementById('postsContainer');

async function fetchPosts() {
    postsContainer.innerHTML = 'Loading...';

    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
        const data = await response.json();

        postsContainer.innerHTML = '';

        data.forEach(post => {
           const postDiv = document.createElement('div');
           postDiv.className = 'post';
           postDiv.innerHTML = `<h3>${post.title}</h3><p>${post.body}</p>`;
           postsContainer.appendChild(postDiv);
        });
    } 
    catch(error) {
        postsContainer.innerHTML = 'Something went wrong!';
        console.error(error);
    }
}

fetchBtn.addEventListener('click', fetchPosts);