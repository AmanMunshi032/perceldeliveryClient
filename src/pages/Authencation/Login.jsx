import React from "react";
import { useForm } from "react-hook-form";

import { Link, useLocation, useNavigate } from "react-router";

import SocialLogin from "../Shared/SocialLogin";
import UseAuth from "../../hooks/useAuth";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { Signin } = UseAuth();
  const location = useLocation();
  const Navigate = useNavigate();
  const from = location.state?.from || "/";
  const onSubmit = (data) => {
    console.log(data);
    Signin(data.email, data.password)
      .then((result) => {
        console.log(result);
        Navigate(from);
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <div className="h-screen mt-20 md:mt-0 space-y-14  gap-8 md:flex  justify-center items-center">
      <div className="card w-full max-w-sm shrink-0 space-y-5">
        <div className="card-body">
          <h1 className="text-4xl font-bold ">Welcome Back</h1>
          <p>Login with Profast</p>
          <form onSubmit={handleSubmit(onSubmit)}>
            <label className="label">Email</label>
            <input
              type="email"
              {...register("email")}
              className="input"
              placeholder="Email"
            />

            <label className="label">Password</label>
            <input
              type="password"
              {...register("password", {
                required: true,
                minLength: 6,
                maxLength: 8,
              })}
              className="input "
              placeholder="Password"
            />
            {errors.password?.type === "required" && (
              <p className="text-red-500">password required</p>
            )}
            <div className="mt-2">
              <a className="link link-hover ">Forget password</a>
            </div>
            {errors.password?.type === "maxLength" && (
              <p className="text-red-500">password mast be 8 caracter</p>
            )}
            {errors.password?.type === "minLength" && (
              <p className="text-red-500">password mast be 6 caracter</p>
            )}
            <button
              type="submit"
              className="btn  text-black bg-[#CAEB66]  w-full mt-4"
            >
              Login
            </button>
          </form>
          <SocialLogin></SocialLogin>
          <p>
            Don’t have any account?
            <Link
              state={from}
              className=" text-blue-500 underline ml-2 font-bold"
              to="/Register"
            >
              Regester
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
