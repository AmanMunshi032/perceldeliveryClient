import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router';

import SocialLogin from '../Shared/SocialLogin';
import UseAuth from '../../hooks/useAuth';
import axios from 'axios';
import Axiousesinstent from '../../Hooks/Axiousesinstent';

const Register = () => {
 const { register,handleSubmit, formState:{errors}}= useForm ()
 const {  CreatUser, UpdateUserprofile,user}=UseAuth()
 console.log(user)
 const [profilepic,setprofile]=useState('')
const  axiousesInstance=Axiousesinstent()
 const location=useLocation()
 const Navigate = useNavigate()
   const from = location.state?.from || '/' 
 const onSubmit = data =>{
    console.log(data)
      CreatUser(data.email,data.password)
      .then( async(result)=>{
        console.log(result.user)
      //update userinfo  data base
      const userInfo = {
        email:data.email.toLowerCase(),
        role: 'user', //defold role
        created_at :new Date().toISOString(),
         last_log_in: new Date().toISOString()
      }

const userRes = await axiousesInstance.post('/users',userInfo)
console.log(userRes.data)
       // update userprofilepic firebase
       const updateProfile= ({
        displayName:data.name,
        photoURL:profilepic,
       })
        UpdateUserprofile(updateProfile)
        .then(()=>{
          Navigate(from)
          console.log('My profile update')
        })
        .catch(error=>{
          console.log(error)
        })

      })
      .catch(error=>{
        console.error(error)
      })

 }

 const handelimageuplode= async(e)=>{
   const image = e.target.files[0]
   const formData  = new FormData()
   formData.append('image',image)
   const imageurl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_uplode_key}`
   const res= await axios.post(imageurl,formData)
   setprofile(res.data.data.url)
 }
    return (
       
                <div className=" mt-20 md:mt-0 space-y-14  gap-8 md:flex  justify-center items-center">
        <div className="card w-full max-w-sm shrink-0 space-y-5">
          <div className="card-body">
          <h1 className="text-4xl font-bold ">Create an Account</h1>
          <p>Register with Profast</p>
              <div>
          <img
            className='rounded-full w-12 '
            src={user?.photoURL} />
        </div>
            
            <form onSubmit={handleSubmit(onSubmit)} >
              <label className="label">Your profil picture added</label>
              <input type="file" 
              onChange={handelimageuplode}
              className="input" placeholder="Your profil picture" />
              <label className="label">Name</label>
              <input type="text" {...register('name',{required:true})} className="input" placeholder="Name" />
              {
                errors.name?.type ==="required" && <p className='text-red-600'>Name is required</p>
              }
              <label className="label">Email</label>
              <input type="email" {...register('email',{required:true})} className="input" placeholder="Email" />
              {
                errors.email?.type === "required" && <p className='text-red-500'>Email is required</p>
              }

              <label className="label">Password</label>
              <input type="password" {...register('password',{
                required:true,
                minLength:6,
                maxLength:8,
                
              })}
                className="input " placeholder="Password" />
                {
                  errors.password?.type === 'required' && <p className='text-red-500'>password required</p>
                  
                }
             
                {
                  errors.password?.type === 'maxLength' && <p className='text-red-500'>password mast be 8 caracter</p>
                  
                }
                {
                  errors.password?.type === 'minLength' && <p className='text-red-500'>password mast be 6 caracter</p>
                  
                }
              <button type='submit' className="btn  text-black bg-[#CAEB66]  w-full mt-4">Register</button>
            </form>
                <SocialLogin></SocialLogin>
            <p>Already have an account?<Link className=" text-blue-500 underline ml-2 font-bold" to ='/Login'>Login</Link></p>
          </div>
        </div>
    </div>
    );
};

export default Register;