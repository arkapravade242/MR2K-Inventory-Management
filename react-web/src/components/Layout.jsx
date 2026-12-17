import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, Package, Tags, Boxes, LogOut, Menu } from "lucide-react";
const links = [
  ["/", "Dashboard", LayoutDashboard], ["/products", "Products", Package],
  ["/categories", "Categories", Tags], ["/inventory", "Inventory", Boxes]
];
export default function Layout() {
  const navigate = useNavigate();
  return <div className="shell"><aside className="sidebar"><div className="brand"><span className="brand-mark">M</span><span>MR2K <small>INVENTORY</small></span></div><nav>{links.map(([to,label,Icon])=><NavLink key={to} to={to} end={to==="/"}><Icon size={18}/>{label}</NavLink>)}</nav><button className="logout" onClick={()=>{localStorage.removeItem("mr2k-user");navigate("/login");}}><LogOut size={17}/> Sign out</button></aside><main className="main"><header className="topbar"><div><Menu size={19}/><span>Inventory workspace</span></div><span className="avatar">AD</span></header><section className="content"><Outlet/></section></main></div>;
}
