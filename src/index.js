export const students = [
    {id: 1, name: "Nguyen Van A", score: 8.5},
    {id: 2, name: "Tran Thi B", score: 7.2},
    {id: 3, name: "Le Van C", score: 9.1},
    {id: 4, name: "Pham Thi D", score: 6.8},
    {id: 5, name: "Hoang Van E", score: 8.9},
    {id: 6, name: "Vo Thi F", score: 7.5}
]

export const user = fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => console.log(data))
