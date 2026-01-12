import { useState, useEffect } from "react";
import { getPosts } from "./api/postsApi";
import PostList from "./components/PostList";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    getPosts()
      .then((data) => {
        setPosts(data);
        setIsLoading(false);
      })
      .catch(() => {
        setError("Something went wrong while loading posts.");
        setIsLoading(false);
      });
  }, []);

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      style={{
        fontFamily: "Arial",
        padding: 20,
        maxWidth: 800,
        margin: "0 auto"
      }}
    >
      <h1>Content Dashboard</h1>

      <p>
        A simple dashboard that displays content from an external API. Built as a
        portfolio project using React.
      </p>

      <div style={{ width: "100%" }}>
        <input
          type="text"
          placeholder="Search posts..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          style={{
            width: "100%",
            padding: 10,
            marginTop: 10,
            marginBottom: 20,
            border: "1px solid #ccc",
            borderRadius: 8,
            boxSizing: "border-box"
          }}
        />

        {isLoading && <p>Loading posts...</p>}

        {error && <p style={{ color: "crimson" }}>{error}</p>}

        <PostList posts={filteredPosts} />
      </div>
    </div>
  );
}