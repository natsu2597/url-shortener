import React, { useState } from 'react'
import { set, useForm } from 'react-hook-form'
import TextField from './TextField';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import toast from 'react-hot-toast';
import { useLogin } from '../hooks/useLogin';





const Login = () => {

  const navigate = useNavigate();
  const { mutate : login, isPending } = useLogin();



  const {
    register,
    handleSubmit,
    reset,
    formState : {errors}
  } = useForm({
    defaultValues : {
      username : '',
      email : '',
      password : ''
    },
    mode : "onTouched"
  });  

  const loginHandler = async (data) => {

        
        login(data, {
          onSuccess : () => {
            reset();
            navigate("/dashboard");
          }
        })
        
 
  }


  return (
    <div className='min-h-screen md:px-[217px] md:py-4 px-[55px] py-6 mt-10'>
      <div className='flex gap-16'>
        <div className='flex flex-col'>
          <h1 className='text-4xl text-[#D9D9D9] font-semibold'>
            Login and Start sharing
          </h1>
          <p className='text-lg text-[#D9D9D9] font-semibold mt-1'>
            Don't have an account?<br/>
            Sign up
          </p>
          <div className='flex w-[400px] rounded-3xl backdrop-blur-3xl bg-[#ffffff25] py-8 px-8 mt-8'>
            <form onSubmit={handleSubmit(loginHandler)} className='flex flex-col gap-6'>

              <div className='flex flex-col'>
                  <TextField
                  label="Username"
                  required
                  id="username"
                  type="text"
                  message="Username is required"
                  placeholder="Enter you username"
                  register={register}
                  errors={errors}
                  />
              </div>

               <div className='flex flex-col'>
                  <TextField
                  label="Password"
                  required
                  id="password"
                  type="password"
                  message="Password is required"
                  placeholder="Enter your password"
                  register={register}
                  errors={errors}
                  />
              </div>

              <button disabled={isPending} type='submit' className='bg-[#E36414] py-2 px-2 font-semibold text-[#ffffff] rounded-md w-[85px]'>{isPending ? "Loading..." : "Login"}</button>
            </form>
          </div>
          
        </div>

        <div className='flex items-center ml-10'>
          <img src="/login.png" alt="" />
        </div>
      </div>
      
    </div>
  )
}

export default Login