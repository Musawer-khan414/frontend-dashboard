
import Header from "../Components/header"
import Card from "../Components/card"
import Recordtable from "../Components/Recordtable"
import Footer from "../Components/footer"
function App() {
 

  return (
    <div>
     
     <Header />
     <div className="p-4 shadow mt-2 bg-[#eae1d4] ">
        <h1 className="font-bold text-xl">Dashboard overview</h1>
        <p className="text-sm"> Manage and review the All registered User</p>
     </div>
     <div className=" flex gap-4 p-3">
          <Card />
          
      </div>
    
      <div className="flex justify-between p-5 shadow bg-[#eae1d4]">
        <div className="">
            <h1 className="text-xl font-semibold">All users</h1>
            <p className="text-sm">some thing is written here</p>
        </div>
        <div>
          <button type="submit" className="border bg-[#3c79ea] p-2 rounded-xl cursor-pointer hover:opacity-90"> Add User</button>
        </div>

      </div>

      {/* table */}
      <div >
      <Recordtable/>
      </div>

      {/* Footer */}
    <div>
      <Footer/>
      </div>
      


    </div>
  )
}

export default App
