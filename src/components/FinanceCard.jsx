import { useState } from "react"
import { toast } from 'react-toastify';

const FinanceCard = ({item, onDelete, setShowForm, setEditForm, setDataInput}) => {
  const [deleteForm, setDeleteForm] =useState(false)

  const notify = () => toast("List has been deleted!", {autoClose:3000})
  const deleteFinance = async(id) => {
    const url = `https://6a1a809abc2f944754924d39.mockapi.io/api/Finance-List/${id}`
    try{
      const response = await fetch(url, {
        method : "DELETE"
      })
      if(response.ok){
      notify()
      onDelete()
    }
    } catch(error){
      console.error("Error : ", error)
    }finally{
      setDeleteForm(false)
    }
    
  }

  const clickCard = ()=>{
    setShowForm(true); 
    setEditForm(true); 
    setDataInput(
      {
        title: item.title,
        nominal: item.nominal,
        date: item.date,
        moneyflow: item.moneyflow,
        id: item.id
      }
    );}
  
  return (
    <>
    <div className="flex justify-center">
      <div className={`flex justify-between border-solid w-2/3 border-2 mt-4 mx-6 p-3 rounded-xl text-xl ${item.moneyflow === 'income' ? 'border-green-500' : 'border-red-500'}`}>
        <div>
          <p className="font-medium">Transaction Activity : {item.title}</p>
          <p>Nominal : Rp. {new Intl.NumberFormat("id-ID").format(item.nominal)}</p>
          <p className="text-gray-400">Date : {new Date(item.date).toLocaleDateString("id-ID")}</p>
        </div>
        <div className="flex items-start gap-4">
          <button className="hover:cursor-pointer" onClick={()=>setDeleteForm(true)}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
            </svg>
          </button>
          <button className="hover:cursor-pointer" onClick={clickCard}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
            </svg>
          </button>
        </div>
      </div>
    </div>
    {deleteForm && <div className="bg-black/50 fixed inset-0 z-50 flex justify-center items-center">
      <div className=" bg-linear-to-br from-white via-slate-400 to-slate-400 
                    w-full max-w-md h-60 
                    rounded-xl shadow-xl ">
                      <div className="flex flex-col justify-center items-center gap-15 h-full">
                        <h2 className="font-bold text-xl">Are you sure want to delete this?</h2>
                        <div className="flex gap-35">
                          <button type="button" onClick={()=>deleteFinance(item.id)} className="font-medium bg-red-700 rounded-xl h-8 w-20">Yes</button>
                          <button type="button" onClick={()=> setDeleteForm(false)}>No</button>
                        </div>
                      </div>
                      
      </div>
    </div>}
    </>
    
  )
}

export default FinanceCard