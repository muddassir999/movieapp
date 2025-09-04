import { createSlice} from '@reduxjs/toolkit'
const stored=localStorage.getItem('user')?JSON.parse(localStorage.getItem('user')):null;
const initialState={
user:stored,
};
const counterSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
   login: (state,action) => {
    const {email,password}=action.payload;
    const stored=JSON.parse(localStorage.getItem('register'));
    const admin={name:'admin',email,role:'admin'};
    if(admin.email==="admin123@gmail.com"&&admin.password==='admin123'){
    localStorage.setItem("user",JSON.stringify(admin));
    state.user=admin;
    }
    if(stored&&stored.email===email&&stored.password===password){
    localStorage.setItem('user',JSON.stringify(stored));
    state.user=stored;
    return true;
    }
    return false;
    },
    logout: (state) => {
    localStorage.removeItem('user');
    state.user=null;
    },
    register:(action)=>{
    const{firstname,lastname,address,email,password}=action.payload;
    const newUser={firstname,lastname,address,email,password};
    localStorage.getItem('register',JSON.parse(newUser));
    }
  }
})

export const { login,logout,register} = counterSlice.actions
export default counterSlice.actions;