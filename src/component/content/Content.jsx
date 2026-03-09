import React, {useEffect, useState} from "react";
import {ConfirmModal} from "../modal/modal.jsx";
import AddUser from "./AddUser.jsx";


function Content() {
    const [users, setUsers] = useState(() =>
        JSON.parse(localStorage.getItem("users") || "[]")
    );
    const [showModal, setShowModal] = useState(false);
    const [deleteUser, setDeleteUser] = useState(null);
    const handleConfirm = () => {
        setUsers(users => users.filter(user => user.id !== deleteUser.id));
        setShowModal(false);
        setDeleteUser(null);
    };

    const handleCancel = () => {
        setShowModal(false);
        setDeleteUser(null);
    };

    useEffect(() => {
        localStorage.setItem("users", JSON.stringify(users));
    }, [users]);

    useEffect(() => {
        if (users.length === 0) {
            fetch("https://jsonplaceholder.typicode.com/users")
                .then(res => res.json())
                .then(data => setUsers(data));
        }
    }, []);

    const handleDelete = (user) => {
        setDeleteUser(user)
        setShowModal(true);
    };

    const handleAddUser = (newUser) =>{
        setUsers(users=>[...users,newUser]);
    }

    return (
        <div className="container">

            <AddUser onAdd={handleAddUser} />

            <table>
                <thead>
                <tr>
                    <th>STT</th>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Zip code</th>
                    <th>Action</th>
                </tr>
                </thead>
                <tbody>
                {users.map((user, index) => (
                    <tr key={user.id}>
                        <td>{index + 1}</td>
                        <td>{user.name}</td>
                        <td>{user.username}</td>
                        <td>{user.address.zipcode}</td>
                        <td>
                            <button onClick={()=>handleDelete(user)}> Delete </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            <ConfirmModal
                show={showModal}
                message={`Bạn có chắc muốn xóa ${deleteUser?.name} ?`}
                onConfirm={handleConfirm}
                onCancel={handleCancel}
            />
        </div>
    )
}

export default Content;