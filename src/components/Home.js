import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
  // 컴포넌트 마운트 시 사용자 정보 가져오기
  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/user', {
          credentials: 'include' // 쿠키 포함
        });
        
        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
        } else {
          // 인증되지 않은 사용자는 로그인 페이지로 리다이렉트
          navigate('/login');
        }
      } catch (error) {
        console.error('사용자 정보 조회 에러:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchUserInfo();
  }, [navigate]);
  
  // 로그아웃 처리
  const handleLogout = async () => {
    try {
      await fetch('http://localhost:8080/logout', {
        method: 'POST',
        credentials: 'include'
      });
      
      // 로그아웃 후 로그인 페이지로 이동
      navigate('/login');
    } catch (error) {
      console.error('로그아웃 에러:', error);
    }
  };
  
  if (loading) {
    return <div className="loading">로딩 중...</div>;
  }
  
  return (
    <div className="home-container">
      <header>
        <h1>OAuth2 JWT 인증 예제</h1>
        <button onClick={handleLogout} className="logout-button">로그아웃</button>
      </header>
      
      {user && (
        <div className="user-info">
          <h2>사용자 정보</h2>
          <p><strong>이름:</strong> {user.username}</p>
          <p><strong>이메일:</strong> {user.email}</p>
          <p><strong>역할:</strong> {user.role}</p>
        </div>
      )}
      
      <div className="content">
        <h2>보호된 컨텐츠</h2>
        <p>이 페이지는 인증된 사용자만 볼 수 있습니다.</p>
      </div>
    </div>
  );
}

export default Home;