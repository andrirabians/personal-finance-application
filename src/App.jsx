import { useState } from "react"
import List from "./components/List"
import { ToastContainer, toast } from 'react-toastify'
import {ErrorMessage, Field, Form, Formik} from 'formik'
import * as Yup from 'yup'
import clsx from "clsx"

const validationSchema = Yup.object().shape({
  title: Yup.string().min(4, 'Title must be at least 4 characters').max(50, 'Title must be at most 50 characters').required('Title is required'),
  nominal: Yup.number().required('Nominal is required').min(100, "Nominal cannot be less than 100 Rupiah").typeError("Nominal must be a number"),
  date: Yup.date().required('Date is required').typeError('Invalid date format'),
  moneyflow: Yup.string().required('Transaction must be selected')
})

function App() {
  const [showForm, setShowForm] = useState(false)
  const [key, setKey] = useState(0)
  const [totalFinance,setTotalFinance] =useState(0)
  const [initialValues, setInitialValues] = useState({
    id : "",
    title : "",
    nominal : "",
    date : "",
    moneyflow : ""
  })

  const postFinance = async(values) =>{
    const url = initialValues.id ? `https://6a1a809abc2f944754924d39.mockapi.io/api/Finance-List/${values.id}` : "https://6a1a809abc2f944754924d39.mockapi.io/api/Finance-List"

    try{
      const response = await fetch(url, {
        method : initialValues.id ? "PUT" : "POST",
        headers : {
          "Content-Type" : "application/json"
        },
        body : JSON.stringify(values)
      })
      if (response.ok) {
        toast(initialValues.id ? "Finance list updated successfully!" : "Finance list added successfully!", {autoClose:3000})
        setKey(key+1)
      }
    }catch(error){console.error("Error : ",error)}
    finally{
       setInitialValues({
        id :"",
        title : "",
        nominal : "",
        date : "",
        moneyflow : ""
       })
      setShowForm(false)
      }
    }
    
    
  return(
  <>
  <ToastContainer />
  
     <h1 className="flex justify-center text-3xl font-bold pt-9">Finance Management</h1>
     <section className="bg-gray-100 flex justify-between items-center w-1/2 mx-auto p-4 my-7">
      <p className="text-2xl">Finance List</p>
      <button className="bg-cyan-900 text-white p-2.5 rounded-xl hover:cursor-pointer" onClick={()=> {setShowForm(true); setInitialValues({
        id : "",
        title : "",
        nominal : "",
        date : "",
        moneyflow : ""
      });}}>Add Finance List</button>
     </section>
     <p className="font-bold text-md text-center">Total Finance : Rp. {new Intl.NumberFormat("id-ID").format(totalFinance)}</p>
     <List setShowForm={setShowForm} refreshKey={key}  setDataInput={setInitialValues} setTotalFinance={setTotalFinance} />

     {showForm && <div className="flex fixed top-0 bottom-0 left-0 right-0 z-10 bg-black/50 justify-center items-center">
     <div className="bg-gray-300 w-2/3 h-1/2 rounded-xl px-10">
      <div className="flex justify-between items-start">
        <h2 className="ml-4 mt-2 text-2xl font-bold">{initialValues.id ? "Edit Transaction Activity" :"Transaction Activity" }</h2>
        <button onClick={() => {
          setShowForm(false);
        }} className="text-3xl mt-2 mr-4">&times;</button>
      </div>
      <Formik initialValues={initialValues} onSubmit={postFinance} validationSchema={validationSchema}> 
        {(errors, touched)=> <Form>
          <div className="mt-3 h-20 flex flex-col gap-2 w-full">
            <label htmlFor="title">Transaction title</label>
            <Field name="title" type="text" className={clsx("border rounded-md",{"border-red-600" : errors.title && touched.title})}/>
            {errors.title && touched.title ? (<div className="text-red-600 text-sm">{errors.title}</div>): null}
            <ErrorMessage name="title" className="text-red-600 text-sm" component="span"/>
          </div>
          <div className="mt-3 h-20 flex flex-col gap-2 w-full">
            <label htmlFor="nominal">Nominal : </label>
            <Field name="nominal" type="number" className={clsx("border rounded-md",{"border-red-600" : errors.nominal && touched.nominal})}/>
            {errors.nominal && touched.nominal ? (<div className="text-red-600 text-sm">{errors.nominal}</div>): null}
            <ErrorMessage name="nominal" className="text-red-600 text-sm" component="span"/>
          </div>
        <div className="mt-3 h-20 flex flex-col gap-2 w-full">
          <label htmlFor="date">Date : </label>
          <Field name="date" type="date" className={clsx("border rounded-md",{"border-red-600" : errors.date && touched.date})}/>
          {errors.date && touched.date ? (<div className="text-red-600 text-sm">{errors.date}</div>): null}
          <ErrorMessage name="date" className="text-red-600 text-sm" component="span"/>
        </div>
        <div className="mt-3 h-20 flex flex-col gap-2 w-full">
          <label htmlFor="moneyflow">Transaction Type</label>
          <Field as="select" name="moneyflow" className={clsx("border rounded-md",{"border-red-600" : errors.moneyflow && touched.moneyflow})}>
            <option value="">Choose Type</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </Field>
          {errors.moneyflow && touched.moneyflow ? (<div className="text-red-600 text-sm">{errors.moneyflow}</div>): null}
          <ErrorMessage name="moneyflow" className="text-red-600 text-sm" component="span"/>
        </div>
        <button type="submit" className="w-full mt-4 bg-cyan-900 text-white p-2.5 rounded-xl">Save</button>
          </Form>}
          
      </Formik>
     </div>
     
     </div>}
  </>
  )
}

export default App
