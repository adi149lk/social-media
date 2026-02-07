import { useContext, useRef } from "react";
import { pipee } from "../store/postStore";

const Form = () => {
  const { addPost } = useContext(pipee);
  let userIdElement = useRef();
  let titleElement = useRef();
  let bodyElement = useRef();
  let reactionsElement = useRef();
  let tagsElement = useRef();

  const sumbitHandler = (e) => {
    e.preventDefault();
    const userId = userIdElement.current.value;
    const postTitle = titleElement.current.value;
    const postBody = bodyElement.current.value;
    const reactions = reactionsElement.current.value;
    const tags = tagsElement.current.value.split(" ");
    userIdElement.current.value = "";
    titleElement.current.value = "";
    bodyElement.current.value = "";
    reactionsElement.current.value = "";
    tagsElement.current.value = "";
    fetch("https://dummyjson.com/posts/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        body: postBody,
        reactions: { likes: reactions },
        tags: tags,
        title: postTitle,
        userId: userId,
      }),
    })
      .then((res) => res.json())
      .then((obj) => {
        addPost(obj);
      });
  };

  return (
    <form style={{ width: "40%" }} onSubmit={sumbitHandler}>
      <div className="mb-3">
        <label htmlFor="userId" className="form-label">
          Enter your user Id here
        </label>
        <input
          ref={userIdElement}
          type="text"
          className="form-control"
          id="userId"
          placeholder="your id"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="title" className="form-label">
          Post title
        </label>
        <input
          ref={titleElement}
          type="text"
          className="form-control"
          id="title"
          placeholder="How are you feeling today..."
        />
      </div>

      <div className="mb-3">
        <label htmlFor="body" className="form-label">
          Post content
        </label>
        <textarea
          ref={bodyElement}
          rows="3"
          type="text"
          className="form-control"
          id="body"
          placeholder="tell us more about you...."
        />
      </div>
      <div className="mb-3">
        <label htmlFor="reactions" className="form-label">
          Number reactions
        </label>
        <input
          ref={reactionsElement}
          type="text"
          className="form-control"
          id="reactions"
          placeholder="How many people recated to this post"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="tags" className="form-label">
          Enter your hashtags here
        </label>
        <input
          ref={tagsElement}
          type="text"
          className="form-control"
          id="tags"
          placeholder="Please enter tags using space"
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Post
      </button>
    </form>
  );
};
export default Form;
