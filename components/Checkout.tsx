
import React, { useState, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CartItem } from '../types';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const Checkout: React.FC = () => {
  const location = useLocation();
  const { items, total } = location.state as { items: CartItem[], total: number } || { items: [], total: 0 };
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const invoiceRef = useRef<HTMLDivElement>(null);

  const handleDownloadPdf = () => {
    const input = invoiceRef.current;
    if (input) {
      html2canvas(input, { scale: 2 }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const imgProps= pdf.getImageProperties(imgData);
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`invoice-anniestores-${Date.now()}.pdf`);
      });
    }
  };

  const handlePayNow = () => {
    if (!name || !phone || !address) {
      alert('Please fill in all your details.');
      return;
    }

    const orderDetails = items.map(item => 
      `- ${item.quantity}x ${item.name} (Size: ${item.selectedSize}) @ ₦${item.price.toLocaleString()}`
    ).join('\n');

    const message = `
Hello Annie Stores,

I'd like to place the following order:
${orderDetails}

-----------------------------
Total: *₦${total.toLocaleString()}*

My Details:
Name: ${name}
Phone: ${phone}
Address: ${address}

Thank you!
    `;

    const whatsappUrl = `https://wa.me/2348136513488?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  if (items.length === 0) {
    return (
        <div className="text-center py-20">
          <span className="text-6xl block mb-4">🛒</span>
          <p className="text-gray-500 mb-6">Your cart is empty. Nothing to checkout!</p>
          <Link to="/" className="bg-orange-600 text-white px-8 py-3 rounded-full font-bold">Go Shopping</Link>
        </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-black text-gray-800 mb-8">Complete Your Order</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Order Summary */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-fit">
          <div ref={invoiceRef} className="bg-white p-2">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Order Summary</h2>
            </div>
            <div className="space-y-3">
              {items.map(item => (
                <div key={`${item.id}-${item.selectedSize}`} className="flex justify-between items-center text-sm">
                  <div>
                    <p className="font-medium">{item.name} <span className="text-gray-400">x{item.quantity}</span></p>
                    <p className="text-xs text-gray-500">Size: {item.selectedSize}</p>
                  </div>
                  <p className="font-semibold">₦{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>
            <hr className="my-4" />
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-orange-600">₦{total.toLocaleString()}</span>
            </div>
          </div>
           <button onClick={handleDownloadPdf} className="mt-4 w-full flex items-center justify-center gap-2 text-sm bg-gray-100 text-gray-700 font-semibold px-3 py-2.5 rounded-lg hover:bg-gray-200 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Invoice
            </button>
        </div>

        {/* Customer Details */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold mb-4">Your Details</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g., Bisi Adewale" className="w-full mt-1 bg-white border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-orange-500 outline-none"/>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Phone Number</label>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="e.g., 08012345678" className="w-full mt-1 bg-white border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-orange-500 outline-none"/>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Delivery Address</label>
                <textarea value={address} onChange={e => setAddress(e.target.value)} placeholder="e.g., 123, Allen Avenue, Ikeja, Lagos" rows={3} className="w-full mt-1 bg-white border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-orange-500 outline-none" />
              </div>
            </div>
          </div>
          <button 
            onClick={handlePayNow}
            className="w-full bg-green-500 text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-3 text-lg hover:bg-green-600 transition-colors shadow-lg shadow-green-100"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.387 1.876 6.166l-1.282 4.675 4.819-1.28z"/>
            </svg>
            Pay Now via WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};
