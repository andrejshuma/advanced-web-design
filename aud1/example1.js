let users = [
    { "user": "barney", "active": false },
    { "user": "fred", "active": false },
    { "user": "pebbles", "active": true }
]

function dropUntil(users, isUserActive){
    return users.filter(user => isUserActive(user))
}

function isUserActive(user){
    return user.active;
}

console.log(dropUntil(users,isUserActive))