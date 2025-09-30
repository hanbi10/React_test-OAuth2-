import './App.css';

// src/App.js

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// 로그인 페이지와 홈 페이지 컴포넌트 임포트
import Login from './components/Login';
import Home from './components/Home';

// CSS 스타일 파일 임포트
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        {/* 라우팅 설정: 경로에 따라 보여줄 컴포넌트 지정 */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;