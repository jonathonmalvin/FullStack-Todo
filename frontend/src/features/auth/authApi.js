import api from "../../api"


// user registration a jokhon call korbe tokhon data ta pathabe
export const registration = (data) => api.post('/auth/registration', data) // user url ta dibe ar data ta ay route a click korbe
// user login a jokhon call korbe tokhon data ta pathabe
export const login = (data) => api.post('/auth/login', data)
// user verification a jokhon call korbe tokhon data ta pathabe
export const verifyEmail = (token) => api.get(`/auth/verification/${token}`);
// user forgot password a jokhon call korbe tokhon data ta pathabe
export const forgotPassword = (data) => api.post('/auth/forgot-password', data)
// user reset password a jokhon call korbe tokhon data ta pathabe
export const resetPassword = ( token ,data) => api.post(`/auth/reset-password/${token}`,data)
