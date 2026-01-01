import { useState, useActionState, useId, use } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import api from "../api.js";

export default function ProfileForm({ userPromise }) {
  const { data: user } = use(userPromise);
  const navigate = useNavigate();
  const [showAlert, setShowAlert] = useState(false);
  const [alertMode, setAlertMode] = useState('warning');
  const [formState, formAction, isPending] = useActionState(async function (prevState, formData) {
    const name = formData.get("name");
    const email = formData.get("email");

    try {
      const response = await api.put(`/profile/${id}`, { name, email });

      setShowAlert(true);
      setAlertMode("success");

      return {
        data: {
          name: response.data.name,
          email: response.data.email,
        },
        message: "Profile update success!",
      };
    } catch (error) {
      if (error?.response?.data.message) setShowAlert(true);
      setAlertMode(error?.response?.data.errors ? "danger" : "warning");

      return {
        data: {
          name: name,
          email: email,
        },
        message: error?.response?.data.message,
        errors: error?.response?.data.errors,
      };
    }
  }, {});

  const nameFieldId = useId();
  const emailFieldId = useId();
  
  return (
    <form action={formAction} noValidate>
      <div className="form-floating">
        <input
          id={nameFieldId}
          type="text"
          name="name"
          className={`form-control rounded-0${formState?.errors?.name ? " is-invalid" : ""}`}
          placeholder="John Does"
          required
          defaultValue={formState?.data?.name ?? user?.name}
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
          defaultValue={formState?.data?.email ?? user?.email}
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
      <button
        className="btn btn-success rounded-0 w-100 mt-3 py-2 text-uppercase"
        disabled={isPending}
      >
        Update
      </button>
      <button
        className="btn btn-danger rounded-0 w-100 mt-3 py-2 text-uppercase"
        type="button"
        onClick={async () => {
          await axios.post("/api/auth/logout");
          localStorage.removeItem("accessToken");
          navigate("/");
        }}
      >
        Log Out
      </button>
    </form>
  );
}