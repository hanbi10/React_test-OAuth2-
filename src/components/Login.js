import React, { useState } from 'react';
import './Login.css';

function Login() {
  // 상태 관리
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  // 폼 제출 핸들러
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 서버에 로그인 요청
      const response = await fetch('http://localhost:8080/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
        credentials: 'include', // 쿠키 포함
      });
      
      if (response.ok) {
        window.location.href = '/'; // 로그인 성공 시 홈으로 리다이렉트
      } else {
        alert('로그인에 실패했습니다.');
      }
    } catch (error) {
      console.error('로그인 에러:', error);
      alert('서버 연결에 문제가 있습니다.');
    }
  };
  
  // OAuth2 로그인 처리
  const handleOAuthLogin = (provider) => {
    window.location.href = `http://localhost:8080/oauth2/authorization/${provider}`;
  };

  return (
    <div className="login-container">
      <h2>로그인</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">아이디</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">비밀번호</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="login-button">로그인</button>
      </form>
      
      <div className="oauth-container">
        <p>소셜 계정으로 로그인</p>
        <button 
          className="oauth-button google"
          onClick={() => handleOAuthLogin('google')}
        >
          Google로 로그인
        </button>
        <button 
          className="oauth-button naver"
          onClick={() => handleOAuthLogin('naver')}
        >
          Naver로 로그인
        </button>
        <button 
          className="oauth-button kakao"
          onClick={() => handleOAuthLogin('kakao')}
        >
          Kakao로 로그인
        </button>
      </div>
    </div>
  );
}

export default Login;