function Card(){
    return(
<div className="flex-wrap w-full  ">
    <div className=" flex gap-3   ">
        <div className="h-50 w-1/2 bg-[#E5E2E7] rounded-2xl flex justify justify-between flex-col shadow  ">
            <div className=" flex justify-between p-5">
                <div>icon</div>
                <div>Users</div>

            </div>
            <div className="px-5 pb-5">
                
                <h1 className="font-bold text-2xl">120</h1>
                <p>Total users</p>
            </div>
            

        </div>

        {/* card 2 */}
        <div className="h-50 w-1/2  bg-[#E5E2E7] rounded-2xl flex justify justify-between flex-col shadow ">
            <div className=" flex justify-between p-5">
                <div>icon</div>
                <div>Active</div>

            </div>
            <div className="px-5 pb-5">
                
                <h1 className="font-bold text-2xl">85</h1>
                <p>Active users</p>
            </div>
            

        </div>
    </div>
       {/* card3 */}
    
    <div className="  flex  gap-3 mt-5 w-full ">
        
        <div className="h-50 w-1/2 bg-[#E5E2E7] rounded-2xl flex justify justify-between flex-col shadow ">
            <div className=" flex justify-between p-5">
                <div>icon</div>
                <div>Inactive</div>

            </div>
            <div className="px-5 pb-5">
                
                <h1 className="font-bold text-2xl">35</h1>
                <p>Inactive User </p>
            </div>
            

        </div>

        {/* card4 */}

        <div className="h-50 w-1/2 bg-[#E5E2E7] rounded-2xl flex justify justify-between flex-col shadow ">
            <div className=" flex justify-between p-5">
                <div>icon</div>
                <div>Gender</div>

            </div>
            <div className="px-5 pb-5">
                
                <h1 className="font-bold text-2xl">65/55</h1>
                <p>Male/Female</p>
            </div>
            

        </div>
    </div>
    </div>
    )
}

export default Card
