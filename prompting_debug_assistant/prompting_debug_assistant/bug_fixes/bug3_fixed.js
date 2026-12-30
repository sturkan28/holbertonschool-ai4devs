const users = [
    { name: "Aylin", age: 19 },
    { name: "Murad", age: 20 },
    null,
    { name: "Leyla", age: 18 }
];

function displayNames(userList) {
    for (let i = 0; i < userList.length; i++) {
        if (userList[i] !== null) {
            const name = userList[i].name;
            console.log(name.toUpperCase());
        }
    }
}

displayNames(users);

console.log("All users displayed.");