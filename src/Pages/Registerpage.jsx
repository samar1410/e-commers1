import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as yup from "yup";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {

    const navigate = useNavigate();

    const handleRegisterSubmit = (vals) => {
        let domain = "https://bookstore.eraasoft.pro/api";
        let endpoint = "/register";
        let url = domain + endpoint;
    console.log(vals)

        let data = {
            first_name: vals.firstName,
            last_name: vals.lastName,
            email: vals.email,
            password: vals.password,
            password_confirmation: vals.cPassword,

        };

        axios.post(url, data)
            .then(res => {
                toast.success("Registered Successfully");
                navigate("/");
                console.log(res);
                
            })
            .catch(err => {
                let msg = err.response.data.error.message;
                toast.error(msg);
                console.log(err);
            });
    };

    const formValidate = yup.object({
        username: yup.string().required("User name is required"),
        email: yup
            .string()
            .required("Email is required")
            .email("Invalid email"),
        password: yup
            .string()
            .required("Password is required")
            .matches(
                /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{6,}$/,
                "كلمة المرور يجب أن تحتوي على حرف كبير ورقم وطولها 6 أحرف على الأقل"
            ),
    });

    return (
        <div className="w-full h-[100vh] flex items-center justify-center">
            <Formik
                validationSchema={formValidate}
                initialValues={{ firstName: "", lastName: "", email: "", password: "", cPassword: "" }}
                onSubmit={handleRegisterSubmit}
            >
                <Form className="bg-white flex flex-col w-[400px] gap-4 p-4 rounded shadow border">
                    <h1 className="text-black text-xl font-bold text-center">
                        Welcome
                    </h1>

                    <Field
                        name="firstName"
                        type="text"
                        className="input bg-gray-800 text-white w-full border p-2"
                        placeholder="Enter your name"
                    />
                    <ErrorMessage
                        name="firstName"
                        component="div"
                        className="text-red-600"
                    />
                    <Field
                        name="lastName"
                        type="text"
                        className="input bg-gray-800 text-white w-full border p-2"
                        placeholder="Enter your name"
                    />
                    <ErrorMessage
                        name="lastName"
                        component="div"
                        className="text-red-600"
                    />

                    <Field
                        name="email"
                        type="email"
                        className="input bg-gray-800 text-white w-full border p-2"
                        placeholder="Enter your email"
                    />
                    <ErrorMessage
                        name="email"
                        component="div"
                        className="text-red-600"
                    />

                    <Field
                        name="password"
                        type="password"
                        className="input bg-gray-800 text-white w-full border p-2"
                        placeholder="Enter your password"
                    />
                    <ErrorMessage
                        name="password"
                        component="div"
                        className="text-red-600"
                    />

                    <Field
                        name="cPassword"
                        type="password"
                        className="input bg-gray-800 text-white w-full border p-2"
                        placeholder="Enter your password"
                    />
                    <ErrorMessage
                        name="cPassword"
                        component="div"
                        className="text-red-600"
                    />

                    <button
                        className="btn btn-error text-white p-2 rounded"
                        type="submit"
                    >
                        Register
                    </button>
                </Form>
            </Formik>
        </div>
    );
}