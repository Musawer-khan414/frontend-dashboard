import users from "../src/data/users"

function Recordtable(){
return(

<div >
        <div className=" w-full shadow  mt-2 p-3  bg-[#E5E2E7] ">
            <h1 className=" font-bold text-xl"> User Record Table</h1>
            <p>  The table show the student record</p>
</div>

        <div className="mt-5  p-2 " >
        <table className="  w-full  ">

            <thead  className="shadow bg-gray-300">
                <tr >
                    <th className="py-3">ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Gender</th>
                    <th>City</th>
                    <th>Status</th>
                    <th>Date</th>
                    
                </tr>
            </thead>

            <tbody className="text-center ">
                {users.map((u) => (

                <tr key={u.id}>
                    <td className="p-2" >{u.id}</td>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.phone}</td>
                    <td>{u.gender}</td>
                    <td>{u.city}</td>
                    <td>{u.status}</td>
                    <td>{u.date}</td>
                   
                </tr>
                ))}

                

                
               
            </tbody>
        </table>
        </div>
</div>

)

}

export default Recordtable