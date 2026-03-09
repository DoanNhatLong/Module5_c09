import React, {useState} from "react";

function AddUser({onAdd}) {
    const [newUser, setNewUser] = useState({
        name: "",
        username: "",
        zipcode: ""
    });
    const [addForm, setAddForm] = useState(false);


    return (
        <div>
            <button className="btn btn-success"
                    onClick={()=>setAddForm(true)}
            > Thêm mới</button>
            { addForm && (
                <form>
                    <div>
                        <input placeholder="Name"/>
                    </div>

                    <div>
                        <input placeholder="Username"/>
                    </div>

                    <div>
                        <input placeholder="Zipcode"/>
                    </div>

                    <button type="submit">Add</button>

                    <button
                        type="button"
                        onClick={() => setAddForm(false)}
                    >
                        Cancel
                    </button>
                </form>
            )
            }

        </div>

    )
}

export default AddUser;