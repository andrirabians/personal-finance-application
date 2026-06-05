import { useEffect, useState } from "react"
import FinanceCard from "./FinanceCard"

const List = ({refreshKey, setShowForm, setEditForm, setDataInput,setTotalFinance}) => {
    const [finance, setFinance] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    const url = `https://6a1a809abc2f944754924d39.mockapi.io/api/Finance-List/`

    const getFinance = async() => {
      try{
        setIsLoading(true)
        const response = await fetch(url);
        const data = await response.json();
        
        const sorted =data.sort((a, b) => new Date(b.date) - new Date(a.date))
        setFinance(sorted)
        const total = sorted.reduce((acc,currentValue)=> {return currentValue.moneyflow==="income"? acc + Number(currentValue.nominal) : Number(acc-currentValue.nominal)},0)
        setTotalFinance(total)
      }catch(error){
        console.error("Error : ", error)
      }finally{
        setIsLoading(false)
      }}
useEffect(()=>{
    getFinance()
},[refreshKey])
  
  return (
      <div>
      {finance.map((item)=> <FinanceCard setEditForm={setEditForm} setShowForm={setShowForm} key={item.id} item={item} onDelete={getFinance} setDataInput={setDataInput} />)}
      
      {(finance.length===0 && !isLoading)&&<p className="text-center mt-4">No List Available, Please input your finance list</p>}
      
      {isLoading && <div className="flex flex-col items-center">
        <div className="bg-gray-300 w-2/3 h-28 mt-4 rounded-xl animate-pulse"></div>
        <div className="bg-gray-300 w-2/3 h-28 mt-4 rounded-xl animate-pulse"></div>
        <div className="bg-gray-300 w-2/3 h-28 mt-4 rounded-xl animate-pulse"></div>
        <div className="bg-gray-300 w-2/3 h-28 mt-4 rounded-xl animate-pulse"></div>
        <div className="bg-gray-300 w-2/3 h-28 mt-4 rounded-xl animate-pulse"></div>
        <div className="bg-gray-300 w-2/3 h-28 mt-4 rounded-xl animate-pulse"></div>
      </div>}

      </div>
  )
}

export default List