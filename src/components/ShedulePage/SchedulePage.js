import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

const ShedulePage = () => {
    const location = useLocation();
    const { token } = location.state;

    const handleSubmit = async () => {
        if (!token) {
            console.error("Token is missing!");
            return;
        }

        try {
            const response = await axios.get("http://localhost:1337/api/schedule", {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                withCredentials: true
            });

            console.log("Schedule received:", response.data);
        } catch (error) {
            console.log(error);
            console.error("An error occurred:", error.response);
        }


    };

    useEffect(() => {
        handleSubmit();
    }, []);


    return (
        <div>
        </div>
    );
};

export default ShedulePage;
