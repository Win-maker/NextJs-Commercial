"use client";

import CommonInput from "@/components/CommonInput";
import { useAuth } from "../AuthConfig";
import { SubmitHandler, useForm } from "react-hook-form";
import CommonSubmitButton from "@/components/CommonSubmitButton";

type LoginInputType = {
  email : string;
  password : string
}

export default function LoginForm() {
  const { Login } = useAuth();

const {

      handleSubmit,
      register
   
  } = useForm<LoginInputType>()


  const onSubmit: SubmitHandler<LoginInputType> = (data) => {
    Login(data)
  }


  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <CommonInput label={"Email"} type={"text"} placeholder={"Enter email"} 
       {...register("email")}/>
      <CommonInput
        label={"Password"}
        type={"password"}
        placeholder={"Enter password"}
         {...register("password")}
      />
      <CommonSubmitButton label = {"Login"}/>
    </form>
  );
}
