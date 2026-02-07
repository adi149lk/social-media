import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Header from "./components/header";
import Footer from "./components/footer";
import Sidebar from "./components/sidebar";
import Form from "./components/form";
import PostList from "./components/postList";
import { useState } from "react";
import PostListProvider from "./store/postStore";

function App() {
  const [selectedTab, setSelectedTab] = useState("Home");
  return (
    <PostListProvider>
      <div className="main">
        <Sidebar
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        ></Sidebar>
        <div className="content">
          <Header></Header>
          <div className="content2">
            {selectedTab === "Home" ? <PostList></PostList> : <Form></Form>}
          </div>

          <Footer></Footer>
        </div>
      </div>
    </PostListProvider>
  );
}

export default App;
