import { jwtDecode } from 'jwt-decode';
import { createContext, useEffect, useState } from 'react';
export const AuthContext = createContext(null);

export function AuthContextProvider(props) {
    const [userData, setUserData] = useState(null);

    function saveUserData() {
        let encodedToken = localStorage.getItem('userToken');
        let decodedData = jwtDecode(encodedToken);
        setUserData(decodedData);
    }

    useEffect(() => {
        if (localStorage.getItem('userToken') !== null) {
            saveUserData();
        }
    }, []);

    function logout() {
        localStorage.removeItem('userToken');
        setUserData(null);
    }

    return (
        <AuthContext.Provider value={{ userData, saveUserData, logout }}>
            {props.children}
        </AuthContext.Provider>
    );
}