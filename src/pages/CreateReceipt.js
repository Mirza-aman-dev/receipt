import React, { useState } from 'react';
import { useReceipt } from '../context/ReceiptContext';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Button } from '../components/Button';
import { Card, CardHeader, CardContent } from '../components/Card';
import { Plus, Trash2, Printer, Save, Search } from 'lucide-react';
import ReceiptPreview from '../components/ReceiptPreview';
import { format } from 'date-fns';

const CreateReceipt = () => {
  const { currentDraft, setCurrentDraft, saveReceipt, receipts } = useReceipt();
  const [isLoadModalOpen, setIsLoadModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredReceipts = receipts.filter(r => 
    r.receiptNumber.toLowerCase().includes(searchQuery.toLowerCase()) || 
    (r.customer?.name || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const updateDraft = (field, value) => {
    setCurrentDraft(prev => ({ ...prev, [field]: value }));
  };

  const updateCustomer = (field, value) => {
    setCurrentDraft(prev => ({ 
      ...prev, 
      customer: { ...prev.customer, [field]: value }
    }));
  };

  const addItem = () => {
    const newItem = { id: Date.now(), name: '', description: '', qty: 1, price: 0, discount: 0 };
    setCurrentDraft(prev => ({
      ...prev,
      items: [...prev.items, newItem]
    }));
  };

  const updateItem = (id, field, value) => {
    setCurrentDraft(prev => ({
      ...prev,
      items: prev.items.map(item => item.id === id ? { ...item, [field]: value } : item)
    }));
  };

  const removeItem = (id) => {
    setCurrentDraft(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id)
    }));
  };

  return (
    <div className="flex flex-col lg:flex-row h-full">
      {/* Left Form Area */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-surface border-r border-border custom-scrollbar pb-32 lg:pb-8 print:hidden">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-[24px] font-semibold text-onSurface">Create Receipt</h1>
            <Button variant="outline" size="sm" onClick={() => setIsLoadModalOpen(true)}>Load</Button>
          </div>

          <Card>
            <CardHeader title="Receipt Details" />
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input 
                label="Receipt Number" 
                value={currentDraft.receiptNumber} 
                onChange={(e) => updateDraft('receiptNumber', e.target.value)} 
              />
              <Input 
                label="Date" 
                type="date" 
                value={format(new Date(currentDraft.date), 'yyyy-MM-dd')} 
                onChange={(e) => updateDraft('date', new Date(e.target.value))} 
              />
              <Select 
                label="Payment Status" 
                options={['Paid', 'Pending', 'Partially Paid', 'Cancelled']}
                value={currentDraft.paymentStatus}
                onChange={(e) => updateDraft('paymentStatus', e.target.value)}
              />
              <Select 
                label="Payment Method" 
                options={['Card', 'Cash', 'Bank Transfer', 'UPI', 'Other']}
                value={currentDraft.paymentMethod}
                onChange={(e) => updateDraft('paymentMethod', e.target.value)}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="Customer Information" />
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input 
                label="Customer Name" 
                placeholder="e.g. Ahmed Rahman"
                value={currentDraft.customer.name} 
                onChange={(e) => updateCustomer('name', e.target.value)} 
              />
              <Input 
                label="Phone Number" 
                placeholder="e.g. +974 5555 6789"
                value={currentDraft.customer.phone} 
                onChange={(e) => updateCustomer('phone', e.target.value)} 
              />
              <Input 
                label="Email" 
                type="email"
                placeholder="ahmed@example.com"
                value={currentDraft.customer.email} 
                onChange={(e) => updateCustomer('email', e.target.value)} 
                className="md:col-span-2"
              />
              <Input 
                label="Address" 
                placeholder="Doha, Qatar"
                value={currentDraft.customer.address} 
                onChange={(e) => updateCustomer('address', e.target.value)}
                className="md:col-span-2" 
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="Line Items" />
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr>
                      <th className="px-2 py-2 label-caps text-onSurface-variant font-semibold border-b border-border w-2/5">Item / Service</th>
                      <th className="px-2 py-2 label-caps text-onSurface-variant font-semibold border-b border-border w-1/6">Qty</th>
                      <th className="px-2 py-2 label-caps text-onSurface-variant font-semibold border-b border-border w-1/5">Unit Price</th>
                      <th className="px-2 py-2 label-caps text-onSurface-variant font-semibold border-b border-border w-1/6">Discount</th>
                      <th className="px-2 py-2 label-caps text-onSurface-variant font-semibold border-b border-border w-12 text-right"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {currentDraft.items.map(item => (
                      <tr key={item.id}>
                        <td className="px-2 py-3">
                          <Input 
                            placeholder="Description"
                            value={item.name}
                            onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                          />
                        </td>
                        <td className="px-2 py-3">
                          <Input 
                            type="number"
                            min="1"
                            value={item.qty}
                            onChange={(e) => updateItem(item.id, 'qty', parseInt(e.target.value) || 0)}
                          />
                        </td>
                        <td className="px-2 py-3">
                          <Input 
                            type="number"
                            step="0.01"
                            min="0"
                            value={item.price}
                            onChange={(e) => updateItem(item.id, 'price', parseFloat(e.target.value) || 0)}
                          />
                        </td>
                        <td className="px-2 py-3">
                          <Input 
                            type="number"
                            step="0.01"
                            min="0"
                            value={item.discount}
                            onChange={(e) => updateItem(item.id, 'discount', parseFloat(e.target.value) || 0)}
                          />
                        </td>
                        <td className="px-2 py-3 text-right">
                          <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                            <Trash2 size={16} className="text-status-error" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Button variant="outline" size="sm" onClick={addItem} className="mt-4" icon={Plus}>
                Add Item
              </Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader title="Summary" />
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input 
                label="Additional Discount (Amount)" 
                type="number"
                min="0"
                step="0.01"
                value={currentDraft.discountAmount} 
                onChange={(e) => updateDraft('discountAmount', parseFloat(e.target.value) || 0)} 
              />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Right Preview Area */}
      <div className="w-full lg:w-[45%] xl:w-[50%] bg-surface-container-low border-l border-border p-4 lg:p-8 overflow-y-auto flex flex-col items-center print:w-full print:p-0 print:block print:bg-white print:border-none">
        <div className="w-full max-w-lg mb-6 flex justify-between items-center print:hidden">
          <h2 className="text-[18px] font-semibold text-onSurface">Live Preview</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" icon={Printer} onClick={() => window.print()}>Print</Button>
            <Button variant="primary" size="sm" icon={Save} onClick={() => { saveReceipt(); alert('Receipt Saved!'); }}>Save</Button>
          </div>
        </div>
        <ReceiptPreview />
      </div>

      {/* Mobile Fixed Actions */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface-white border-t border-border p-4 flex justify-between shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] print:hidden">
        <Button variant="outline" className="flex-1 mr-2" icon={Printer} onClick={() => window.print()}>Print</Button>
        <Button variant="primary" className="flex-1 ml-2" icon={Save} onClick={() => { saveReceipt(); alert('Receipt Saved!'); }}>Save Receipt</Button>
      </div>

      {isLoadModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 print:hidden">
           <div className="bg-white rounded-lg w-full max-w-lg shadow-xl overflow-hidden flex flex-col max-h-[80vh]">
              <div className="p-4 border-b border-border flex justify-between items-center">
                 <h2 className="font-semibold text-lg">Load Receipt</h2>
                 <Button variant="ghost" size="sm" onClick={() => setIsLoadModalOpen(false)}>Close</Button>
              </div>
              <div className="p-4 border-b border-border">
                 <div className="relative">
                   <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-onSurface-muted" />
                   <input
                     type="text"
                     placeholder="Search by receipt number or customer..."
                     className="w-full h-10 pl-9 pr-3 bg-surface border border-border rounded-soft text-[14px] outline-none focus:border-primary"
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                   />
                 </div>
              </div>
              <div className="overflow-y-auto flex-1 p-2">
                 {filteredReceipts.length === 0 ? (
                   <p className="text-center text-onSurface-muted py-8 text-[14px]">No receipts found.</p>
                 ) : (
                   <div className="space-y-1">
                     {filteredReceipts.map(r => (
                       <button 
                         key={r.id} 
                         onClick={() => {
                           setCurrentDraft(r);
                           setIsLoadModalOpen(false);
                           setSearchQuery('');
                         }}
                         className="w-full text-left p-3 hover:bg-surface-container-lowest rounded-sm transition-colors flex justify-between items-center"
                       >
                         <div>
                           <div className="font-medium text-[14px] text-onSurface">{r.receiptNumber}</div>
                           <div className="text-[12px] text-onSurface-muted">{r.customer?.name || 'No Customer'} • {format(new Date(r.date), 'dd MMM yyyy')}</div>
                         </div>
                         <div className="text-[14px] font-semibold tnum">INR {r.total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                       </button>
                     ))}
                   </div>
                 )}
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default CreateReceipt;
