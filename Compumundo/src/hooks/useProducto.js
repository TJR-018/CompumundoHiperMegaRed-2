import { useState, useEffect } from 'react';
import axios from 'axios';
const API_URL = 'https://693f564412c964ee6b6fa905.mockapi.io/producto'; 

export const useProducto = () => {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setIsLoading(true);
                setError(null);

                const response = await axios.get(API_URL);

                setProducts(response.data); 

            } catch (err) {
                console.error("Error fetching products:", err);
                setError("Ocurrió un error al cargar los productos. Por favor, intente más tarde.");
                setProducts([]); 
            } finally {
                setIsLoading(false);
            }
        };

        fetchProducts();

    }, []); 
     
const getProductById = (productId) => {
    return products.find(product => product.id.toString() === productId.toString());};

const filterProductsByName = (searchTerm) => {
    if (!searchTerm) return products;
    const lowerCaseSearch = searchTerm.toLowerCase();
    return products.filter(product =>
        product.name.toLowerCase().includes(lowerCaseSearch));};

    return {
        products,        
        isLoading,       
        error,          
        getProductById,   
        filterProductsByName
    };
}