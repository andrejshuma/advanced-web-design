class User {
    constructor(id, name, username, email, address, phone, website, company) {
        this.id = id;
        this.name = name;
        this.username = username;
        this.email = email;
        this.address = address;
        this.phone = phone;
        this.website = website;
        this.company = company;
    }
}

class Post {
    constructor(userId, id, title, body) {
        this.userId = userId;
        this.id = id;
        this.title = title;
        this.body = body;
    }
    summary() {
        if(this.body.length > 30) {
            return this.body.substring(0, 30) + '...';
        }
        else {
            return this.body;
        }
    }
}

async function fetchData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

async function parseUsers() {
    const data = await fetchData("https://jsonplaceholder.typicode.com/users")
    let users = []
    data.forEach(user => users.push(new User(user.id,user.name,user.username,user.email,user.address,user.phone,user.website,user.company)))
    return users
}

async function parsePosts() {
    const data = await fetchData("https://jsonplaceholder.typicode.com/posts")
    let posts = []
    data.forEach(post => posts.push(new Post(post.userId,post.id,post.title,post.body)))
    return posts
}
function countPosts(posts, users) {
    users.forEach(user => {
        let count = 0
        posts.forEach(post => {
            if(post.userId === user.id) {
                count++
            }
        });
        user.postCount = count
    })
    let usersSorted = users.sort((a, b) => b.postCount - a.postCount);

    usersSorted.forEach(user => {
        console.log(`User ${user.username} has ${user.postCount} posts.`);
    });
}

let users = await parseUsers()
let posts = await parsePosts()


const postscontainingQui = posts.filter(post => post.title.toLowerCase().includes('qui') || post.body.toLowerCase().includes('qui') )

console.log(`Number of posts containing 'qui': ${postscontainingQui.length}`);

const postsWith20CharTitles = posts.filter(post => post.body.length > 20)

console.log(`Number of posts with more than 20 characters in the body: ${postsWith20CharTitles.length}`);

let authorIds = new Set(posts.map(post => post.userId));
let userIds = users.map(user => user.id);

authorIds = Array.from(authorIds);

let everyUserHasPost = userIds.every(userId => {
    return authorIds.includes(userId)
})

console.log(`Every user have at least one post? ${everyUserHasPost}`);


countPosts(posts, users);