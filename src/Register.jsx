
import { useState } from 'react';
import axios from 'axios';

function Register({ onRegister }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  const [picture, setPicture] = useState(null);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append('name', form.name);
    formData.append('email', form.email);
    formData.append('phone', form.phone);
    formData.append('password', form.password);

    if (picture) {
      formData.append('profilePicture', picture);
    }

    try {
      const response = await axios.post(
        'http://localhost:5000/register',
        formData
      );

      setMessage(response.data.message);

      onRegister();

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Registration Failed'
      );
    }
  };

  return (
    <div className="card">
      <h2>Registration Form</h2>

      <form onSubmit={handleRegister}>
        <label>Full Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Phone Number</label>
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <label>Profile Picture</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPicture(e.target.files[0])}
        />

        <button type="submit">
          Register
        </button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default Register;
