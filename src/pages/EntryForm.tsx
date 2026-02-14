import React, { useState } from 'react';
import { Form, Input, InputNumber, Button, DatePicker, Card, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import { createRecord } from '../services/recordService';

const EntryForm: React.FC = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const maintenanceCost = Form.useWatch('maintenanceCost', form);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const record = {
        ...values,
        date: values.date.toISOString(),
        maintenanceCost: values.maintenanceCost || 0,
        fuelCost: values.fuelCost || 0,
      };
      await createRecord(record);
      message.success('记录添加成功！');
      form.resetFields();
      navigate('/');
    } catch (error) {
      message.error('添加失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title="新增用车记录" style={{ maxWidth: 600, margin: '20px auto' }}>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ date: dayjs() }}
        disabled={loading}
      >
        <Form.Item
          name="licensePlate"
          label="车牌号"
          rules={[{ required: true, message: '请输入车牌号' }]}
        >
          <Input placeholder="例如：京A 88888" />
        </Form.Item>

        <Form.Item
          name="driverName"
          label="使用人员"
          rules={[{ required: true, message: '请输入使用人员姓名' }]}
        >
          <Input placeholder="姓名" />
        </Form.Item>

        <Form.Item
          name="date"
          label="日期"
          rules={[{ required: true, message: '请选择日期' }]}
        >
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>

        <div style={{ display: 'flex', gap: '16px' }}>
          <Form.Item
            name="from"
            label="出发地"
            style={{ flex: 1 }}
            rules={[{ required: true, message: '请输入出发地' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="to"
            label="目的地"
            style={{ flex: 1 }}
            rules={[{ required: true, message: '请输入目的地' }]}
          >
            <Input />
          </Form.Item>
        </div>

        <Form.Item
          name="mileage"
          label="行驶里程 (km)"
          rules={[{ required: true, message: '请输入里程' }]}
        >
          <InputNumber style={{ width: '100%' }} min={0} />
        </Form.Item>

        <Form.Item name="fuelCost" label="油费 (元)">
          <InputNumber style={{ width: '100%' }} min={0} prefix="￥" />
        </Form.Item>

        <Form.Item name="maintenanceCost" label="维修费用 (元)">
          <InputNumber
            style={{ width: '100%' }}
            min={0}
            prefix="￥"
          />
        </Form.Item>

        {maintenanceCost > 0 && (
          <Form.Item
            name="maintenanceReason"
            label="维修理由"
            rules={[{ required: true, message: '产生维修费用时必须填写理由' }]}
          >
            <Input.TextArea rows={2} placeholder="请说明维修详情" />
          </Form.Item>
        )}

        <Form.Item>
          <Button type="primary" htmlType="submit" block size="large">
            提交记录
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default EntryForm;
