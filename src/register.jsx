
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AutherContext";
import { useContext } from "react";
export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {register}=useContext(AuthContext);
  const formik = useFormik({
    initialValues: {
      firstname: "",
      lastname: "",
      address: "",
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      firstname: Yup.string().required("First name is required"),
      lastname: Yup.string().required("Last name is required"),
      address: Yup.string().required("Address is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string()
        .min(6, "Must be at least 6 characters")
        .required("Password is required"),
    }),
    onSubmit: (values) => {
      const success=register(
        values.firstname,
        values.lastname,
        values.address,
        values.email,
        values.password
      )
     if(success){
      alert('Register done successfully!!!');
      navigate('/login');
     }
  },
  });

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Registration</h1>
      <form onSubmit={formik.handleSubmit}>
        <input
          type="text"
          name="firstname"
          placeholder="Enter first name"
          value={formik.values.firstname}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
    {formik.touched.firstname&&formik.errors.firstname&&(
      <div style={{color:'red'}}>{formik.errors.message}</div>
    )}
        <input
          type="text"
          name="lastname"
          placeholder="Enter last name"
          value={formik.values.lastname}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
     {formik.touched.lastname&&formik.errors.lastname&&(
      <div style={{color:'red'}}>{formik.errors.message}</div>
     )}
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
      {formik.touched.email&&formik.errors.lastname&&(
        <div style={{color:'red'}}>{formik.errors.message}</div>
      )}
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.password&&formik.touched.errors&&(
          <div style={{color:'red'}}>{formik.errors.password}</div>
        )}
        <textarea
          name="address"
          placeholder="Enter address"
          value={formik.values.address}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.address&&formik.touched.address&&(
          <div style={{color:"red"}}>{formik.errors.address}</div>
        )}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
