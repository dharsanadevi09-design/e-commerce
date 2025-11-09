import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const Auth = () => {
  const { setShowUserLogin, axios, setUser, setCartItems, fetchUser } = useAppContext();
  const [isLogin, setIsLogin] = useState(true);
  const [data, setData] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const onChangeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const onLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const endpoint = isLogin ? "/api/user/login" : "/api/user/register";
    try {
      const response = await axios.post(endpoint, data);
      if (response.data.success) {
        toast.success(response.data.message);
        await fetchUser(); // Refetch user data to update context
        setShowUserLogin(false);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <form
        onSubmit={onLogin}
        className="relative bg-white text-text-body p-8 rounded-lg shadow-xl w-full max-w-sm"
      >
        <button
          type="button"
          onClick={() => setShowUserLogin(false)}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700"
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-text-header">
              {isLogin ? "Login" : "Sign Up"}
            </h2>
             <p className="text-sm text-text-muted mt-1">Welcome back! Please login to your account.</p>
        </div>
        
        <div className="flex flex-col gap-4">
          {!isLogin && (
            <InputField type="text" name="name" placeholder="Your Name" value={data.name} onChange={onChangeHandler} required />
          )}
          <InputField type="email" name="email" placeholder="Email Address" value={data.email} onChange={onChangeHandler} required />
          <InputField type="password" name="password" placeholder="Password" value={data.password} onChange={onChangeHandler} required />
        </div>

         <div className="flex justify-between items-center mt-4 text-xs">
            <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 text-primary focus:ring-primary"/>
                <span>Remember me</span>
            </label>
            <a href="#" className="text-primary hover:underline">Forgot Password?</a>
        </div>
        
        <button
          type="submit"
          disabled={loading}
          className="w-full mt-6 py-3 bg-primary text-white font-bold rounded-md hover:bg-primary-dark transition-colors disabled:opacity-70"
        >
          {loading ? 'Processing...' : (isLogin ? 'Login' : 'Sign Up')}
        </button>
        
        <div className="mt-4 text-center text-sm">
          {isLogin ? (
            <p>
              Don't have an account?{" "}
              <span onClick={() => setIsLogin(false)} className="font-bold text-primary cursor-pointer hover:underline">
                Sign Up
              </span>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <span onClick={() => setIsLogin(true)} className="font-bold text-primary cursor-pointer hover:underline">
                Login
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

const InputField = (props) => (
    <div>
        <label className="block text-sm font-medium mb-1">{props.placeholder}</label>
        <input 
            {...props}
            className="w-full px-4 py-2 border border-border rounded-md outline-none focus:ring-2 focus:ring-primary"
        />
    </div>
);

export default Auth;