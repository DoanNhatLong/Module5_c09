
function DeletePlayer({player, onDelete}){

    return (
        <div>
            <button className=" btn btn-danger"
            onClick={()=>onDelete(player)}
            >
                Xóa
            </button>

        </div>
    )
}

export default DeletePlayer