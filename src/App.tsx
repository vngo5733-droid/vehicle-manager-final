import React from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { Layout, Menu, theme } from 'antd';
import { UnorderedListOutlined, PlusCircleOutlined } from '@ant-design/icons';
import RecordList from './pages/RecordList';
import EntryForm from './pages/EntryForm';
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';

const { Header, Content, Footer } = Layout;

const App: React.FC = () => {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <HashRouter>
      <Routes>
        {/* Admin Routes - Standalone Layout */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin" element={<AdminLogin />} />

        {/* Public Routes - Main Layout */}
        <Route
          path="*"
          element={
            <Layout style={{ minHeight: '100vh' }}>
              <Header style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ color: 'white', fontSize: '18px', fontWeight: 'bold', marginRight: 20 }}>
                  车辆管理
                </div>
                <Menu
                  theme="dark"
                  mode="horizontal"
                  defaultSelectedKeys={['1']}
                  items={[
                    { key: '1', icon: <UnorderedListOutlined />, label: <Link to="/">记录列表</Link> },
                    { key: '2', icon: <PlusCircleOutlined />, label: <Link to="/add">新增记录</Link> },
                  ]}
                />
              </Header>
              <Content style={{ padding: '20px 20px' }}>
                <div
                  style={{
                    background: colorBgContainer,
                    minHeight: 280,
                    padding: 24,
                    borderRadius: borderRadiusLG,
                  }}
                >
                  <Routes>
                    <Route path="/" element={<RecordList />} />
                    <Route path="/add" element={<EntryForm />} />
                  </Routes>
                </div>
              </Content>
              <Footer style={{ textAlign: 'center' }}>
                Vehicle Manager ©{new Date().getFullYear()} Created by Trae
              </Footer>
            </Layout>
          }
        />
      </Routes>
    </HashRouter>
  );
};

export default App;
