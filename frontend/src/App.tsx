import { FormEvent, useEffect, useMemo, useState } from 'react';
import { createUser, deleteUser, fetchUsers, login, register, updateUser } from './api';
import type { LoginForm, RegisterForm, User, UserForm } from './types';

const emptyUserForm: UserForm = {
  username: '',
  password: '',
  nickname: '',
  email: '',
  phone: '',
  role: 'USER',
  status: 1
};

const emptyLoginForm: LoginForm = {
  username: 'admin',
  password: '123456'
};

const emptyRegisterForm: RegisterForm = {
  username: '',
  password: '',
  nickname: '',
  email: '',
  phone: ''
};

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const raw = localStorage.getItem('currentUser');
    return raw ? (JSON.parse(raw) as User) : null;
  });
  const [loginForm, setLoginForm] = useState<LoginForm>(emptyLoginForm);
  const [registerForm, setRegisterForm] = useState<RegisterForm>(emptyRegisterForm);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [users, setUsers] = useState<User[]>([]);
  const [keyword, setKeyword] = useState('');
  const [userForm, setUserForm] = useState<UserForm>(emptyUserForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const activeCount = useMemo(() => users.filter((user) => user.status === 1).length, [users]);

  useEffect(() => {
    if (currentUser) {
      loadUsers();
    }
  }, [currentUser]);

  async function loadUsers(search = keyword) {
    setLoading(true);
    setError('');
    try {
      setUsers(await fetchUsers(search));
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载失败');
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      const result = await login(loginForm);
      localStorage.setItem('token', result.token);
      localStorage.setItem('currentUser', JSON.stringify(result.user));
      setCurrentUser(result.user);
      setMessage('登录成功');
    } catch (err) {
      setError(err instanceof Error ? err.message : '登录失败');
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await register(registerForm);
      setMessage('注册成功，请登录');
      setAuthMode('login');
      setLoginForm({ username: registerForm.username, password: registerForm.password });
      setRegisterForm(emptyRegisterForm);
    } catch (err) {
      setError(err instanceof Error ? err.message : '注册失败');
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (editingId) {
        await updateUser(editingId, userForm);
        setMessage('用户信息已更新');
      } else {
        await createUser(userForm);
        setMessage('用户已新增');
      }
      resetForm();
      await loadUsers();
    } catch (err) {
      setError(err instanceof Error ? err.message : '保存失败');
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteUser(user: User) {
    if (!window.confirm(`确定删除用户「${user.nickname}」吗？`)) {
      return;
    }
    setLoading(true);
    setError('');
    try {
      await deleteUser(user.id);
      setMessage('用户已删除');
      await loadUsers();
    } catch (err) {
      setError(err instanceof Error ? err.message : '删除失败');
    } finally {
      setLoading(false);
    }
  }

  function editUser(user: User) {
    setEditingId(user.id);
    setUserForm({
      id: user.id,
      username: user.username,
      password: '',
      nickname: user.nickname,
      email: user.email ?? '',
      phone: user.phone ?? '',
      role: user.role,
      status: user.status
    });
    setMessage('正在编辑用户：' + user.username);
  }

  function resetForm() {
    setEditingId(null);
    setUserForm(emptyUserForm);
  }

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setUsers([]);
    setMessage('');
    setError('');
  }

  if (!currentUser) {
    return (
      <main className="auth-page">
        <section className="auth-panel">
          <div className="brand">
            <span className="brand-mark">UM</span>
            <div>
              <h1>用户管理系统</h1>
              <p>Spring Boot + MyBatis + Vite + TypeScript</p>
            </div>
          </div>

          <div className="tabs">
            <button className={authMode === 'login' ? 'active' : ''} onClick={() => setAuthMode('login')}>
              登录
            </button>
            <button className={authMode === 'register' ? 'active' : ''} onClick={() => setAuthMode('register')}>
              注册
            </button>
          </div>

          {authMode === 'login' ? (
            <form className="form" onSubmit={handleLogin}>
              <label>
                用户名
                <input
                  value={loginForm.username}
                  onChange={(event) => setLoginForm({ ...loginForm, username: event.target.value })}
                  placeholder="请输入用户名"
                />
              </label>
              <label>
                密码
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(event) => setLoginForm({ ...loginForm, password: event.target.value })}
                  placeholder="请输入密码"
                />
              </label>
              <button className="primary" disabled={loading}>
                登录系统
              </button>
              <p className="hint">默认账号：admin / 123456</p>
            </form>
          ) : (
            <form className="form" onSubmit={handleRegister}>
              <label>
                用户名
                <input
                  value={registerForm.username}
                  onChange={(event) => setRegisterForm({ ...registerForm, username: event.target.value })}
                  placeholder="字母、数字、下划线"
                />
              </label>
              <label>
                密码
                <input
                  type="password"
                  value={registerForm.password}
                  onChange={(event) => setRegisterForm({ ...registerForm, password: event.target.value })}
                  placeholder="至少6位"
                />
              </label>
              <label>
                昵称
                <input
                  value={registerForm.nickname}
                  onChange={(event) => setRegisterForm({ ...registerForm, nickname: event.target.value })}
                  placeholder="请输入昵称"
                />
              </label>
              <label>
                邮箱
                <input
                  value={registerForm.email}
                  onChange={(event) => setRegisterForm({ ...registerForm, email: event.target.value })}
                  placeholder="可选"
                />
              </label>
              <label>
                手机号
                <input
                  value={registerForm.phone}
                  onChange={(event) => setRegisterForm({ ...registerForm, phone: event.target.value })}
                  placeholder="可选"
                />
              </label>
              <button className="primary" disabled={loading}>
                创建账号
              </button>
            </form>
          )}

          {message && <div className="notice success">{message}</div>}
          {error && <div className="notice error">{error}</div>}
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand compact">
          <span className="brand-mark">UM</span>
          <div>
            <h1>用户管理</h1>
            <p>后台管理端</p>
          </div>
        </div>
        <nav>
          <button className="nav-active">用户列表</button>
        </nav>
        <div className="profile">
          <strong>{currentUser.nickname}</strong>
          <span>{currentUser.role}</span>
          <button onClick={logout}>退出登录</button>
        </div>
      </aside>

      <section className="content">
        <header className="topbar">
          <div>
            <h2>用户管理 CRUD</h2>
            <p>支持新增、查询、编辑、删除和启用状态管理</p>
          </div>
          <div className="stats">
            <span>总用户 {users.length}</span>
            <span>启用 {activeCount}</span>
          </div>
        </header>

        <div className="workspace">
          <section className="panel form-panel">
            <h3>{editingId ? '编辑用户' : '新增用户'}</h3>
            <form className="form grid-form" onSubmit={handleSaveUser}>
              <label>
                用户名
                <input
                  disabled={Boolean(editingId)}
                  value={userForm.username}
                  onChange={(event) => setUserForm({ ...userForm, username: event.target.value })}
                  placeholder="例如 zhangsan"
                />
              </label>
              <label>
                密码
                <input
                  type="password"
                  value={userForm.password}
                  onChange={(event) => setUserForm({ ...userForm, password: event.target.value })}
                  placeholder={editingId ? '不填则不修改' : '至少6位'}
                />
              </label>
              <label>
                昵称
                <input
                  value={userForm.nickname}
                  onChange={(event) => setUserForm({ ...userForm, nickname: event.target.value })}
                  placeholder="用户昵称"
                />
              </label>
              <label>
                邮箱
                <input
                  value={userForm.email}
                  onChange={(event) => setUserForm({ ...userForm, email: event.target.value })}
                  placeholder="user@example.com"
                />
              </label>
              <label>
                手机号
                <input
                  value={userForm.phone}
                  onChange={(event) => setUserForm({ ...userForm, phone: event.target.value })}
                  placeholder="手机号"
                />
              </label>
              <label>
                角色
                <select value={userForm.role} onChange={(event) => setUserForm({ ...userForm, role: event.target.value })}>
                  <option value="USER">普通用户</option>
                  <option value="ADMIN">管理员</option>
                </select>
              </label>
              <label>
                状态
                <select
                  value={userForm.status}
                  onChange={(event) => setUserForm({ ...userForm, status: Number(event.target.value) })}
                >
                  <option value={1}>启用</option>
                  <option value={0}>禁用</option>
                </select>
              </label>
              <div className="form-actions">
                <button className="primary" disabled={loading}>
                  {editingId ? '保存修改' : '新增用户'}
                </button>
                <button type="button" onClick={resetForm}>
                  重置
                </button>
              </div>
            </form>
          </section>

          <section className="panel table-panel">
            <div className="table-tools">
              <h3>用户列表</h3>
              <form
                className="search"
                onSubmit={(event) => {
                  event.preventDefault();
                  loadUsers();
                }}
              >
                <input
                  value={keyword}
                  onChange={(event) => setKeyword(event.target.value)}
                  placeholder="搜索用户名、昵称、邮箱、手机"
                />
                <button disabled={loading}>查询</button>
              </form>
            </div>

            {message && <div className="notice success">{message}</div>}
            {error && <div className="notice error">{error}</div>}

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>用户名</th>
                    <th>昵称</th>
                    <th>邮箱</th>
                    <th>手机号</th>
                    <th>角色</th>
                    <th>状态</th>
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.username}</td>
                      <td>{user.nickname}</td>
                      <td>{user.email || '-'}</td>
                      <td>{user.phone || '-'}</td>
                      <td>{user.role}</td>
                      <td>
                        <span className={user.status === 1 ? 'status enabled' : 'status disabled'}>
                          {user.status === 1 ? '启用' : '禁用'}
                        </span>
                      </td>
                      <td>
                        <div className="row-actions">
                          <button onClick={() => editUser(user)}>编辑</button>
                          <button className="danger" onClick={() => handleDeleteUser(user)}>
                            删除
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!users.length && <div className="empty">暂无用户数据</div>}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
