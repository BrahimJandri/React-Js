import Footer from "./components/footer"
import Header from "./components/header"
import Home from "./components/home"
import JSXRulles from "./components/JSXrules"
import MainContent from "./components/MainContent"
import ProductList from "./components/ProductList"
import Test from "./components/testing"
import UserList from "./components/UserList"
import WelcomeMessage from "./components/WelcomeMessage"


const App = () => {
  return <div>
    <JSXRulles />
    <WelcomeMessage />
    <Header />
    <MainContent />
    <Footer />
    <Test />
    <Home/>
    <UserList />
    <br />
    <ProductList />
  </div>
}

export default App