import { useState } from "react"
import List from "./components/List"
import { ToastContainer, toast } from 'react-toastify'

function App() {
  const [editForm,setEditForm] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [key, setKey] = useState(0)
  const [dataInput, setDataInput] = useState({
    title : "",
    nominal : "",
    date : "",
    moneyflow : ""
  });
  const [focus, setFocus] = useState({
    title : false,
    nominal : false,
    date : false,
    moneyflow : false
  })
  const [totalFinance,setTotalFinance] =useState(0)
  

  const postFinance = async(e) =>{
    e.preventDefault()
    const url = editForm ? `https://6a1a809abc2f944754924d39.mockapi.io/api/Finance-List/${dataInput.id}` : "https://6a1a809abc2f944754924d39.mockapi.io/api/Finance-List"

    try{
      const response = await fetch(url, {
        method : editForm ? "PUT" : "POST",
        headers : {
          "Content-Type" : "application/json"
        },
        body : JSON.stringify(dataInput)
      })
      if (response.ok) {
        toast(editForm ? "Finance list updated successfully!" : "Finance list added successfully!", {autoClose:3000})
        setKey(key+1)
      }
    }catch(error){console.error("Error : ",error)}
    finally{
       setDataInput({
        title : "",
        nominal : "",
        date : "",
        moneyflow : ""
       })
       setFocus({
        title : false,
        nominal : false,
        date : false,
        moneyflow : false
       })
      setShowForm(false)
      setEditForm(false)}
    }
    
    
  return(
  <>
  <ToastContainer />
  
     <h1 className="flex justify-center text-3xl font-bold pt-9">Finance Management</h1>
     <section className="bg-gray-100 flex justify-between items-center w-1/2 mx-auto p-4 my-7">
      <p className="text-2xl">Finance List</p>
      <button className="bg-cyan-900 text-white p-2.5 rounded-xl hover:cursor-pointer" onClick={()=> {setShowForm(true); setEditForm(false);
      setDataInput({
      id: "",
      title: "",
      nominal: "",
      date: "",
      moneyflow: ""
    });
    setFocus({
      title: false,
      nominal: false,
      date: false,
      moneyflow: false
    });}}>Add Finance List</button>
     </section>
     <p className="font-bold text-md text-center">Total Finance : Rp. {new Intl.NumberFormat("id-ID").format(totalFinance)}</p>
     <List setShowForm={setShowForm} refreshKey={key} setEditForm={setEditForm} setDataInput={setDataInput} setTotalFinance={setTotalFinance} />

     {showForm && <div className="flex fixed top-0 bottom-0 left-0 right-0 z-10 bg-black/50 justify-center items-center">
     <div className="bg-gray-300 w-1/3 h-1/2 rounded-xl">
      <div className="flex justify-between items-start">
        <h2 className="ml-4 mt-2 text-2xl font-bold">{editForm? "Edit Transaction Activity" :"Transaction Activity" }</h2>
        <button onClick={() => {
          setFocus({
            title: false,
            nominal: false,
            date: false,
            moneyflow: false
          });
          setShowForm(false);
          setEditForm(false);
        }} className="text-3xl mt-2 mr-4">&times;</button>
      </div>
      <form action="" onSubmit={postFinance}>
        <div className="mt-3 h-20 flex flex-col ml-4.5 mr-10 gap-2 w-9/10">
          <label htmlFor="title">Transaction Title</label>
          <input onBlur={()=> setFocus({...focus, title:true})}  value={dataInput.title} onChange={(e)=> setDataInput({...dataInput, title: e.target.value})} type="text" name="title" className={`border rounded-md ${focus.title && dataInput.title === "" ? "border-red-500" : "focus:outline-cyan-700"} `} />
          {(focus.title && dataInput.title === "") && <p className="text-xs text-red-600 ">Title is required</p>}
        </div>
        <div className="mt-3 h-20 flex flex-col ml-4.5 mr-10 gap-2 w-9/10">
          <label htmlFor="nominal">Nominal : </label>
          <input onBlur={()=> setFocus({...focus, nominal:true})}  value={dataInput.nominal} onChange={(e)=> setDataInput({...dataInput, nominal: e.target.value})} type="number" name="nominal" className={`border rounded-md ${focus.nominal && dataInput.nominal === "" ? "border-red-500" : "focus:outline-cyan-700"} `}/>
          {(focus.nominal && dataInput.nominal === "") && <p className=" text-xs text-red-600">Nominal is required</p>}
        </div>
        <div className="mt-3 h-20 flex flex-col ml-4.5 mr-10 gap-2 w-9/10">
          <label htmlFor="date">Date : </label>
          <input onBlur={()=> setFocus({...focus, date:true})} value={dataInput.date} onChange={(e)=> setDataInput({...dataInput, date: e.target.value})} type="date" name="date" className={`border rounded-md ${focus.date && dataInput.date === "" ? "border-red-500" : "focus:outline-cyan-700"} `} />
          {(focus.date && dataInput.date === "") && <p className=" text-xs text-red-600">Date is required</p>}
        </div>
        <div className="mt-3 h-20 flex flex-col ml-4.5 mr-10 gap-2 w-9/10">
          <label htmlFor="moneyflow">Transaction Type</label>
          <select  onBlur={()=> setFocus({...focus, moneyflow:true})} value={dataInput.moneyflow} onChange={(e)=> setDataInput({...dataInput, moneyflow: e.target.value})} name="moneyflow" className={`border rounded-md ${focus.moneyflow && dataInput.moneyflow === "" ? "border-red-500" : "focus:outline-cyan-700"} `}>
            <option value="">Choose Type</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          {(focus.moneyflow && dataInput.moneyflow === "") && <p className="text-xs text-red-600">Transaction type is required</p>}
        </div>
        <button disabled={!dataInput.title || !dataInput.nominal || !dataInput.date || !dataInput.moneyflow} className="w-9/10 mx-4 mt-10 bg-cyan-900 text-white p-2.5 rounded-xl disabled:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-50" type="submit">Submit</button>
     </form>
     </div>
     
     </div>}
  </>
  )
}

export default App
