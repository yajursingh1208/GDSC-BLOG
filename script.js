// script.js
document.addEventListener('DOMContentLoaded', () => {
    const authForm = document.getElementById('auth-form');
    if (authForm) {
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            // Check if user exists in localStorage
            const storedUser = JSON.parse(localStorage.getItem('user'));

            if (e.submitter.id === 'login-btn') {
                // Handle Login
                if (storedUser && storedUser.email === email && storedUser.password === password) {
                    alert('Login successful!');
                    // Redirect to the home page or dashboard
                    window.location.href = 'index.html'; 
                } else {
                    alert('Invalid email or password.');
                }
            } else if (e.submitter.id === 'signup-btn') {
                // Handle Signup
                if (storedUser) {
                    alert('User already exists. Please login.');
                } else {
                    const newUser = { email, password };
                    localStorage.setItem('user', JSON.stringify(newUser));
                    alert('Signup successful! Please login.');
                }
            }
        });
    }
});
// Code for managing blog posts
const postForm = document.getElementById('post-form');
if (postForm) {
    postForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get post data from the form
        const title = document.getElementById('post-title').value;
        const category = document.getElementById('post-category').value;
        const tags = document.getElementById('post-tags').value.split(',').map(tag => tag.trim());
        const content = document.getElementById('post-content').value;

        // Create a new post object
        const newPost = {
            id: Date.now(), // Use a unique ID based on timestamp
            title,
            category,
            tags,
            content,
            comments: []
        };

        // Get existing posts from localStorage or initialize an empty array
        const posts = JSON.parse(localStorage.getItem('posts')) || [];
        
        // Add the new post to the array
        posts.push(newPost);
        
        // Save the updated array back to localStorage
        localStorage.setItem('posts', JSON.stringify(posts));

        alert('Post published successfully!');
        window.location.href = 'index.html'; // Redirect to the home page
    });
}

// Code for displaying posts on the homepage
const postsContainer = document.getElementById('posts-container');
if (postsContainer) {
    // Retrieve posts from localStorage
    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    
    // Clear any placeholder content
    postsContainer.innerHTML = ''; 

    // Loop through each post and create HTML elements
    posts.forEach(post => {
        const postCard = document.createElement('article');
        postCard.className = 'post-card';
        postCard.innerHTML = `
            <h3>${post.title}</h3>
            <p class="post-meta">Category: ${post.category} | Tags: ${post.tags.join(', ')}</p>
            <p class="post-summary">${post.content.substring(0, 150)}...</p>
            <a href="post.html?id=${post.id}" class="read-more">Read More</a>
        `;
        postsContainer.appendChild(postCard);
    });
}
// script.js (continued)

// Code for displaying a single post
const urlParams = new URLSearchParams(window.location.search);
const postId = parseInt(urlParams.get('id'));

const postTitleDisplay = document.getElementById('post-title-display');
const postMetaDisplay = document.getElementById('post-meta-display');
const postContentDisplay = document.getElementById('post-content-display');
const commentsContainer = document.getElementById('comments-container');
const commentForm = document.getElementById('comment-form');

if (postTitleDisplay && postId) {
    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    const post = posts.find(p => p.id === postId);

    if (post) {
        postTitleDisplay.textContent = post.title;
        postMetaDisplay.textContent = `Category: ${post.category} | Tags: ${post.tags.join(', ')}`;
        postContentDisplay.textContent = post.content;

        // Function to render comments
        const renderComments = () => {
            commentsContainer.innerHTML = '';
            post.comments.forEach(comment => {
                const commentElement = document.createElement('p');
                commentElement.textContent = comment;
                commentsContainer.appendChild(commentElement);
            });
        };

        renderComments(); // Display initial comments

        // Handle new comment submission
        commentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const commentText = document.getElementById('comment-text').value;
            post.comments.push(commentText);
            
            // Save updated posts array back to localStorage
            localStorage.setItem('posts', JSON.stringify(posts));
            
            // Re-render comments to show the new one
            renderComments();
            document.getElementById('comment-text').value = ''; // Clear the input field
        });
    } else {
        postTitleDisplay.textContent = 'Post Not Found';
    }
}