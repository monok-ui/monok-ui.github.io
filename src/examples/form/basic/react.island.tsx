import { useState } from 'react';
import { Button, Form, FormItem, Input, useForm } from '@monok-ui/cozy-island/react';

export default function Example() {
  const [form] = useForm();
  const [submitted, setSubmitted] = useState<string | null>(null);

  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 360 }}>
      <Form
        form={form}
        layout="vertical"
        requiredMark="optional"
        initialValues={{ email: 'alex@example.com' }}
        onFinish={(values) => {
          setSubmitted(`${String(values.name ?? '')} (${String(values.email ?? '')})`);
        }}
      >
        <FormItem name="name" label="Name" rules={[{ required: true, message: 'Enter your name' }]}>
          <Input placeholder="Alex Rivera" />
        </FormItem>
        <FormItem
          name="email"
          label="Email"
          rules={[{ required: true }, { type: 'email', message: 'Enter a valid email' }]}
        >
          <Input placeholder="alex@example.com" />
        </FormItem>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <Button type="primary" htmlType="submit">
            Subscribe
          </Button>
          <Button htmlType="reset" onClick={() => setSubmitted(null)}>
            Reset
          </Button>
        </div>
      </Form>
      {submitted && <span style={{ fontSize: 13 }}>Saved: {submitted}</span>}
    </div>
  );
}
