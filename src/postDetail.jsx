import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import {
  Box,
  Container,
  Typography,
  Paper,
} from '@mui/material';

export default function StoryDetail() {
 const [id, setId] = useState(localStorage.getItem("idPost"));
  const [story, setStory] = useState(null);

  useEffect(() => {
    const fetchStory = async () => {
      try {
        const res = await axios.get(`https://project-crud-blog-reactjs-express.onrender.com/api/getPostID/${id}`, {
          withCredentials: true,
        });
        setStory(res.data);
      } catch (err) {
        console.error('❌ Lỗi khi lấy bài viết:', err);
      }
    };

    fetchStory();
  }, [id]);

  if (!story)
    return (
      <Typography align="center" mt={10} color="text.secondary">
        Đang tải bài viết...
      </Typography>
    );

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        {/* Tiêu đề */}
        <Typography variant="h4" fontWeight="bold" gutterBottom color="text.primary">
          {story.title}
        </Typography>

        {/* Ảnh thumbnail */}
        {story.thumbnail && (
          <Box display="flex" justifyContent="center" mb={4}>
            <Box
              component="img"
              src={story.thumbnail}
              alt={story.title}
              sx={{
                borderRadius: 2,
                maxHeight: 400,
                objectFit: 'contain',
                width: '100%',
                maxWidth: '100%',
              }}
            />
          </Box>
        )}

        {/* Nội dung */}
        <Box sx={{ typography: 'body1', textAlign: 'justify', color: 'text.primary' }}>
          {story.content.split('\n').map((para, index) => (
            <Typography paragraph key={index} sx={{ mb: 2 }}>
              {para}
            </Typography>
          ))}
        </Box>

        {/* Danh mục */}
        <Typography variant="body2" mt={4} color="text.secondary" fontStyle="italic">
          🏷️ Thể loại:{' '}
          <Box component="span" fontWeight="medium" color="text.primary">
            {story.category}
          </Box>
        </Typography>
      </Paper>
    </Container>
  );
}
