import React, { useRef, useState } from "react";
export default function App() {
  const emailRef = useRef(null);
  const ageContainerRef = useRef(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    age: "",
    tech: ""
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((s) => ({ ...s, [name]: value }));
    setErrors((err) => ({ ...err, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formState.name.trim()) newErrors.name = "Name is required.";
    const emailEl = emailRef.current;
    if (!emailEl) {
      newErrors.email = "Email input missing.";
    } else {
      const validity = emailEl.validity; 
      if (validity.valueMissing) newErrors.email = "Email is required.";
      else if (validity.typeMismatch) newErrors.email = "Enter a valid email.";
      else if (!validity.valid) newErrors.email = "Invalid email.";
    }

    if (!formState.age) newErrors.age = "Please select your age group.";
    if (!formState.tech) newErrors.tech = "Please pick a favorite technology.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const checkedRadio = ageContainerRef.current.querySelector(
      'input[name="age"]:checked'
    );
    if (checkedRadio) {
      const computed = window.getComputedStyle(checkedRadio);
    
      console.log("Computed style of selected age radio:", {
        display: computed.display,
        appearance: computed.appearance,
      });
    }

    const submission = { ...formState };
    console.log("Form submitted:", submission);

    setFormState({ name: "", email: "", age: "", tech: "" });
    setErrors({});
  };

  return (
    <div>
      <h2>Survey Form</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label>
            Name 
            <input
              name="name"
              type="text"
              value={formState.name}
              onChange={handleChange}
              required
            />
          </label>
          {errors.name && <div style={{ color: "red" }}>{errors.name}</div>}
        </div>

        <div>
          <label>
            Email
            <input
              name="email"
              type="email"
              ref={emailRef}
              value={formState.email}
              onChange={handleChange}
              required
            />
          </label>
          {errors.email && <div style={{ color: "red" }}>{errors.email}</div>}
        </div>

        <fieldset ref={ageContainerRef}>
          <legend>Age</legend>
          <label>
            <input
              type="radio"
              name="age"
              value="<18"
              checked={formState.age === "<18"}
              onChange={handleChange}
            />
            &lt;18
          </label>
          <label>
            <input
              type="radio"
              name="age"
              value="18-30"
              checked={formState.age === "18-30"}
              onChange={handleChange}
            />
            18-30
          </label>
          <label>
            <input
              type="radio"
              name="age"
              value="30+"
              checked={formState.age === "30+"}
              onChange={handleChange}
            />
            30+
          </label>
          {errors.age && <div style={{ color: "red" }}>{errors.age}</div>}
        </fieldset>

        <div>
          <label>
            Favorite tech (required)
            <select
              name="tech"
              value={formState.tech}
              onChange={handleChange}
              required
            >
              <option value="">-- choose --</option>
              <option value="react">React</option>
              <option value="AI">Vue</option>
              <option value="Nanotech">Angular</option>
              
            </select>
          </label>
          {errors.tech && <div style={{ color: "red" }}>{errors.tech}</div>}
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}