import { createSlice , createAsyncThunk } from '@reduxjs/toolkit'  //redux async await er jonno use korbo createAsyncThunk

//redux ta basically api call er jonno use kora hoyeche

import * as authApi from "./authApi"  //authApi theke sob gula export kore nibo

export const registration = createAsyncThunk("auth/registration", async (data, {rejectWithValue}) => { //data hocche user theke asbe
    try {
        const response = await authApi.registration(data); 
        return response.data;
    } catch (error) {
        return rejectWithValue(error);
    }
});

export const login = createAsyncThunk("auth/login", async (data, {rejectWithValue}) => { //data hocche user theke asbe
    try {
        const response = await authApi.login(data); 
        return response.data;
    } catch (error) {
        return rejectWithValue(error);
    }
});

export const verification = createAsyncThunk("auth/verification", async (token, {rejectWithValue}) => { //data hocche user theke asbe
    try {
        const response = await authApi.verifyEmail(token); 
        return response.data;
    } catch (error) {
        return rejectWithValue(error);
    }
});

export const forgotPassword = createAsyncThunk("auth/forgotPassword", async (data, {rejectWithValue}) => { //data hocche user theke asbe
    try {
        const response = await authApi.forgotPassword(data); 
        return response.data;
    } catch (error) {
        return rejectWithValue(error);
    }
});

export const reset = createAsyncThunk("auth/reset", async ({ token , data}, {rejectWithValue}) => { //data hocche user theke asbe
    try {
        const response = await authApi.resetPassword(token , data); 
        return response.data;
    } catch (error) {
        return rejectWithValue(error);
    }
});


export const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user : null,
    accessToken : null,
    loading : false,
    error : null,
    message: null,
  },
  reducers: {
// logout api theke asbe na, sudhu state theke data gulo remove kore dibe
   logout: (state) => {  
      state.user = null;
      state.accessToken = null;
     
   }
  },
    extraReducers: (builder) => { //api call gulo extraReducers bah rtkqurry er modhe chole ashe
        builder
        .addCase(login.pending, (state) => {//api call er somoy pending thakbe
            state.loading = true;
        }) 
        .addCase(login.fulfilled, (state,action) =>{ //api call successful hole
            state.loading = false;
            state.error = action.payload.error; //jodi backend theke error ashe tahole seta state e rakhbo
            state.user = {
                email : action.payload.email,
                name : action.payload.name,
            }
            state.message = action.payload.message; //backend theke asha message ta state e rakhbo
            state.accessToken = action.payload.accessToken;
        })
        .addCase(login.rejected, (state,action) => { //api call jodi fail kore
            state.loading = false;
            state.error = action.payload.error;//backend theke asha error ta state e rakhbo
        })
        .addCase(registration.pending, (state) => {//api call er somoy pending thakbe
            state.loading = true;
        })
        .addCase(registration.fulfilled, (state,action) =>{ //api call successful hole 
            state.message = action.payload.message; //backend theke asha message ta state e rakhbo
            state.loading = false;
        })
        .addCase(registration.rejected, (state,action) => { //api call jodi fail kore
            state.loading = false;
            state.error = action.payload.error;//backend theke asha error ta state e rakhbo
        })
        .addCase(verification.pending, (state) => {//api call er somoy pending thakbe
            state.loading = true;
        })
        .addCase(verification.fulfilled, (state,action) =>{ //api call successful hole 
            state.loading = false;
            state.message = action.payload.message; //backend theke asha message ta state e rakhbo
        })
        .addCase(verification.rejected, (state,action) => { //api call jodi fail kore
            state.loading = false;
            state.error = action.payload.error;//backend theke asha error ta state e rakhbo
        })
        .addCase(forgotPassword.pending, (state) => {//api call er somoy pending thakbe
            state.loading = true;
        })
        .addCase(forgotPassword.fulfilled, (state,action) =>{ //api call successful hole 
            state.loading = false;   
            state.message = action.payload.message; //backend theke asha message ta state e rakhbo
        })
        .addCase(forgotPassword.rejected, (state,action) => { //api call jodi fail kore
            state.loading = false;
            state.error = action.payload.error;//backend theke asha error ta state e rakhbo
        })
        .addCase(reset.pending, (state) => {//api call er somoy pending thakbe
            state.loading = true;
        })
        .addCase(reset.fulfilled, (state,action) =>{ //api call successful hole 
            state.loading = false;   
            state.message = action.payload.message; //backend theke asha message ta state e rakhbo
        })
        .addCase(reset.rejected, (state,action) => { //api call jodi fail kore
            state.loading = false;
            state.error = action.payload.error;//backend theke asha error ta state e rakhbo
        })
    }   
})        


export const { logout } = authSlice.actions

export default authSlice.reducer 