import React, {useState} from "react";
import ReactDOM from "react-dom/client";
import * as service from "./service/Data.js";
import AddPlayer from "./AddPlayer.jsx";
import useLocalStorage from "./service/UseLocalStorage.js";
import DeletePlayer from "./DeletePlayer.jsx";
import SearchPlayer from "./SearchPlayer.jsx";
import {ConfirmModal} from "./Modal.jsx";


function Player (){
    const [players,setPlayers] = useLocalStorage("players",service.getAll());
    const [showModal, setShowModal] = useState(false);
    const [selectedPlayer, setSelectedPlayer] = useState(null)

    const openModalDelete = (players) =>{
        setSelectedPlayer(players);
        setShowModal(true);
    }

    const confirmModalDelete = ()=>{
        if (!selectedPlayer) return;
        handleDelete(selectedPlayer.code)
        setShowModal(false)
        setSelectedPlayer(null)
    }

    const handleAdd = (newPlayer) => {
        setPlayers(players => [...players, newPlayer]);
        // setPlayers(service.addPlayer(newPlayer));
        // console.log(service.getAll())
    };

    const handleDelete = (code)=>{
        setPlayers(prev => prev.filter(p=>p.code!==code));
        // setPlayers(service.deleteByCode(code));
    }

    const handleSearch = (name) =>{
        setPlayers(service.searchPlayer(name))
    }

    return (
        <div className="container">
            <SearchPlayer onSearch={handleSearch}/>

            <table className="table table-striped">
                <thead>
                <tr>
                    <th>STT</th>
                    <th>Code</th>
                    <th>Name</th>
                    <th>Date</th>
                    <th>Value</th>
                    <th>Position</th>
                    <th>Action</th>
                </tr>
                </thead>
                <tbody>
                {players.map((p,i)=>(
                    <tr key={p.code}>
                        <td>{i+1}</td>
                        <td>{p.code}</td>
                        <td>{p.name}</td>
                        <td>{p.date}</td>
                        <td>{p.value}</td>
                        <td>{p.position}</td>
                        <td>
                            <DeletePlayer onDelete={openModalDelete}
                            player = {p}
                            />
                        </td>
                    </tr>

                ))}
                </tbody>
            </table>

            <AddPlayer onAdd={handleAdd}/>

            <ConfirmModal
                show={showModal}
                message={`Bạn có chắc muốn xóa ${selectedPlayer?.name}?`}
                onConfirm={confirmModalDelete}
                onCancel={() => setShowModal(false)}
            />


        </div>
    )
}
export default Player