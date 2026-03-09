import axios from 'axios';
import { FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../api/auth';
import { isLoggedIn, saveAuth } from '../utils/auth';

export function RegisterPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [nickname, setNickname] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (isLoggedIn()) {
      navigate('/', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage('');

    try {
      const response = await register({ email, nickname, password });
      saveAuth(response.data.access_token, response.data.user);
      navigate('/', { replace: true });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErrorMessage(error.response?.data?.message ?? '注册失败，请检查输入内容。');
      } else {
        setErrorMessage('注册失败，请稍后重试。');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-card">
      <h1>注册</h1>
      <p className="page-desc">注册成功后自动登录，并跳转到商品列表页。</p>

      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          <span>邮箱</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="请输入邮箱"
            required
          />
        </label>

        <label>
          <span>昵称</span>
          <input
            type="text"
            value={nickname}
            onChange={(event) => setNickname(event.target.value)}
            placeholder="请输入昵称"
            required
          />
        </label>

        <label>
          <span>密码</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="请输入至少 6 位密码"
            minLength={6}
            required
          />
        </label>

        {errorMessage ? <div className="error-text">{errorMessage}</div> : null}

        <button className="primary-button" type="submit" disabled={submitting}>
          {submitting ? '注册中...' : '注册'}
        </button>
      </form>

      <p className="switch-text">
        已有账号？<Link to="/login">去登录</Link>
      </p>
    </div>
  );
}
