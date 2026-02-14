import React, { useEffect, useState } from 'react';
import { Table, Card, Button, Layout, Menu, Popconfirm, message, Modal, Form, Input, InputNumber, DatePicker, Row, Col } from 'antd';
import { LogoutOutlined, DashboardOutlined, DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import { supabase } from '../../lib/supabase';
import { fetchRecords, deleteRecord, updateRecord, createRecord } from '../../services/recordService';
import type { VehicleRecord } from '../../types';

const { Header, Content, Sider } = Layout;

const Dashboard: React.FC = () => {
  const [data, setData] = useState<VehicleRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<VehicleRecord | null>(null);
  const [form] = Form.useForm();
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth();
    loadData();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate('/admin/login');
    }
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const records = await fetchRecords();
      setData(records);
    } catch (error) {
      message.error('数据加载失败');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteRecord(id);
      message.success('删除成功');
      loadData();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const handleEdit = (record: VehicleRecord) => {
    setEditingRecord(record);
    form.setFieldsValue({
      ...record,
      date: dayjs(record.date),
    });
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingRecord(null);
    form.resetFields();
    form.setFieldValue('date', dayjs());
    setIsModalOpen(true);
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      const recordData = {
        ...values,
        date: values.date.toISOString(),
      };

      if (editingRecord) {
        await updateRecord(editingRecord.id, recordData);
        message.success('更新成功');
      } else {
        await createRecord(recordData);
        message.success('添加成功');
      }
      setIsModalOpen(false);
      loadData();
    } catch (error) {
      console.error(error);
      message.error('操作失败');
    }
  };

  const columns = [
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
      render: (text: string) => dayjs(text).format('YYYY-MM-DD'),
      sorter: (a: VehicleRecord, b: VehicleRecord) => new Date(a.date).getTime() - new Date(b.date).getTime(),
    },
    { title: '车牌', dataIndex: 'licensePlate', key: 'licensePlate' },
    { title: '驾驶员', dataIndex: 'driverName', key: 'driverName' },
    {
      title: '路线',
      key: 'route',
      render: (_: any, record: VehicleRecord) => `${record.from} -> ${record.to}`,
    },
    { title: '里程', dataIndex: 'mileage', key: 'mileage', render: (val: number) => `${val} km` },
    { title: '油费', dataIndex: 'fuelCost', key: 'fuelCost', render: (val: number) => `￥${val || 0}` },
    { title: '维修', dataIndex: 'maintenanceCost', key: 'maintenanceCost', render: (val: number) => val ? `￥${val}` : '-' },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: VehicleRecord) => (
        <span>
          <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>
          <Popconfirm title="确定删除吗？" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </span>
      ),
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider collapsible>
        <div style={{ height: 32, margin: 16, background: 'rgba(255, 255, 255, 0.2)', color: 'white', textAlign: 'center', lineHeight: '32px' }}>
          后台管理
        </div>
        <Menu theme="dark" defaultSelectedKeys={['1']} mode="inline" items={[
          { key: '1', icon: <DashboardOutlined />, label: '记录管理' },
        ]} />
      </Sider>
      <Layout>
        <Header style={{ background: '#fff', padding: '0 20px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
          <Button type="text" icon={<LogoutOutlined />} onClick={handleLogout}>
            退出登录
          </Button>
        </Header>
        <Content style={{ margin: '16px' }}>
          <Card 
            title="用车记录管理" 
            extra={<Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>新增记录</Button>}
          >
            <Table
              dataSource={data}
              columns={columns}
              rowKey="id"
              loading={loading}
              pagination={{ pageSize: 10 }}
            />
          </Card>
        </Content>
      </Layout>

      <Modal
        title={editingRecord ? "编辑记录" : "新增记录"}
        open={isModalOpen}
        onOk={handleModalOk}
        onCancel={() => setIsModalOpen(false)}
        width={700}
      >
        <Form form={form} layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="date" label="日期" rules={[{ required: true }]}>
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="licensePlate" label="车牌号" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="driverName" label="驾驶员" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="mileage" label="里程 (km)" rules={[{ required: true }]}>
                <InputNumber style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="from" label="出发地" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="to" label="目的地" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="fuelCost" label="油费 (元)">
                <InputNumber style={{ width: '100%' }} prefix="￥" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="maintenanceCost" label="维修费 (元)">
                <InputNumber style={{ width: '100%' }} prefix="￥" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="maintenanceReason" label="维修原因">
            <Input.TextArea />
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  );
};

export default Dashboard;
