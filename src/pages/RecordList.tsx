import React, { useEffect, useState } from 'react';
import { Table, Card, Statistic, Row, Col, Button, Empty, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import { fetchRecords } from '../services/recordService';
import type { VehicleRecord } from '../types';

const RecordList: React.FC = () => {
  const [data, setData] = useState<VehicleRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const records = await fetchRecords();
      setData(records);
    } catch (error) {
      console.error('Failed to load records:', error);
      message.error('加载失败：无法连接云端数据库，请检查 API Key');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
      render: (text: string) => dayjs(text).format('YYYY-MM-DD'),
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
  ];

  const totalFuel = data.reduce((acc, curr) => acc + (curr.fuelCost || 0), 0);
  const totalMileage = data.reduce((acc, curr) => acc + (curr.mileage || 0), 0);

  return (
    <div style={{ padding: 20 }}>
      <Row gutter={16} style={{ marginBottom: 20 }}>
        <Col span={12}>
          <Card>
            <Statistic title="总油费" value={totalFuel} precision={2} prefix="￥" />
          </Card>
        </Col>
        <Col span={12}>
          <Card>
            <Statistic title="总里程" value={totalMileage} suffix="km" />
          </Card>
        </Col>
      </Row>

      <Card
        title="用车记录列表"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/add')}>
            记一笔
          </Button>
        }
      >
        <Table
          dataSource={data}
          loading={loading}
          columns={columns}
          rowKey="id"
          scroll={{ x: 600 }}
          locale={{ emptyText: <Empty description="暂无数据，快去记一笔吧" /> }}
        />
      </Card>
    </div>
  );
};

export default RecordList;
