import PostItem from "./PostItem";

export default function PostList({ posts }) {
  if (posts.length === 0) {
    return <p>No results.</p>;
  }

  return (
    <ul style={{ padding: 0, marginTop: 0 }}>
      {posts.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}
    </ul>
  );
}