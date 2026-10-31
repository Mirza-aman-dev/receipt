import React from 'react';
import { useReceipt } from '../context/ReceiptContext';
import { Card, CardContent } from '../components/Card';
import { Table, Thead, Tbody, Tr, Th, Td } from '../components/Table';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { format } from 'date-fns';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const formatCurrency = (amount) => {
  return `INR ${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

const Dashboard = () => {
  const { receipts, isLoading } = useReceipt();

  const totalPayable = receipts.reduce((sum, r) => sum + r.total, 0);
  const totalOutstanding = receipts.filter(r => r.paymentStatus !== 'Paid').reduce((sum, r) => sum + r.total, 0);
  const thisMonth = receipts.filter(r => new Date(r.date).getMonth() === new Date().getMonth()).length;
  const today = receipts.filter(r => new Date(r.date).toDateString() === new Date().toDateString()).length;

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-[24px] font-semibold text-onSurface">Receipt Maker</h1>
          <p className="text-[14px] text-onSurface-muted mt-1">Create, manage and export professional receipts in seconds.</p>
        </div>
        <Link to="/create">
          <Button icon={Plus}>Create Receipt</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent>
            <div className="text-[13px] font-medium text-onSurface-muted uppercase tracking-wider">Today's Receipts</div>
            <div className="text-[24px] font-bold text-onSurface mt-2 tnum">{today}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <div className="text-[13px] font-medium text-onSurface-muted uppercase tracking-wider">This Month</div>
            <div className="text-[24px] font-bold text-onSurface mt-2 tnum">{thisMonth}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <div className="text-[13px] font-medium text-onSurface-muted uppercase tracking-wider">Total Payable</div>
            <div className="text-[24px] font-bold text-primary mt-2 tnum">{formatCurrency(totalPayable)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <div className="text-[13px] font-medium text-onSurface-muted uppercase tracking-wider">Outstanding / Unpaid</div>
            <div className="text-[24px] font-bold text-status-warning mt-2 tnum">{formatCurrency(totalOutstanding)}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <div className="p-6 border-b border-border">
          <h3 className="text-[16px] font-semibold text-onSurface">Recent Receipts</h3>
        </div>
        {isLoading ? (
          <div className="p-12 text-center text-onSurface-muted">
            <p>Loading receipts...</p>
          </div>
        ) : receipts.length === 0 ? (
          <div className="p-12 text-center text-onSurface-muted">
            <p>No receipts created yet.</p>
            <Link to="/create"><Button variant="outline" className="mt-4">Create your first receipt</Button></Link>
          </div>
        ) : (
          <Table>
            <Thead>
              <Tr>
                <Th>Receipt Number</Th>
                <Th>Customer</Th>
                <Th>Date</Th>
                <Th>Amount</Th>
                <Th>Status</Th>
                <Th className="text-right">Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {receipts.slice(0, 5).map(r => (
                <Tr key={r.id}>
                  <Td className="font-medium tnum">{r.receiptNumber}</Td>
                  <Td>{r.customer.name || '—'}</Td>
                  <Td>{format(new Date(r.date), 'dd MMM yyyy')}</Td>
                  <Td className="font-medium tnum">{formatCurrency(r.total)}</Td>
                  <Td>
                    <Badge status={r.paymentStatus === 'Paid' ? 'success' : r.paymentStatus === 'Pending' ? 'warning' : 'default'}>
                      {r.paymentStatus}
                    </Badge>
                  </Td>
                  <Td className="text-right">
                    <Button variant="ghost" size="sm">View</Button>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        )}
      </Card>
    </div>
  );
};

export default Dashboard;
