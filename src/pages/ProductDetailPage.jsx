import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

// Icon is defined directly in the component file.
const LoaderIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg>);

const ProductDetailPage = ({ cart, handleAddToCart, handleRemoveFromCart, cartUpdatingId }) => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
                setProduct(response.data);
            } catch (e) {
                setError('Failed to load product details.');
                console.error("Failed to fetch product:", e);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) {
        return (<div className="flex justify-center items-center h-screen"><div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-indigo-500"></div></div>);
    }

    if (error) {
        return <div className="text-center text-red-500 mt-10 text-xl">{error}</div>;
    }
    
    if (!product) return null;

    const cartItem = cart.find(item => item.productId === product.id);
    const isInCart = !!cartItem;
    const isUpdating = cartUpdatingId === product.id;

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="md:flex">
                    <div className="md:w-1/2 p-8 flex justify-center items-center">
                        <img src={product.image} alt={product.title} className="max-h-96 object-contain"/>
                    </div>
                    <div className="md:w-1/2 p-8 flex flex-col justify-center">
                        <h1 className="text-3xl font-bold text-gray-800">{product.title}</h1>
                        <p className="text-gray-500 mt-2 capitalize">{product.category}</p>
                        <p className="text-3xl font-bold text-gray-900 my-4">${product.price.toFixed(2)}</p>
                        
                        <div className="mt-4">
                           <h2 className="text-lg font-semibold text-gray-700">Description</h2>
                           <p className="text-gray-600 mt-2">{product.description}</p>
                        </div>

                        <div className="mt-6">
                           {isInCart ? (
                                                                <button
                                                                    onClick={() => handleRemoveFromCart(cartItem.id)}
                                                                    disabled={isUpdating}
                                                                    className="animated-btn remove-btn w-full px-6 py-3 text-base font-semibold rounded-xl flex items-center justify-center disabled:opacity-50"
                                                                >
                                                                    {isUpdating ? <LoaderIcon className="animate-spin h-5 w-5"/> : (
                                                                        <span className="btn-text">Remove from Cart</span>
                                                                    )}
                                                                    <span className="btn-bg"></span>
                                                                </button>
                              ) : (
                                                                                                <button
                                                                                                    onClick={() => handleAddToCart(product)}
                                                                                                    disabled={isUpdating}
                                                                                                    className="animated-btn add-btn w-full px-6 py-3 text-base font-semibold rounded-xl flex items-center justify-center disabled:opacity-50"
                                                                                                >
                                                                                                    {isUpdating ? <LoaderIcon className="animate-spin h-5 w-5"/> : (
                                                                                                        <span className="btn-text">Add to Cart</span>
                                                                                                    )}
                                                                                                    <span className="btn-bg"></span>
                                                                                                </button>
                              )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;