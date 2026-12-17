import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createProduct, getProduct, updateProduct } from "../services/api";
import { useApp } from "../context/AppContext";
import { PageHeader, Notice } from "./UI";
const blank={name:"",sku:"",categoryId:"",description:"",price:"",quantity:"0",image:"",status:"ACTIVE"};
export default function ProductForm() {
 const {id}=useParams(), edit=Boolean(id), navigate=useNavigate(), {categories,refresh}=useApp();
 const [form,setForm]=useState(blank),[error,setError]=useState(""),[saving,setSaving]=useState(false);
 useEffect(()=>{if(edit)getProduct(id).then(p=>setForm({...p,price:String(p.price),quantity:String(p.quantity)})).catch(e=>setError(e.message));},[id,edit]);
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 async function submit(e){e.preventDefault();setError("");
  if(!form.name.trim()||!form.sku.trim())return setError("Product name and SKU are required.");
  if(Number(form.price)<=0)return setError("Price must be greater than zero.");
  if(Number(form.quantity)<0)return setError("Quantity cannot be negative.");
  setSaving(true);try{const payload={...form,price:Number(form.price),quantity:Number(form.quantity)};edit?await updateProduct(id,payload):await createProduct(payload);await refresh();navigate("/products");}catch(err){setError(err.response?.data?.message||"Unable to save product.");}finally{setSaving(false);}
 }
 return <><PageHeader title={edit?"Edit product":"Add product"} subtitle="Enter the product information below."/><form className="form-card" onSubmit={submit}><Notice message={error}/><div className="form-grid">
 {["name","sku"].map(k=><label key={k}>{k==="name"?"Product name *":"SKU code *"}<input name={k} value={form[k]||""} onChange={change} placeholder={k==="name"?"e.g. Wireless Mouse":"e.g. ELE-MOU-001"}/></label>)}
 <label>Category<select name="categoryId" value={form.categoryId||""} onChange={change}><option value="">Select category</option>{categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
 <label>Price (₹) *<input name="price" type="number" min="0.01" step="0.01" value={form.price} onChange={change}/></label>
 <label>Available quantity *<input name="quantity" type="number" min="0" step="1" value={form.quantity} onChange={change}/></label>
 <label>Status<select name="status" value={form.status} onChange={change}><option>ACTIVE</option><option>INACTIVE</option></select></label>
 <label className="full">Image URL<input name="image" value={form.image||""} onChange={change} placeholder="https://..."/></label>
 <label className="full">Description<textarea name="description" rows="4" value={form.description||""} onChange={change}/></label>
 </div><div className="form-actions"><button type="button" className="btn secondary" onClick={()=>navigate("/products")}>Cancel</button><button className="btn primary" disabled={saving}>{saving?"Saving...":edit?"Save changes":"Create product"}</button></div></form></>;
}
