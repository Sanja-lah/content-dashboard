export default function PostItem({ post }) {
    return (
        <li
            style={{
                listStyle: "none",
                padding: 12,
                marginBottom: 12,
                border: "1px solid #e0e0e0",
                borderRadius: 8,
                boxSizing: "border-box"
            }}
        >
            <h3 style={{ marginTop: 0 }}>{post.title}</h3>
            <p>{post.body}</p>
        </li>
    );
}