import React, { useEffect, useState } from "react";
import axios from "axios";
import "./postList.css";
import { IconButton, Menu, MenuItem } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useNavigate } from "react-router-dom";
const PostList = () => {
  const [id, setId] = useState(localStorage.getItem("login"));
  const [posts, setPosts] = useState([]);
  const [anchorEls, setAnchorEls] = useState({});
  const navigate = useNavigate();
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("https://project-crud-blog-reactjs-express.onrender.com/api/getAllPosts", {
          withCredentials: true,
        });
        setPosts(res.data);
      } catch (err) {
        console.error("Lỗi khi load bài viết:", err);
      }
    };

    fetchPosts();
  }, []);

  const handleMenuOpen = (event, postId) => {
    setAnchorEls((prev) => ({ ...prev, [postId]: event.currentTarget }));
  };

  const handleMenuClose = (postId) => {
    setAnchorEls((prev) => ({ ...prev, [postId]: null }));
  };

  const handleDelete = async (postId) => {
    try {
      await axios.delete(`https://project-crud-blog-reactjs-express.onrender.com/api/deletePost/${postId}`, {
        withCredentials: true,
      });
      setPosts((prev) => prev.filter((p) => p._id !== postId));
      handleMenuClose(postId);
    } catch (err) {
      console.error("Lỗi khi xoá bài viết:", err);
              alert("bạn không có quyền xóa bài viết này");

    }
  };

  return (
    <div className="post-container">
      <h2>Danh sách bài viết</h2>

      <div className="post-grid">
        {posts.map((post) => (
          <div className="post-card" key={post._id}>
            <img
              src={post.thumbnail}
              alt={post.title}
              className="post-thumbnail"
            />

            <div className="post-content">
              <div>
                <div
                  className="post-title"
                  onClick={() => {
                    navigate("/StoryDetail");
                    localStorage.setItem("idPost", post._id);
                  }}
                >
                  {post.title}
                </div>
                <div className="post-text">{post.content}</div>
              </div>

              <div className="post-meta">
                <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                <span>{post.category}</span>
              </div>

              <div className="post-meta" style={{ marginTop: 6 }}>
                <span style={{ color: "#1976d2", fontSize: "0.75rem" }}>
                  Tác giả: {post.author?.username || "Không rõ"}
                </span>
              </div>
            </div>

            <div style={{ position: "absolute", bottom: 8, right: 8 }}>
              <IconButton onClick={(e) => handleMenuOpen(e, post._id)}>
                <MoreVertIcon />
              </IconButton>
              <Menu
                anchorEl={anchorEls[post._id]}
                open={Boolean(anchorEls[post._id])}
                onClose={() => handleMenuClose(post._id)}
                anchorOrigin={{ vertical: "top", horizontal: "left" }}
                transformOrigin={{ vertical: "bottom", horizontal: "right" }}
              >
                <MenuItem
                  onClick={() => {
                    localStorage.setItem("idPost", post._id);
                    id ? navigate("/editPost") : navigate("/auth");
                  }}
                >
                  Sửa
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    id ? handleDelete(post._id) : navigate("/auth");
                  }}
                  sx={{ color: "red" }}
                >
                  Xoá
                </MenuItem>
              </Menu>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostList;
