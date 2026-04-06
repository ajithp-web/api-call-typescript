import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Style/global.css";
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { apiRequest, getRecaptchaToken } from "./service";
import Navbar from "./components/Navbar";

interface FormData {
  clientFName: string;
  clientLName: string;
  clientEmail: string;
  clientPhone: string;
  clientDesc: string;
}

interface FormErrors {
  clientFName?: string;
  clientLName?: string;
  clientEmail?: string;
  clientPhone?: string;
  clientDesc?: string;
}

interface ContactPayload {
  name: string;
  email: string;
  mobile: string;
  text: string;
  type: number;
  leadSource: string;
  domain: string[];
  budget: number;
  time: string;
  recaptcha: string;
  utm_medium: string;
  utm_source: string;
  utm_campaign: string;
  device: string;
}

function App() {
  const [form, setForm] = useState<FormData>({
    clientFName: "",
    clientLName: "",
    clientEmail: "",
    clientPhone: "",
    clientDesc: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};

    if (!form.clientFName.trim()) {
      newErrors.clientFName = "First name is required";
    }

    if (!form.clientLName.trim()) {
      newErrors.clientLName = "Last name is required";
    }

    if (!form.clientEmail) {
      newErrors.clientEmail = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.clientEmail)) {
      newErrors.clientEmail = "Invalid email format";
    }

    if (!form.clientPhone) {
      newErrors.clientPhone = "Phone number is required";
    } else if (!/^\d{10}$/.test(form.clientPhone)) {
      newErrors.clientPhone = "Enter valid 10-digit phone number";
    }

    if (!form.clientDesc.trim()) {
      newErrors.clientDesc = "Message is required";
    }

    return newErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const token = await getRecaptchaToken("submit");

      const payload: ContactPayload = {
        name: `${form.clientFName} ${form.clientLName}`,
        email: form.clientEmail,
        mobile: form.clientPhone,
        text: form.clientDesc,
        type: 1,
        leadSource: "",
        domain: [],
        budget: 0,
        time: "",
        recaptcha: token,
        utm_medium: "finvesto",
        utm_source: "mw",
        utm_campaign: "",
        device: "pc",
      };

        const res = await apiRequest<ContactPayload>({
        url: "/prod/fv/contact-alt",
        is_post: true,
        data: payload,
      });

      if (res?.success === true || res?.status === "success") {
        alert("Submitted successfully!");

        setForm({
          clientFName: "",
          clientLName: "",
          clientEmail: "",
          clientPhone: "",
          clientDesc: "",
        });

        setErrors({});
      } else {
        alert((res?.message as string) || "Something went wrong!");
      }
    } catch (error) {
      console.error("Submit Error:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="contact-page">
      <Navbar />

      <div className="container mt-3">
        <div className="row contact-box">
          <div className="col-md-6 left-section">
            <h1>Get in touch</h1>
            <p>
              Let's partner and level up your Mutual Fund business together.
            </p>

            <div className="info">
              <div>
                <strong>Email</strong>
                <p>connect@finvesto.in</p>
              </div>

              <div>
                <strong>Phone</strong>
                <p>+91 8891115420</p>
              </div>

              <div>
                <strong>Address</strong>
                <p>
                  Finvesto, BK Circle, 8th Phase, JP Nagar, Bengaluru, Karnataka
                  560078
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6 right-section">
            <h5>Contact form</h5>

            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className={errors.clientFName ? "text-danger" : ""}>
                    First name*
                  </label>
                  <input
                    name="clientFName"
                    type="text"
                    value={form.clientFName}
                    className={`form-control ${
                      errors.clientFName ? "is-invalid" : ""
                    }`}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className={errors.clientLName ? "text-danger" : ""}>
                    Last name*
                  </label>
                  <input
                    name="clientLName"
                    type="text"
                    value={form.clientLName}
                    className={`form-control ${
                      errors.clientLName ? "is-invalid" : ""
                    }`}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className={errors.clientEmail ? "text-danger" : ""}>
                  Email*
                </label>
                <input
                  name="clientEmail"
                  type="email"
                  value={form.clientEmail}
                  className={`form-control ${
                    errors.clientEmail ? "is-invalid" : ""
                  }`}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className={errors.clientPhone ? "text-danger" : ""}>
                  Phone number*
                </label>
                <input
                  name="clientPhone"
                  type="text"
                  value={form.clientPhone}
                  className={`form-control ${
                    errors.clientPhone ? "is-invalid" : ""
                  }`}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className={errors.clientDesc ? "text-danger" : ""}>
                  Message*
                </label>
                <textarea
                  name="clientDesc"
                  value={form.clientDesc}
                  className={`form-control ${
                    errors.clientDesc ? "is-invalid" : ""
                  }`}
                  rows={4}
                  onChange={handleChange}
                />
              </div>

              <p className="captcha-text">
                This site is protected by reCAPTCHA and the Google Privacy
                Policy and Terms of Service apply.
              </p>

              <button type="submit" className="btn btn-dark w-100">
                Request a callback
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
