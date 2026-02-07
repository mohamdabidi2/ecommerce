import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, ArrowLeft, Truck, ShieldCheck, Heart, Share2, Loader, Star, Globe, Check, ChevronRight } from 'lucide-react';
import API from '../api';
import useCartStore from '../store/useCartStore';
import useAuthStore from '../store/useAuthStore';
import { Link } from 'react-router-dom';
import { getImageUrl } from '../utils/imageUrl';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [mainImage, setMainImage] = useState('');
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [submittingReview, setSubmittingReview] = useState(false);
    const [activeTab, setActiveTab] = useState('description');

    const { addToCart, cartItems } = useCartStore();
    const { user, setAuthModal } = useAuthStore();
    const [isInWishlist, setIsInWishlist] = useState(false);

    useEffect(() => {
        const fetchWishlistStatus = async () => {
            if (user) {
                try {
                    const { data } = await API.get('/users/wishlist');
                    setIsInWishlist(data.some(item => item._id === id));
                } catch (err) {
                    console.error(err);
                }
            }
        };
        fetchWishlistStatus();
    }, [user, id]);

    const toggleWishlist = async () => {
        if (!user) {
            setAuthModal(true, 'login');
            return;
        }

        try {
            if (isInWishlist) {
                await API.delete(`/users/wishlist/${id}`);
                setIsInWishlist(false);
            } else {
                await API.post(`/users/wishlist/${id}`);
                setIsInWishlist(true);
            }
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await API.get(`/products/${id}`);
                setProduct(data);
                setMainImage(data.images[0]);
                fetchRelated(data.category?._id || data.category);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        const fetchRelated = async (categoryId) => {
            try {
                const { data } = await API.get(`/products?category=${categoryId}`);
                setRelatedProducts(data.products.filter(p => p._id !== id).slice(0, 6));
            } catch (err) {
                console.error(err);
            }
        };

        fetchProduct();
    }, [id]);

    const submitReviewHandler = async (e) => {
        e.preventDefault();
        setSubmittingReview(true);
        try {
            await API.post(`/products/${id}/reviews`, { rating, comment });
            alert('Review submitted successfully');
            const { data } = await API.get(`/products/${id}`);
            setProduct(data);
            setRating(0);
            setComment('');
        } catch (err) {
            alert(err.response?.data?.message || 'Error submitting review');
        } finally {
            setSubmittingReview(false);
        }
    };

    const handleAddToCart = () => {
        addToCart(product, quantity);
    };

    if (loading) return (
        <div className="h-screen flex items-center justify-center">
            <Loader className="w-12 h-12 text-primary animate-spin" />
        </div>
    );

    if (!product) return <div className="text-center py-20">Product not found</div>;

    const inCartQty = cartItems.find(x => x._id === product._id)?.quantity || 0;
    const effectivePrice = product.discountPrice || product.price;
    const hasDiscount = product.discountPrice > 0;

    return (
        <div className="max-w-[1400px] mx-auto space-y-8 pb-20">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                <ChevronRight className="w-4 h-4" />
                <Link to="/products" className="hover:text-primary transition-colors">Shop</Link>
                <ChevronRight className="w-4 h-4" />
                <span className="text-dark font-bold truncate">{product.name}</span>
            </div>

            {/* Main Product Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Image Gallery - Left Side */}
                <div className="lg:col-span-5 space-y-4">
                    <div className="aspect-square bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm relative group">
                        <img
                            src={getImageUrl(mainImage)}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                        {hasDiscount && (
                            <div className="absolute top-6 left-6 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-black uppercase shadow-lg">
                                {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
                            </div>
                        )}
                        {product.stock === 0 && (
                            <div className="absolute inset-0 bg-dark/60 backdrop-blur-sm flex items-center justify-center">
                                <span className="bg-white text-dark px-6 py-3 rounded-2xl font-black uppercase tracking-widest">Out of Stock</span>
                            </div>
                        )}
                    </div>

                    {/* Thumbnail Images */}
                    <div className="grid grid-cols-4 gap-3">
                        {product.images.map((img, idx) => (
                            <button
                                key={idx}
                                onClick={() => setMainImage(img)}
                                className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${mainImage === img ? 'border-primary shadow-lg' : 'border-gray-100 hover:border-gray-300'}`}
                            >
                                <img src={getImageUrl(img)} alt="" className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Info - Right Side */}
                <div className="lg:col-span-7 space-y-6">
                    {/* Title & Category */}
                    <div>
                        <p className="text-sm font-bold text-primary uppercase tracking-widest mb-2">{product.category?.name || 'Collection'}</p>
                        <h1 className="text-4xl font-black text-dark leading-tight mb-4">{product.name}</h1>

                        {/* Rating */}
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <div className="flex text-luxury-gold">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                                    ))}
                                </div>
                                <span className="text-sm font-bold text-gray-600">{product.rating.toFixed(1)}</span>
                            </div>
                            <span className="text-sm text-gray-400">|</span>
                            <a href="#reviews" className="text-sm font-bold text-primary hover:underline">{product.numReviews} reviews</a>
                        </div>
                    </div>

                    <div className="h-px bg-gray-100"></div>

                    {/* Price */}
                    <div className="space-y-2">
                        <div className="flex items-baseline gap-4">
                            <span className="text-5xl font-black text-primary">{effectivePrice} TND</span>
                            {hasDiscount && (
                                <span className="text-2xl font-bold text-gray-400 line-through">{product.price} TND</span>
                            )}
                        </div>
                        {hasDiscount && (
                            <p className="text-sm font-bold text-green-600">You save {(product.price - product.discountPrice).toFixed(2)} TND ({Math.round(((product.price - product.discountPrice) / product.price) * 100)}%)</p>
                        )}
                    </div>

                    <div className="h-px bg-gray-100"></div>

                    {/* Key Features */}
                    <div className="space-y-3">
                        <h3 className="font-black text-dark uppercase tracking-tight text-sm">Key Features</h3>
                        <ul className="space-y-2">
                            <li className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                <span className="text-sm text-gray-600 font-medium">Premium quality materials</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                <span className="text-sm text-gray-600 font-medium">Available stock: <strong className="text-dark">{product.stock} units</strong></span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                <span className="text-sm text-gray-600 font-medium">Fast & free shipping</span>
                            </li>
                        </ul>
                    </div>

                    <div className="h-px bg-gray-100"></div>

                    {/* Quantity & Actions */}
                    <div className="space-y-4 bg-slate-50/50 p-6 rounded-3xl border border-gray-100">
                        <div className="flex items-center gap-4">
                            <label className="text-sm font-black text-dark uppercase tracking-widest">Quantity:</label>
                            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="px-4 py-2 hover:bg-gray-50 font-bold transition-colors"
                                >-</button>
                                <span className="px-6 py-2 font-black text-dark border-x border-gray-200">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(Math.min(product.stock - inCartQty, quantity + 1))}
                                    disabled={quantity >= (product.stock - inCartQty)}
                                    className="px-4 py-2 hover:bg-gray-50 font-bold disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >+</button>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={handleAddToCart}
                                disabled={product.stock === 0 || inCartQty >= product.stock}
                                className="flex-1 bg-primary hover:bg-primary-dark text-white font-black py-4 px-8 rounded-2xl transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:bg-gray-400 disabled:cursor-not-allowed shadow-lg shadow-primary/20"
                            >
                                <ShoppingCart className="w-5 h-5" />
                                {product.stock === 0 ? 'Out of Stock' : inCartQty >= product.stock ? 'Max in Cart' : 'Add to Cart'}
                            </button>
                            <button
                                onClick={toggleWishlist}
                                className={`px-6 py-4 rounded-2xl border-2 transition-all ${isInWishlist ? 'bg-secondary border-secondary text-white' : 'border-gray-200 text-gray-600 hover:border-secondary hover:text-secondary'}`}
                            >
                                <Heart className={`w-6 h-6 ${isInWishlist ? 'fill-current' : ''}`} />
                            </button>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-2 gap-4 pt-4">
                            <div className="flex items-center gap-3 text-sm">
                                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                    <Truck className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="font-bold text-dark text-xs">Free Shipping</p>
                                    <p className="text-xs text-gray-500">Orders over 50 TND</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <div className="w-10 h-10 rounded-xl bg-luxury-gold/10 flex items-center justify-center">
                                    <ShieldCheck className="w-5 h-5 text-luxury-gold" />
                                </div>
                                <div>
                                    <p className="font-bold text-dark text-xs">Secure Payment</p>
                                    <p className="text-xs text-gray-500">100% Protected</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs Section */}
            <div className="mt-12">
                <div className="border-b border-gray-200">
                    <div className="flex gap-8">
                        {['description', 'reviews'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`pb-4 font-black uppercase tracking-widest text-sm transition-colors relative ${activeTab === tab ? 'text-primary' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                {tab}
                                {activeTab === tab && (
                                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="py-8">
                    {activeTab === 'description' && (
                        <div className="prose prose-lg max-w-none">
                            <p className="text-gray-600 leading-relaxed">{product.description}</p>
                        </div>
                    )}

                    {activeTab === 'reviews' && (
                        <div id="reviews" className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                            {/* Review Summary */}
                            <div className="space-y-6">
                                <div className="bg-slate-50 p-8 rounded-3xl border border-gray-100">
                                    <div className="text-center space-y-3">
                                        <div className="text-6xl font-black text-dark">{product.rating.toFixed(1)}</div>
                                        <div className="flex justify-center text-luxury-gold">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className={`w-6 h-6 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                                            ))}
                                        </div>
                                        <p className="text-sm font-bold text-gray-500">{product.numReviews} reviews</p>
                                    </div>
                                </div>

                                {user ? (
                                    <form onSubmit={submitReviewHandler} className="bg-white p-6 rounded-3xl border border-gray-100 space-y-4">
                                        <h3 className="font-black text-dark uppercase tracking-tight">Write a Review</h3>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Rating</label>
                                            <div className="flex gap-2">
                                                {[1, 2, 3, 4, 5].map((num) => (
                                                    <button
                                                        key={num}
                                                        type="button"
                                                        onClick={() => setRating(num)}
                                                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${rating >= num ? 'bg-luxury-gold text-white' : 'bg-slate-100 text-gray-400 hover:bg-slate-200'}`}
                                                    >
                                                        <Star className={`w-5 h-5 ${rating >= num ? 'fill-current' : ''}`} />
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Comment</label>
                                            <textarea
                                                required
                                                value={comment}
                                                onChange={(e) => setComment(e.target.value)}
                                                className="w-full bg-slate-50 border border-gray-200 rounded-2xl p-4 text-sm font-medium focus:ring-2 ring-primary/20 outline-none min-h-[100px] resize-none"
                                                placeholder="Share your thoughts..."
                                            ></textarea>
                                        </div>
                                        <button
                                            disabled={submittingReview || rating === 0}
                                            type="submit"
                                            className="w-full bg-dark text-white font-black py-3 rounded-xl uppercase tracking-widest text-xs hover:bg-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {submittingReview ? <Loader className="w-4 h-4 animate-spin mx-auto" /> : 'Submit Review'}
                                        </button>
                                    </form>
                                ) : (
                                    <div className="bg-slate-50 p-6 rounded-3xl border border-gray-100 text-center space-y-3">
                                        <p className="font-bold text-gray-600 text-sm">Please log in to write a review</p>
                                        <button onClick={() => setAuthModal(true, 'login')} className="btn-primary w-full h-12 rounded-xl text-xs">Log In</button>
                                    </div>
                                )}
                            </div>

                            {/* Reviews List */}
                            <div className="lg:col-span-2 space-y-4">
                                {product.reviews.length === 0 ? (
                                    <div className="text-center py-12 bg-slate-50/50 rounded-3xl border border-dashed border-gray-200">
                                        <Globe className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                                        <p className="text-gray-400 font-bold text-sm">No reviews yet</p>
                                    </div>
                                ) : (
                                    product.reviews.map((review) => (
                                        <div key={review._id} className="bg-white p-6 rounded-3xl border border-gray-100">
                                            <div className="flex justify-between items-start mb-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center font-black text-primary uppercase">
                                                        {review.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-black text-dark text-sm">{review.name}</h4>
                                                        <p className="text-xs text-gray-400">{new Date(review.createdAt).toLocaleDateString()}</p>
                                                    </div>
                                                </div>
                                                <div className="flex text-luxury-gold">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : ''}`} />
                                                    ))}
                                                </div>
                                            </div>
                                            <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <div className="mt-16 space-y-8">
                    <div className="flex justify-between items-end">
                        <div>
                            <p className="text-primary font-black uppercase tracking-widest text-xs mb-2">Similar Items</p>
                            <h2 className="text-3xl font-black text-dark">You May Also Like</h2>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {relatedProducts.map((p) => (
                            <Link key={p._id} to={`/product/${p._id}`} className="group space-y-3">
                                <div className="aspect-square rounded-2xl overflow-hidden bg-white border border-gray-100 relative">
                                    <img src={getImageUrl(p.images[0])} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    {p.discountPrice > 0 && (
                                        <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-black">SALE</div>
                                    )}
                                </div>
                                <div>
                                    <h4 className="font-bold text-dark text-sm truncate group-hover:text-primary transition-colors">{p.name}</h4>
                                    <div className="flex items-center gap-2">
                                        <p className="text-lg font-black text-primary">{p.discountPrice || p.price} TND</p>
                                        {p.discountPrice > 0 && <p className="text-xs text-gray-400 line-through">{p.price} TND</p>}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductDetails;
