import {Routes, Route} from "react-router-dom";
import {useState} from "react";
import ListPlayer from "../component/ListComponent.jsx";
import AddComponent from "../component/AddComponent.jsx";
import DetailComponent from "../component/DetailComponent.jsx";
import EditComponent from "../component/EditComponent.jsx";
import useLocalStorage from "../utils/UseLocalStorage.js";
import * as service from "../service/Data.js";

function PlayerPage(){

    const [players,setPlayers] = useLocalStorage("players", service.getAll());
    const [keyword, setKeyword] = useState("");

    const handleAdd = (newPlayer)=>{
        setPlayers(service.addPlayer(newPlayer));
    }

    const handleDelete = (code)=>{
        setPlayers(service.deleteByCode(code));
    }

    const handleSave = (updatedPlayer)=>{
        setPlayers(service.updatePlayer(updatedPlayer));
    }

    const handleSearch = (name) =>{
        setKeyword(name)
    }

    const filteredPlayers = players.filter(p =>
        p.name.toLowerCase().includes(keyword.toLowerCase())
    );

    return(
        <Routes>
            <Route index element={
                <ListPlayer
                    players={filteredPlayers}
                    onDelete={handleDelete}
                    onSearch={handleSearch}
                />
            }/>

            <Route path="add" element={
                <AddComponent onAdd={handleAdd} players={players}/>
            }/>

            <Route path="detail" element={<DetailComponent/>}/>

            <Route path="edit" element={
                <EditComponent onEdit={handleSave}/>
            }/>
        </Routes>
    )
}

export default PlayerPage;