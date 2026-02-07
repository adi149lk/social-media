import { createContext, useReducer, useState, useEffect } from "react";

export const pipee = createContext({
  postList: {},
  addPost: () => {},
  fetching: false,
  deletePost: () => {},
  setFech: () => {},
  addIntialPost: () => {},
});
const reducer = (currPost, action) => {
  let newPost = currPost;
  if (action.type === "DELETE_POST") {
    newPost = currPost.filter((el) => el.id !== action.payload.postId);
  } else if (action.type === "ADD_INITIAL_POST") {
    newPost = action.payload.posts;
  } else if (action.type === "ADD_POST") {
    newPost = [action.payload, ...currPost];
  }
  return newPost;
};
const PostListProvider = ({ children }) => {
  const [postList, dispatcher] = useReducer(reducer, []);
  let [fetching, setFech] = useState(false);

  const addPost = (post) => {
    dispatcher({
      type: "ADD_POST",
      payload: post,
    });
  };
  const addIntialPost = (posts) => {
    dispatcher({
      type: "ADD_INITIAL_POST",
      payload: {
        posts,
      },
    });
  };
  const deletePost = (id) => {
    dispatcher({
      type: "DELETE_POST",
      payload: {
        postId: id,
      },
    });
  };
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setFech(true);
    fetch("https://dummyjson.com/posts", { signal })
      .then((res) => res.json())
      .then((obj) => {
        addIntialPost(obj.posts);
        setFech(false);
      });

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <pipee.Provider
      value={{
        postList,
        addPost,
        fetching,
        deletePost,
        setFech,
        addIntialPost,
      }}
    >
      {children}
    </pipee.Provider>
  );
};
// const DEFAULT_POST_LIST = [
//   {
//     id: "1",
//     title: "Going to mumbai",
//     body: "Hii,frinds ,I am going to Mumbai for my vaction .Hope to enjoy a lot.peace out.",
//     reactions: 4,
//     userId: "user-9",
//     tags: ["mumbai", "vaction", "enjoying"],
//   },
//   {
//     id: "2",
//     title: "Pass hogei",
//     body: "4 saal mastii ke baad bhi ho geya pass .hard to believe",
//     reactions: 7,
//     userId: "user-4",
//     tags: ["exam", "graduating", "enjoying"],
//   },
// ];
export default PostListProvider;
