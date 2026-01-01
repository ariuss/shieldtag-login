import { useState, useId, useActionState } from "react";
import { useNavigate, Link } from "react-router";
import axios from "axios";

export default function Registration() {
  const navigate = useNavigate();
  const [showAlert, setShowAlert] = useState(false);
  const [alertMode, setAlertMode] = useState('warning');
  const [formState, formAction, isPending] = useActionState(async function (prevState, formData) {
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const response = await axios.post("/api/auth/register", {
        name,
        email,
        password,
      });

      setTimeout(() => {
        navigate(`/login`);
      }, 3000);
      setShowAlert(true);
      setAlertMode("success");

      return { message: "Registration success!" };
    } catch (error) {
      if (error?.response?.data.message) setShowAlert(true);
      setAlertMode(error?.response?.data.errors ? "danger" : "warning");

      return {
        data: {
          name: name,
          email: email,
          password: password,
        },
        message: error?.response?.data.message,
        errors: error?.response?.data.errors,
      };
    }
  }, {});
  const nameFieldId = useId();
  const emailFieldId = useId();
  const passwordFieldId = useId();

  return (
    <form action={formAction} className="card card-body rounded-0" style={{ maxWidth: "25em" }} noValidate>
      <h1 className="h3 mb-3 fw-bold text-center">New Account</h1>
      <div className="form-floating">
        <input
          id={nameFieldId}
          type="text"
          name="name"
          className={`form-control rounded-0${formState?.errors?.name ? " is-invalid" : ""}`}
          placeholder="John Does"
          required
          defaultValue={formState.data?.name}
          {...(formState?.errors?.name ? { "aria-describedby":  nameFieldId + "feedback" } : {})}
        />
        <label htmlFor={nameFieldId}>Name</label>
        {
          formState?.errors?.name &&
          <div id={nameFieldId + "feedback"} className="invalid-feedback">
            {formState?.errors?.name}
          </div>
        }
      </div>
      <div className="form-floating mt-3">
        <input
          id={emailFieldId}
          type="email"
          name="email"
          className={`form-control rounded-0${formState?.errors?.email ? " is-invalid" : ""}`}
          placeholder="name@email.com"
          required
          defaultValue={formState.data?.email}
          {...(formState?.errors?.email ? { "aria-describedby":  emailFieldId + "feedback" } : {})}
        />
        <label htmlFor={emailFieldId}>Email address</label>
        {
          formState?.errors?.email &&
          <div id={emailFieldId + "feedback"} className="invalid-feedback">
            {formState?.errors?.email}
          </div>
        }
      </div>
      <div className="form-floating mt-3">
        <input
          id={passwordFieldId}
          type="password"
          name="password"
          className={`form-control rounded-0${formState?.errors?.password ? " is-invalid" : ""}`}
          placeholder="Password"
          required
          defaultValue={formState.data?.password}
          {...(formState?.errors?.password ? { "aria-describedby": passwordFieldId + "feedback" } : {})}
        />
        <label htmlFor={passwordFieldId}>Password</label>
        {
          formState?.errors?.password &&
          <div id={passwordFieldId + "feedback"} className="invalid-feedback">
            {formState?.errors?.password}
          </div>
        }
      </div>
      {showAlert && (
        <div
          className={`alert alert-dismissible alert-${alertMode} rounded-0 mt-3`}
          role="alert"
        >
          {formState?.message}
          <button
            type="button"
            className="btn-close"
            aria-label="Close"
            onClick={() => setShowAlert(false)}
          ></button>
        </div>
      )}
      <button className="btn btn-primary rounded-0 w-100 mt-3 py-2 text-uppercase" disabled={isPending}>
        Register
      </button>
      <p className="text-center mt-3">
        Already have an account?&nbsp;
        <Link to="/login" className="text-decoration-none">
          Login
        </Link>
      </p>
    </form>
  );
}
