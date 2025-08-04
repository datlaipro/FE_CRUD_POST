import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Tabs,
  Tab,
  Alert,
  Link,
} from '@mui/material';

const AuthForm = () => {
  const [mode, setMode] = useState('login'); // login | register
  const [username, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = mode === 'login'
      ? 'https://project-crud-blog-reactjs-express.onrender.com/api/loginUser'
      : 'https://project-crud-blog-reactjs-express.onrender.com/api/createUser';

    const payload = mode === 'login'
      ? { username, password }
      : { name, username, password };

    try {
      const res = await axios.post(url, payload, {
        withCredentials: true,
      });
      setMessage(mode === 'login' ? 'Đăng nhập thành công ✅' : 'Đăng ký thành công 🎉');
      console.log(res.data);
      localStorage.setItem('login', res.data.username);
      navigate('/postList')// điều hướng đến trang bài viết sau khi đăng nhập/đăng ký thành công
    } catch (err) {
      setMessage(err.response?.data?.error || 'Lỗi xảy ra');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          mt: 8,
          p: 4,
          boxShadow: 3,
          borderRadius: 2,
          bgcolor: '#fff',
        }}
      >
        {/* Logo */}
        <Box textAlign="center" mb={2}>
          <Typography variant="h4" color="primary" fontWeight="bold">
            <svg width="48" height="48" fill="#6366F1" viewBox="0 0 24 24">
              <path d="M12 0C9 0 6 3 6 6s3 6 6 6 6-3 6-6-3-6-6-6z" />
            </svg>
          </Typography>
        </Box>

        {/* Tabs */}
        <Tabs
          value={mode}
          onChange={(e, newValue) => {
            setMode(newValue);
            setMessage('');
          }}
          centered
          sx={{ mb: 3 }}
        >
          <Tab label="Sign in" value="login" />
          <Tab label="Sign up" value="register" />
        </Tabs>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* {mode === 'register' && (
            <TextField
              label="Full name"
              fullWidth
              margin="normal"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )} */}

          <TextField
            label="Account"
            type="text"
            fullWidth
            margin="normal"
            value={username}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            helperText={
              mode === 'login' ? (
                <Link href="#" underline="hover" color="primary">
                  Forgot password?
                </Link>
              ) : ''
            }
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2, mb: 1 }}
          >
            {mode === 'login' ? 'Sign in' : 'Sign up'}
          </Button>
        </form>

        {/* Message */}
        {message && (
          <Alert severity="info" sx={{ mt: 2, textAlign: 'center' }}>
            {message}
          </Alert>
        )}

        {/* Switch mode */}
        <Typography variant="body2" align="center" sx={{ mt: 3 }}>
          {mode === 'login' ? (
            <>
              Not a member?{' '}
              <Button variant="text" onClick={() => setMode('register')}>
                Start a 14 day free trial
              </Button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <Button variant="text" onClick={() => setMode('login')}>
                Sign in here
              </Button>
            </>
          )}
        </Typography>
      </Box>
    </Container>
  );
};

export default AuthForm;
