import { useContext } from "react";
import Post from "./card";
import { pipee } from "../store/postStore";
import WelCome from "./welcom";
import Spinner from "./spiner";

const PostList = () => {
  const { postList, fetching, setFech, addIntialPost } = useContext(pipee);

  const getPost = () => {
    setFech(true);
    fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then((obj) => {
        addIntialPost(obj.posts);
        setFech(false);
      });
  };

  return (
    <>
      {postList.length == 0 && <WelCome getPost={getPost} />}

      {postList.length == 0 && fetching === true && <Spinner />}
      {postList.map((el) => (
        <Post key={el.id} el={el} />
      ))}
    </>
  );
};
export default PostList;
