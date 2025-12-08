import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import orderService from '../services/orderService';

const Order = () => {
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);
    const [orderType, setOrderType] = useState('pickup');
    const [deliveryAddress, setDeliveryAddress] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [specialInstructions, setSpecialInstructions] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('cash');
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [orderId, setOrderId] = useState(null);

    useEffect(() => {
        // Get cart from localStorage
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            setCart(JSON.parse(savedCart));
        }
    }, []);

    const subtotal = cart.reduce((sum, item) => sum + (parseFloat(item.price) * item.quantity), 0);
    const deliveryFee = orderType === 'delivery' ? 2.00 : 0;
    const tax = subtotal * 0.08;
    const total = subtotal + deliveryFee + tax;

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        const user = JSON.parse(localStorage.getItem('user') || '{}');

        try {
            const order = await orderService.createOrder({
                user_id: user.id || 1,
                items: cart.map(item => ({ menu_id: item.id, quantity: item.quantity })),
                total: total,
                order_type: orderType,
                delivery_address: deliveryAddress,
                phone: phoneNumber,
                special_instructions: specialInstructions,
                payment_method: paymentMethod
            });

            setOrderId(order.id);
            setOrderPlaced(true);
            localStorage.removeItem('cart');
        } catch (error) {
            alert('Failed to place order. Please try again.');
        }
    };

    if (orderPlaced) {
        return (
            <div className="min-h-screen flex flex-col bg-gray-900">
                <Header />
                <div className="pt-32 pb-24 flex-grow flex items-center">
                    <div className="container mx-auto px-6">
                        <div className="max-w-lg mx-auto bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
                            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h1 className="text-3xl font-light text-white mb-4">Order Placed!</h1>
                            <p className="text-gray-400 mb-6">Your order #{orderId} has been received.</p>
                            <div className="bg-gray-700 rounded-lg p-4 mb-6 text-left">
                                <div className="flex justify-between mb-2"><span className="text-gray-400">Order Type:</span><span className="text-white capitalize">{orderType}</span></div>
                                <div className="flex justify-between mb-2"><span className="text-gray-400">Estimated Time:</span><span className="text-white">25-35 min</span></div>
                                <div className="flex justify-between"><span className="text-gray-400">Total:</span><span className="text-amber-400 font-bold">${total.toFixed(2)}</span></div>
                            </div>
                            <button onClick={() => navigate('/menu')} className="bg-amber-500 text-black px-6 py-3 rounded font-medium hover:bg-amber-400">Back to Menu</button>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="min-h-screen flex flex-col bg-gray-900">
                <Header />
                <div className="pt-32 pb-24 flex-grow flex items-center">
                    <div className="container mx-auto px-6 text-center">
                        <h1 className="text-3xl font-light text-white mb-4">Your Cart is Empty</h1>
                        <p className="text-gray-400 mb-6">Add some items from our menu to get started.</p>
                        <button onClick={() => navigate('/menu')} className="bg-amber-500 text-black px-6 py-3 rounded font-medium hover:bg-amber-400">Browse Menu</button>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-gray-900">
            <Header />

            <div className="pt-32 pb-20 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1554679665-f5537f187268?auto=format&fit=crop&w=2070&q=80')` }}>
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-4xl font-light text-white mb-4">Checkout</h1>
                    <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
                </div>
            </div>

            <div className="py-12 flex-grow">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-6">
                            {/* Cart Items */}
                            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                                <h2 className="text-xl text-white mb-4">Order Summary</h2>
                                {cart.map(item => (
                                    <div key={item.id} className="flex justify-between items-center py-3 border-b border-gray-700 last:border-0">
                                        <div>
                                            <h3 className="text-white">{item.name}</h3>
                                            <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
                                        </div>
                                        <span className="text-amber-400">${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Order Type */}
                            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                                <h2 className="text-xl text-white mb-4">Order Type</h2>
                                <div className="grid grid-cols-2 gap-4">
                                    <button onClick={() => setOrderType('pickup')} className={`p-4 rounded-lg border-2 ${orderType === 'pickup' ? 'border-amber-500 bg-amber-500/10' : 'border-gray-700'}`}>
                                        <p className={`font-medium ${orderType === 'pickup' ? 'text-amber-400' : 'text-white'}`}>Pickup</p>
                                        <p className="text-gray-500 text-sm">Pick up at lounge</p>
                                    </button>
                                    <button onClick={() => setOrderType('delivery')} className={`p-4 rounded-lg border-2 ${orderType === 'delivery' ? 'border-amber-500 bg-amber-500/10' : 'border-gray-700'}`}>
                                        <p className={`font-medium ${orderType === 'delivery' ? 'text-amber-400' : 'text-white'}`}>Delivery</p>
                                        <p className="text-gray-500 text-sm">+$2.00 fee</p>
                                    </button>
                                </div>
                                {orderType === 'delivery' && (
                                    <div className="mt-4">
                                        <label className="block text-gray-400 text-sm mb-2">Delivery Address</label>
                                        <textarea value={deliveryAddress} onChange={e => setDeliveryAddress(e.target.value)} className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white focus:border-amber-500 focus:outline-none" rows="2" required />
                                    </div>
                                )}
                                <div className="mt-4">
                                    <label className="block text-gray-400 text-sm mb-2">Phone Number</label>
                                    <input type="tel" value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white focus:border-amber-500 focus:outline-none" required />
                                </div>
                                <div className="mt-4">
                                    <label className="block text-gray-400 text-sm mb-2">Special Instructions (Optional)</label>
                                    <textarea value={specialInstructions} onChange={e => setSpecialInstructions(e.target.value)} className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white focus:border-amber-500 focus:outline-none" rows="2" />
                                </div>
                            </div>
                        </div>

                        {/* Payment */}
                        <div>
                            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 sticky top-32">
                                <h2 className="text-xl text-white mb-4">Payment</h2>
                                <div className="space-y-3 mb-6">
                                    {['cash', 'card', 'mobile'].map(method => (
                                        <label key={method} className="flex items-center cursor-pointer">
                                            <input type="radio" name="payment" value={method} checked={paymentMethod === method} onChange={e => setPaymentMethod(e.target.value)} className="w-4 h-4 text-amber-500" />
                                            <span className="ml-3 text-gray-300 capitalize">{method === 'cash' ? 'Cash on Delivery' : method === 'card' ? 'Credit/Debit Card' : 'Mobile Payment'}</span>
                                        </label>
                                    ))}
                                </div>
                                <div className="border-t border-gray-700 pt-4 space-y-2">
                                    <div className="flex justify-between text-gray-400"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                                    <div className="flex justify-between text-gray-400"><span>Delivery</span><span>${deliveryFee.toFixed(2)}</span></div>
                                    <div className="flex justify-between text-gray-400"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
                                    <div className="flex justify-between text-white text-lg font-bold pt-2 border-t border-gray-700"><span>Total</span><span className="text-amber-400">${total.toFixed(2)}</span></div>
                                </div>
                                <button onClick={handlePlaceOrder} className="w-full bg-amber-500 text-black py-4 rounded font-medium hover:bg-amber-400 mt-6">Place Order</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Order;
