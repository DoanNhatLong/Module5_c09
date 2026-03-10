import React, {useRef, useState} from "react";
import {Link} from "react-router-dom";
import ConfirmModal from "../utils/Modal.jsx";

function ListPlayer({players, onDelete, onSearch}){
    const inputRef=useRef(null)
    const [name,setName]=useState("")
    return (
        <div className="container">
            <div>
                <input placeholder="Tìm kiếm" ref={inputRef}/>
                <button onClick={()=>onSearch(inputRef.current.value)}> Search</button>
            </div>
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
                    <tr key={p.code} >
                        <td>{i+1}</td>
                        <td> {p.code}</td>
                        <td> {p.name}</td>
                        <td> {p.date}</td>
                        <td> {p.value}</td>
                        <td> {p.position}</td>
                        <td>
                            <Link to={'/player/detail'} className='btn btn-primary me-2'
                                  state={p}
                            > Detail
                            </Link>

                            <Link to={'/player/edit'} className='btn btn-warning me-2'
                                  state={p}
                            > Edit
                            </Link>

                            <ConfirmModal
                                message={`Bạn có chắc muốn xóa ${p.name}?`}
                                onConfirm={() => onDelete(p.code)}
                            />
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
            <Link to={'/player/add'} className='btn btn-success'
            > Thêm mới</Link>
        </div>
    )
}
export default ListPlayer;
