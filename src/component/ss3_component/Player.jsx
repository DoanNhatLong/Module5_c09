import React, {useState} from "react";
import ReactDOM from "react-dom/client";
import playersData from "./Data.js";
import AddPlayer from "./AddPlayer.jsx";
import useLocalStorage from "./UseLocalStorage.js";
import DeletePlayer from "./DeletePlayer.jsx";
import SearchPlayer from "./SearchPlayer.jsx";



function Player (){
    const [players,setPlayers] = useLocalStorage("players",playersData)
    const [allPlayers] = useState(playersData)

    const handleAdd = (newPlayer) => {
        setPlayers(players => [...players, newPlayer]);
    };

    const handleDelete = (code)=>{
        setPlayers(prev => prev.filter(p=>p.code!==code));
    }

    const handleSearch = (name) =>{
        const result = allPlayers.filter(p =>
            p.name.toLowerCase().includes(name.toLowerCase())
        )
        setPlayers(result)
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
                            <DeletePlayer onDelete={handleDelete}
                            player = {p}
                            />
                        </td>
                    </tr>

                ))}
                </tbody>
            </table>

            <AddPlayer onAdd={handleAdd}/>

        </div>
    )
}
export default Player