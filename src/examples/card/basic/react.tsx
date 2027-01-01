import { Badge, Button, Card } from '@monok-ui/sculpted-solid/react';

export default function CardBasic() {
  return (
    <Card
      title="Team plan"
      description="Renews on 1 February"
      headingLevel={2}
      actions={<Badge tone="success">Active</Badge>}
      footer={<Button variant="surface">Change plan</Button>}
    >
      Eight of ten seats are in use.
    </Card>
  );
}
