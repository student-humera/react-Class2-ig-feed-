import { useState } from "react";
import "./post.css";

function Post(props) {

  const [likes, setLikes] = useState(0);

  function handleLike() {
    setLikes(likes + 1);
}
  return (
    <div className="post-card">
      <img
        src={props.image}
        alt="post"
        className="post-image"
      />

      <h2>{props.author}</h2>

      <button onClick={handleLike}>
        ❤️ Like ({likes})
      </button>
    </div>
  );
}
export default Post;