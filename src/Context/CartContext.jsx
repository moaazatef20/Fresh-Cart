import axios from 'axios';
import { createContext, useState, useEffect, useContext } from 'react';
import { AuthContext } from './AuthContext'; 
import { toast } from 'react-hot-toast';

export const cartContext = createContext();
const CART_STORAGE_KEY = 'freshcart_user_cart';

export function CartContextProvider(props) {
    const [cartProducts, setcartProducts] = useState([]);
    const [totalCartPrice, setTotalCartPrice] = useState(0);
    const [totalCartItems, setTotalCartItems] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    
    const { userData } = useContext(AuthContext);

    async function getCart(userId) {
        if (!userId) {
            setIsLoading(false);
            return;
        } 
        setIsLoading(true);

        const storedCart = localStorage.getItem(CART_STORAGE_KEY);
        if (storedCart) {
            _updateState(JSON.parse(storedCart));
            setIsLoading(false);
            return;
        }

        try {
            const response = await axios.get(`https://dummyjson.com/carts/user/${userId}`);
            const userCart = response.data.carts[0];
            if (userCart) {
                _updateState(userCart); 
                localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(userCart));
            }
        } catch (error) {
            console.error("Failed to get initial cart", error);
            _updateState({ products: [], total: 0 });
        }
        setIsLoading(false);
    }

    useEffect(() => {
        getCart(userData?.id);
    }, [userData?.id]);

    
    async function addProductToCart(productId) {
        if (!userData) return toast.error("Please log in first.");
        try {
            await toast.promise(_addProductLogic(productId, 1), {
                loading: 'Adding product...',
                success: <b>Product added!</b>,
                error: <b>Could not add.</b>,
            });
        } catch (error) { console.error(error); }
    }

    async function removeProductFromCart(productId) {
        if (!userData) return;
        try {
            await toast.promise(_removeProductLogic(productId), {
                loading: 'Removing item...',
                success: <b>Item removed.</b>,
                error: <b>Could not remove.</b>
            });
        } catch (error) { console.error(error); }
    }

    async function updateProductQty(productId, newQuantity) {
        if (!userData) return;
        if (newQuantity < 1) {
            await removeProductFromCart(productId);
            return;
        }
        try {
            await toast.promise(_updateProductQtyLogic(productId, newQuantity), {
                loading: 'Updating quantity...',
                success: <b>Quantity updated.</b>,
                error: <b>Could not update.</b>
            });
        } catch (error) { console.error(error); }
    }

    async function _updateCartApi(userId, updatedCartList) {
        const productsToSendToApi = updatedCartList.map(p => ({
            id: p.id,
            quantity: p.quantity
        }));
        
        return await axios.post(`https://dummyjson.com/carts/add`, {
            userId,
            products: productsToSendToApi 
        });
    }

    function _updateState(cartData) {
        const products = cartData.products || [];
        const total = cartData.total || products.reduce((acc, p) => acc + (p.price * p.quantity), 0);
        
        setcartProducts(products);
        setTotalCartPrice(total);
        const newTotalItems = products.reduce((acc, p) => acc + p.quantity, 0);
        setTotalCartItems(newTotalItems);
        
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({ products, total }));
    }
    
    async function _addProductLogic(productId, quantity) {
        const existingProduct = cartProducts.find(p => p.id === productId);
        let updatedCartList;
        
        if (existingProduct) {
            updatedCartList = cartProducts.map(p => 
                p.id === productId ? { ...p, quantity: p.quantity + quantity } : p
            );
        } else {
            const { data: newProductDetails } = await axios.get(`https://dummyjson.com/products/${productId}`);
            const newProductWithQty = { ...newProductDetails, quantity: quantity };
            updatedCartList = [...cartProducts, newProductWithQty];
        }

        const newTotal = updatedCartList.reduce((acc, p) => acc + (p.price * p.quantity), 0);
        _updateState({ products: updatedCartList, total: newTotal });

        await _updateCartApi(userData.id, updatedCartList);
    }

    async function _removeProductLogic(productId) {
        const newCartList = cartProducts.filter(p => p.id !== productId);
        const newTotal = newCartList.reduce((acc, p) => acc + (p.price * p.quantity), 0);
        _updateState({ products: newCartList, total: newTotal });

        try {
            await _updateCartApi(userData.id, newCartList);
        } catch (error) {
            if (newCartList.length === 0) {
                console.warn("API failed to update empty cart, but UI is updated.");
            } else {
                throw error;
            }
        }
    }

    async function _updateProductQtyLogic(productId, newQuantity) {
        const newCartList = cartProducts.map(p => 
            p.id === productId ? { ...p, quantity: newQuantity } : p
        );

        const newTotal = newCartList.reduce((acc, p) => acc + (p.price * p.quantity), 0);
        _updateState({ products: newCartList, total: newTotal });
        
        await _updateCartApi(userData.id, newCartList);
    }

    return (
        <cartContext.Provider value={{ 
            addProductToCart, 
            removeProductFromCart,
            updateProductQty,
            cartProducts, 
            totalCartPrice, 
            totalCartItems,
            isLoading,
        }}>
            {props.children}
        </cartContext.Provider>
    );
}