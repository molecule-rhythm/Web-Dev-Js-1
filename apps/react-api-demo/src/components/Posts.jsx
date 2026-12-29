import React, {useState, useEffect} from "react";
import { getPosts,deletePost
 } from "../services/postService";



 export default function Posts() {
    const [posts, setPosts] = useState([]); 

    useEffect(() => {
        getPosts().then((response) => {
            setPosts(response.data);
            console.log("response", response);})
            .catch((error) => {
                console.error("Error fetching posts:", error);
            });
      console.log("loading posts");
    }, []); 

    const handleDelete = (id) => {
        deletePost(id)
            .then(() => {   
                setPosts(posts.filter((post) => post.id !== id));
            })
            .catch((error) => {
                console.error("Error deleting post:", error);
            });
        }
    return (
        <div>
            <h1>Posts</h1>
            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                        <button onClick= {() => handleDelete(post.id)}>Delete</button>
                    </li>
                ))}
            </ul>   
        </div>
      );
    
}