import { useContext } from "react";
import { MdDeleteSweep } from "react-icons/md";
import { pipee } from "../store/postStore";
const Post = ({ el }) => {
  const { deletePost } = useContext(pipee);
  return (
    <div className="card post-card" style={{ width: "18rem" }}>
      {/* <img src="IMG_20241227_121839.png" className="card-img-top" alt="..." /> */}
      <div className="card-body">
        <h5 className="card-title">
          {el.title}
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            onClick={() => {
              deletePost(el.id);
            }}
          >
            <MdDeleteSweep />
          </span>
        </h5>
        <p className="card-text">{el.body}</p>
        {el.tags.map((t) => (
          <span className="badge text-bg-primary hastag" key={t}>
            {t}
          </span>
        ))}
        <div className="alert alert-success reactions" role="alert">
          This post has been reacted by {el.reactions.likes} people.
        </div>
      </div>
    </div>
  );
};
export default Post;
