import React from 'react';
import { useReceipt } from '../context/ReceiptContext';
import { format } from 'date-fns';
import Barcode from 'react-barcode';

const ReceiptPreview = ({ receipt }) => {
  const { businessProfile, currentDraft: contextDraft, totals: contextTotals } = useReceipt();
  const currentDraft = receipt || contextDraft;
  const totals = receipt || contextTotals;
  const { customer, items } = currentDraft;

  const barcodeValue = `${currentDraft.receiptNumber}-${format(new Date(currentDraft.date), 'yyyyMMdd')}`;

  const formatCurrency = (amount) => {
    return `INR ${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <div className="w-full max-w-lg bg-surface-white border border-border rounded-sm shadow-stripe p-8 md:p-12 font-sans relative overflow-hidden print:shadow-none print:border-none print:p-8 print:max-w-full">
      {/* Receipt Content */}
      <div className="space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-1 pb-6 border-b border-border/50">
          <h1 className="text-[20px] font-bold text-onSurface uppercase tracking-wider">{businessProfile.name}</h1>
          <p className="text-[13px] text-onSurface-variant">{businessProfile.industry}</p>
          <div className="text-[13px] text-onSurface-muted pt-2 flex flex-col items-center gap-0.5">
            <span>{businessProfile.address}</span>
            <span>{businessProfile.phone} • {businessProfile.email}</span>
          </div>
        </div>

        {/* Title & Meta */}
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-[24px] font-bold text-onSurface tracking-tight">RECEIPT</h2>
            <div className="mt-2 space-y-0.5 text-[13px]">
              <div className="flex gap-2"><span className="text-onSurface-muted w-24">Receipt No:</span> <span className="font-medium text-onSurface tnum">{currentDraft.receiptNumber}</span></div>
              <div className="flex gap-2"><span className="text-onSurface-muted w-24">Date:</span> <span className="font-medium text-onSurface">{format(new Date(currentDraft.date), 'dd MMMM yyyy')}</span></div>
            </div>
          </div>
          <div className="text-right border-2 border-onSurface px-3 py-1 rounded-sm">
            <span className="text-[14px] font-bold tracking-widest text-onSurface uppercase">{currentDraft.paymentStatus}</span>
          </div>
        </div>

        {/* Customer */}
        {customer.name && (
          <div className="bg-surface-container-lowest p-4 rounded-sm border border-border/50 space-y-1">
            <div className="text-[11px] font-semibold tracking-wider uppercase text-onSurface-muted mb-2">Billed To</div>
            <div className="font-semibold text-[14px] text-onSurface">{customer.name}</div>
            {customer.phone && <div className="text-[13px] text-onSurface-variant">{customer.phone}</div>}
            {customer.email && <div className="text-[13px] text-onSurface-variant">{customer.email}</div>}
            {customer.address && <div className="text-[13px] text-onSurface-variant">{customer.address}</div>}
          </div>
        )}

        {/* Items Table */}
        <div className="py-2">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="py-2 text-[11px] font-semibold tracking-wider uppercase text-onSurface-muted border-b border-border">Item</th>
                <th className="py-2 text-[11px] font-semibold tracking-wider uppercase text-onSurface-muted border-b border-border text-center w-12">Qty</th>
                <th className="py-2 text-[11px] font-semibold tracking-wider uppercase text-onSurface-muted border-b border-border text-right w-24">Price</th>
                <th className="py-2 text-[11px] font-semibold tracking-wider uppercase text-onSurface-muted border-b border-border text-right w-24">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30 text-[13px] text-onSurface">
              {items.length === 0 ? (
                <tr>
                  <td colSpan="4" className="py-4 text-center text-onSurface-muted italic">No items added</td>
                </tr>
              ) : (
                items.map(item => {
                  const lineTotal = ((item.price || 0) * (item.qty || 1)) - (item.discount || 0);
                  return (
                    <tr key={item.id}>
                      <td className="py-3 pr-2">
                        <div className="font-medium">{item.name || 'Untitled Item'}</div>
                      </td>
                      <td className="py-3 text-center text-onSurface-variant tnum">{item.qty}</td>
                      <td className="py-3 text-right text-onSurface-variant tnum">{formatCurrency(item.price || 0)}</td>
                      <td className="py-3 text-right font-medium tnum">{formatCurrency(lineTotal)}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end pt-4">
          <div className="w-64 space-y-2">
            <div className="flex justify-between text-[13px] text-onSurface-variant">
              <span>Subtotal</span>
              <span className="tnum font-medium">{formatCurrency(totals.subtotal)}</span>
            </div>
            {currentDraft.discountAmount > 0 && (
              <div className="flex justify-between text-[13px] text-status-error">
                <span>Discount</span>
                <span className="tnum font-medium">-{formatCurrency(currentDraft.discountAmount)}</span>
              </div>
            )}

            <div className="flex justify-between text-[16px] font-bold text-onSurface pt-2 border-t border-border">
              <span>Total</span>
              <span className="tnum">{formatCurrency(totals.total)}</span>
            </div>
          </div>
        </div>

        {/* Barcode & Footer */}
        <div className="pt-10 flex flex-col items-center space-y-4 text-center">
          <div className="flex flex-col items-center bg-white">
             <Barcode 
                value={barcodeValue} 
                width={1.5} 
                height={50} 
                fontSize={12} 
                margin={0}
                background="#ffffff"
                lineColor="#111827"
                displayValue={true}
             />
             <div className="text-[10px] text-onSurface-muted mt-1 uppercase tracking-wider">Receipt Verification</div>
          </div>
          
          <div className="text-[12px] text-onSurface-muted font-medium pt-6">
            {currentDraft.notes}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ReceiptPreview;
