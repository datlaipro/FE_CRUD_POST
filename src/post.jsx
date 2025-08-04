import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Container,
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  InputLabel,
  CircularProgress,
} from '@mui/material';
import PhotoIcon from '@mui/icons-material/Photo';
import { useNavigate } from 'react-router-dom';
export default function Post() {
  const [form, setForm] = useState({
    title: '',
    content: '',
    category: '',
    thumbnail: null,
  });

  const [preview, setPreview] = useState(null); // 👈 Preview ảnh
  const [isSubmitting, setIsSubmitting] = useState(false);
const navigate = useNavigate();
  // Tạo và xoá preview URL khi thumbnail thay đổi
  useEffect(() => {
    if (!form.thumbnail) {
      setPreview(null);
      return;
    }

    const objectUrl = URL.createObjectURL(form.thumbnail);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl); // 💡 tránh rò rỉ bộ nhớ
  }, [form.thumbnail]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setForm({ ...form, thumbnail: file });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('content', form.content);
    formData.append('category', form.category);
    if (form.thumbnail) {
      formData.append('thumbnail', form.thumbnail);
    }

    try {
      const res = await axios.post('https://project-crud-blog-reactjs-express.onrender.com/api/createPost', formData, {
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      alert('✅ Bài viết đã được gửi thành công!');
      navigate('/postList'); // điều hướng đến danh sách bài viết
      console.log(res.data);
    } catch (error) {
      console.error(error);
      alert('❌ Gửi bài viết thất bại');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ p: 4, mt: 6 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          📝 Tạo bài viết mới
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          {/* Tiêu đề */}
          <TextField
            label="Tiêu đề bài viết"
            name="title"
            fullWidth
            required
            margin="normal"
            value={form.title}
            onChange={handleChange}
          />

          {/* Nội dung */}
          <TextField
            label="Nội dung"
            name="content"
            fullWidth
            required
            multiline
            rows={6}
            margin="normal"
            value={form.content}
            onChange={handleChange}
          />

          {/* Danh mục */}
          <TextField
            label="Danh mục"
            name="category"
            fullWidth
            required
            margin="normal"
            value={form.category}
            onChange={handleChange}
          />

          {/* Ảnh thumbnail */}
          <Box mt={3}>
            <InputLabel>Thumbnail</InputLabel>
            <Paper
              variant="outlined"
              sx={{
                mt: 1,
                p: 2,
                borderStyle: 'dashed',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
              }}
            >
              {preview ? (
                <img
                  src={preview}
                  alt="Preview thumbnail"
                  style={{ maxHeight: 160, borderRadius: 8 }}
                />
              ) : (
                <PhotoIcon sx={{ color: 'gray', fontSize: 40 }} />
              )}
              <input type="file" accept="image/*" onChange={handleFileChange} />
            </Paper>
          </Box>

          {/* Nút Submit */}
          <Box display="flex" justifyContent="flex-end" mt={4}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={isSubmitting}
              startIcon={isSubmitting ? <CircularProgress size={20} color="inherit" /> : null}
            >
              {isSubmitting ? 'Đang gửi...' : 'Đăng bài'}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}
