import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as yup from "yup";
import axios from "axios";
import toast from "react-hot-toast";

export default function LoginPage() {

  const handleSubmit = (values) => {
    let domain = "http://82.112.241.233:2500";
    let endpoint = "/api/auth/local";
    let url = domain + endpoint;

    let data = {
      identifier: values.email,
      password: values.password
    };

    axios
      .post(url, data)
      .then(res => {
        let user = res.data.user;
        console.log("Response from server:", res.data);
        toast.success("Registration successful ");
        if (values.rememberIndex) {
          localStorage.setItem('token', res.data.jwt)
        } else {
          sessionStorage.setItem('token', res.data.jwt)
        }


      })
      .catch(err => {
        toast.error('wrong username or pasword')
        console.log(err);
      });
  };

  const formValidate = yup.object({
    email: yup.string().required("Email is required").email("Invalid email"),
    password: yup.string().required("Password is required")
  });

  return (
    <>
      <div className="w-full h-[100vh] flex items-center justify-center">
        <Formik
          validationSchema={formValidate}
          initialValues={{ email: "", password: "", remember: false }}
          onSubmit={handleSubmit}
        >
          <Form className="bg-white flex flex-col w-[400px] gap-4 p-4 rounded shadow border">
            <h1 className="text-black">Welcome</h1>


            <Field name="email" type="email" className="input bg-gray-800 w-full border" placeholder="enter your email" />
            <ErrorMessage name="email" component="div" className="text-red-600" />

            <Field name="password" type="password" className="input bg-gray-800 w-full border" placeholder="enter your password" />
            <ErrorMessage name="password" component="div" className="text-red-600" />

            <div className="flex items-center gap-2">
              <Field type="checkbox" name="remember" />
              <label className="text-black">Remember Me</label>
            </div>

            <button className="btn btn-error" type="submit">Register</button>
          </Form>
        </Formik>

      </div>

    </>
  );
}