import Footer from "./components/footer"
import Header from "./components/header"
import Home from "./components/home"
import JSXRulles from "./components/JSXrules"
import MainContent from "./components/MainContent"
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
  </div>
}

export default App