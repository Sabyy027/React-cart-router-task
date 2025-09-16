import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';

const PlusIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>);
const MinusIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="5" y1="12" x2="19" y2="12"></line></svg>);
const Trash2Icon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>);


const CartPage = ({ cart, handleUpdateQuantity, handleRemoveFromCart, cartUpdatingId }) => {
  const subtotal = useMemo(() => cart.reduce((total, item) => total + item.price * item.quantity, 0), [cart]);
  const discount = useMemo(() => subtotal * 0.10, [subtotal]);
  const total = useMemo(() => subtotal - discount, [subtotal, discount]);
  
  if (cart.length === 0) {
    return <div className="text-center text-gray-500 mt-10 text-2xl">Your cart is empty. <Link to="/" className="text-indigo-600 hover:underline">Continue shopping</Link>.</div>;
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Your Shopping Cart</h1>
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-start">
            <div className="lg:col-span-8"><div className="bg-white rounded-lg shadow-md"><ul role="list" className="divide-y divide-gray-200">{cart.map((item) => { const isUpdating = cartUpdatingId === item.id; return (<li key={item.id} className={`p-4 sm:p-6 flex ${isUpdating ? 'opacity-50' : ''}`}><div className="flex-shrink-0"><img src={item.image} alt={item.title} className="w-24 h-24 sm:w-32 sm:h-32 rounded-md object-contain border border-gray-200"/></div><div className="ml-4 sm:ml-6 flex-1 flex flex-col justify-between"><div><div className="flex justify-between"><h3 className="text-base sm:text-lg font-medium text-gray-800">{item.title}</h3><p className="ml-4 text-base sm:text-lg font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p></div><p className="mt-1 text-sm text-gray-500">${item.price.toFixed(2)} each</p></div><div className="flex items-center justify-between mt-4"><div className="flex items-center rounded-md border border-gray-300"><button onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)} className="p-2 text-gray-500 hover:bg-gray-100 rounded-l-md disabled:opacity-50" disabled={isUpdating || item.quantity <= 1}><MinusIcon className="h-5 w-5" /></button><span className="px-4 py-1 text-center font-medium">{item.quantity}</span><button onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)} className="p-2 text-gray-500 hover:bg-gray-100 rounded-r-md" disabled={isUpdating}><PlusIcon className="h-5 w-5" /></button></div><button onClick={() => handleRemoveFromCart(item.id)} className="font-medium text-red-600 hover:text-red-800 flex items-center text-sm" disabled={isUpdating}><Trash2Icon className="h-5 w-5 mr-1" /> Remove</button></div></div></li>)})}</ul></div></div>
            <div className="lg:col-span-4 mt-8 lg:mt-0"><div className="bg-white rounded-lg shadow-md p-6 sticky top-24"><h2 className="text-lg font-medium text-gray-900 border-b pb-4">Order summary</h2><div className="mt-4 space-y-2"><div className="flex items-center justify-between"><p className="text-sm text-gray-600">Subtotal</p><p className="text-sm font-medium text-gray-900">${subtotal.toFixed(2)}</p></div><div className="flex items-center justify-between"><p className="text-sm text-gray-600">Discount (10%)</p><p className="text-sm font-medium text-red-500">-${discount.toFixed(2)}</p></div></div><div className="flex items-center justify-between border-t pt-4 mt-4"><p className="text-base font-medium text-gray-900">Order total</p><p className="text-base font-bold text-gray-900">${total.toFixed(2)}</p></div><button className="w-full mt-6 bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Checkout</button></div></div>
        </div>
    </div>
  );
};

export default CartPage;