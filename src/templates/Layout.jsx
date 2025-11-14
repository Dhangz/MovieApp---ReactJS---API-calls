import Header from "./Header"
import SideMenu from "./SideMenu"
import Footer from "./Footer"

export default function Layout({children}) {


  return (
    <>
      <Header/>
        <SideMenu/>
         <section className="px-6 py-12 max-w-7xl mx-auto"> 
                    {children}
        </section>
        <Footer/>   
    </>
  )
}
