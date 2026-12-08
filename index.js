const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

const postInfo = document.getElementById("post-info")
renderPosts()


function renderPosts() {
    let post = ""
    
    for (let i = 0; i < posts.length; i++) {
        post += `
            <div class="post-container">
                <div class="post-info">
                    <img src="${posts[i].avatar}" class="avatar"
                         alt="${posts[i].name} avatar">

                    <div class="info-container">
                        <p class="name">${posts[i].name}</p>
                        <p class="location">${posts[i].location}</p>
                    </div>
                </div>

                <img src="${posts[i].post}" class="post"
                     alt="${posts[i].name} post">

                <div class="icons">
                    <img src="images/heart.svg" class="icon heart" alt="heart icon">
                    <img src="images/icon-comment.png" class="icon" alt="comment icon">
                    <img src="images/icon-dm.png" class="icon" alt="dm icon">
                </div>

                <p class="likes">${posts[i].likes} likes</p>

                <p class="comment">
                    <span class="username">${posts[i].username}</span>
                    ${posts[i].comment}
                </p>
            </div>`
        
    }

    postInfo.innerHTML = post
    
   

}


document.querySelectorAll(".heart").forEach(function (heartIcon) {
    heartIcon.addEventListener("click", function () {
        if (heartIcon.getAttribute("src") === "images/heart-red.svg") {
            heartIcon.src = "images/heart.svg";
        } else {
            heartIcon.src = "images/heart-red.svg";
        }
    });
});




