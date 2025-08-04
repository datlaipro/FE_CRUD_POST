import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  CircularProgress,
  InputLabel,
} from '@mui/material';
import PhotoIcon from '@mui/icons-material/Photo';

export default function EditPost() {
  const [id, setId] = useState(localStorage.getItem("idPost"));
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    content: '',
    category: '',
    thumbnail: null,
    oldThumbnail: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(`https://project-crud-blog-reactjs-express.onrender.com/api/getPostID/${id}`, {
          withCredentials: true,
        });
        const { title, content, category, thumbnail } = res.data;
        setForm({ title, content, category, thumbnail: null, oldThumbnail: thumbnail });
      } catch (error) {
        console.error(error);
        alert('❌ Không thể tải bài viết');
      }
    };

    fetchPost();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, thumbnail: e.target.files[0] });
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
      await axios.put(`https://project-crud-blog-reactjs-express.onrender.com/api/fixPost/${id}`, formData, {
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      alert('✅ Bài viết đã được cập nhật!');
      navigate('/post'); // điều hướng về danh sách bài viết
    } catch (error) {
      console.error(error);
      alert('❌ Cập nhật thất bại');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ p: 4, mt: 6 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          ✏️ Chỉnh sửa bài viết
        </Typography>

        <Box component="form" onSubmit={handleSubmit} noValidate autoComplete="off">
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
            margin="normal"
            multiline
            rows={6}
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
                gap: 2,
              }}
            >
              {form.oldThumbnail && !form.thumbnail && (
                <img
                  src={form.oldThumbnail}
                  alt="Thumbnail cũ"
                  style={{ height: 120, borderRadius: 8 }}
                />
              )}

              <Box display="flex" alignItems="center" gap={2}>
                <PhotoIcon sx={{ color: 'gray', fontSize: 40 }} />
                <input type="file" accept="image/*" onChange={handleFileChange} />
              </Box>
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
              {isSubmitting ? 'Đang cập nhật...' : 'Lưu thay đổi'}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}
