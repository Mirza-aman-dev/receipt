import React, { useState } from 'react';
import { useReceipt } from '../context/ReceiptContext';
import { Card } from '../components/Card';
import { Table, Thead, Tbody, Tr, Th, Td } from '../components/Table';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';
import ReceiptPreview from '../components/ReceiptPreview';

const formatCurrency = (amount) => {
  return `INR ${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

const ReceiptHistory = () => {
  const { receipts, isLoading } = useReceipt();
  const [viewReceipt, setViewReceipt] = useState(null);

  const handlePrint = (r) => {
    setViewReceipt(r);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  return (
    <>
      <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6 print:hidden">
      <div className="flex justify-between items-center">
        <h1 className="text-[24px] font-semibold text-onSurface">Receipt History</h1>
        <Link to="/create"><Button>New Receipt</Button></Link>
      </div>

      <Card>
        {isLoading ? (
          <div className="p-12 text-center text-onSurface-muted">
            <p>Loading history...</p>
          </div>
        ) : receipts.length === 0 ? (
          <div className="p-12 text-center text-onSurface-muted">
            <p>No receipts found in history.</p>
          </div>
        ) : (
          <Table>
            <Thead>
              <Tr>
                <Th>Receipt Number</Th>
                <Th>Customer</Th>
                <Th>Date</Th>
                <Th>Items</Th>
                <Th>Amount</Th>
                <Th>Status</Th>
                <Th className="text-right">Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {receipts.map(r => (
                <Tr key={r.id}>
                  <Td className="font-medium tnum">{r.receiptNumber}</Td>
                  <Td>{r.customer.name || '—'}</Td>
                  <Td>{format(new Date(r.date), 'dd MMM yyyy')}</Td>
                  <Td>{r.items.length} items</Td>
                  <Td className="font-medium tnum">{formatCurrency(r.total)}</Td>
                  <Td>
                    <Badge status={r.paymentStatus === 'Paid' ? 'success' : r.paymentStatus === 'Pending' ? 'warning' : 'default'}>
                      {r.paymentStatus}
                    </Badge>
                  </Td>
                  <Td className="text-right flex justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setViewReceipt(r)}>View</Button>
                    <Button variant="ghost" size="sm" onClick={() => handlePrint(r)}>PDF</Button>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        )}
      </Card>
      </div>

      {viewReceipt && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 print:p-0 print:bg-white print:block">
           <div className="relative bg-white rounded-lg max-h-[90vh] overflow-y-auto w-full max-w-2xl print:max-w-full print:max-h-full print:overflow-visible">
              <div className="sticky top-0 bg-white border-b border-border p-4 flex justify-between items-center print:hidden">
                 <h2 className="font-semibold text-lg">Receipt Details</h2>
                 <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => window.print()}>Print / PDF</Button>
                    <Button variant="ghost" size="sm" onClick={() => setViewReceipt(null)}>Close</Button>
                 </div>
              </div>
              <div className="p-8 print:p-0 flex justify-center">
                 <ReceiptPreview receipt={viewReceipt} />
              </div>
           </div>
        </div>
      )}
    </>
  );
};

export default ReceiptHistory;
