function Header(){
    return(
        <div className=" bg-gray-700 flex justify-between p-4 items-center">
           <div className="flex gap-2"> 
                <div className=" bg bg-green-400 border-2 p-2 rounded-2xl">Logo</div>
                <div className="text-white" >
                    <h1 className="text-xl font-bold">UserHub</h1>
                     <p className="text-sm">Management Dashboard</p>
                </div>
            </div>
            <div className="text-white text-sm cursor-pointer p-2 hover:opacity-75 ">
                <h3>contact us</h3>
            </div>
            
        </div>
    )


}

export default Header

