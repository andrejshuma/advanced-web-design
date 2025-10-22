const users = [
    { id: 1, name: "Ana", email: "ana@example.com" },
    { id: 2, name: "Marko", email: "marko@example.com" },
    { id: 3, name: "Ana", email: "ana@example.com" },
    { id: 4, name: "Mila", email: "mila@example.com" },
    { id: 5, name: "John", email: "john@example.com" },
    { id: 6, name: "Jane", email: "jane@example.com" }
]

const filteredUsers = []
const emails = []

users.forEach(user =>{
    if(!emails.includes(user.email)){
        filteredUsers.push(user)
    }
    emails.push(user.email)
})

let filteredUsersNamesSorted = filteredUsers.map(user => user.name).sort().join(", ")
console.log(filteredUsersNamesSorted)