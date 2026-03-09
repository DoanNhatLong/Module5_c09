
function DeletePlayer({player, onDelete}){

    const handleClick=() =>{
        const ok=confirm(` Bạn có muốn xóa ${player.name} không ?`);
        if (!ok) return;
        onDelete(player.code);
    }

    return (
        <div>
            <button className=" btn btn-danger"
            onClick={handleClick}
            >
                Xóa
            </button>
        </div>
    )
}

export default DeletePlayer