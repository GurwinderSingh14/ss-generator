import Navbar from '../../components/Navbar'
import '../../styles/globals.css'

export default function LayoutTwo({ children }) {
  return (
    <>
      <Navbar />
      <main className="layout-two">
        {children}
      </main>
    </>
  )
}