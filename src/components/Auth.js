import React, { useState } from 'react';
import { Form, FormGroup, Label, Input, Button, Alert, InputGroup, InputGroupText } from 'reactstrap';
import { FaEye, FaEyeSlash } from 'react-icons/fa'; // Import eye icons
import { isValidPhoneNumber } from 'libphonenumber-js'; // Import phone number validation
import 'bootstrap/dist/css/bootstrap.min.css';

const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false); // Toggle between Sign Up and Sign In
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    countryCode: 'US', // Default country code
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false); // Toggle password visibility
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); // Toggle confirm password visibility

  // Validate Email (no capital letters)
  const validateEmail = (email) => {
    const regex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
    return regex.test(email);
  };

  // Validate Password (8-16 chars, at least 1 letter, and 2 numbers)
  const validatePassword = (password) => {
    const regex = /^(?=.*[A-Za-z])(?=.*\d{2,}).{8,16}$/;
    return regex.test(password);
  };

  // Validate Mobile Number (country-specific)
  const validateMobileNumber = (phoneNumber, countryCode) => {
    return isValidPhoneNumber(phoneNumber, countryCode);
  };

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    // Validate Email
    if (!validateEmail(formData.email)) {
      newErrors.email = 'Email must be lowercase and valid.';
    }

    // Validate Mobile Number (only for Sign Up)
    if (isSignUp && !validateMobileNumber(formData.phone, formData.countryCode)) {
      newErrors.phone = 'Invalid phone number for the selected country.';
    }

    // Validate Password (only for Sign Up)
    if (isSignUp && !validatePassword(formData.password)) {
      newErrors.password =
        'Password must be 8-16 characters long, contain at least 1 letter, and at least 2 numbers.';
    }

    // Validate Confirm Password (only for Sign Up)
    if (isSignUp && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    // Set Errors
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      // Submit Form (e.g., send data to backend)[ { For Backend  to send the data } ]
      console.log('Form Submitted:', formData);
      setErrors({});
      alert(isSignUp ? 'Sign Up Successful!' : 'Sign In Successful!');
    }
  };

  return (

    <div className="container-fluid bg-body-tertiary md-5 p-5 w-50 border border-2 rounded-2">
      <h2>{isSignUp ? 'Sign Up' : 'Sign In'}</h2>
      <Form onSubmit={handleSubmit}>
        {/* Name Field (only for Sign Up) */}
        {isSignUp && (
          <FormGroup>
            <Label for="name">Name</Label>
            <Input
              type="text"
              name="name"
              id="name"
              className="border border-2 rounded-2"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </FormGroup>
        )}

        {/* Email Field */}
        <FormGroup>
          <Label for="email">Email</Label>
          <Input
            type="email"
            name="email"
            id="email"
            className="border border-2 rounded-2"
            value={formData.email}
            onChange={handleChange}
            required
          />
          {errors.email && <Alert color="danger">{errors.email}</Alert>}
        </FormGroup>

        {/* Phone Number Field (only for Sign Up) */}
        {isSignUp && (
          <FormGroup>
            <Label for="phone">Phone Number</Label>
            <Input
              type="tel"
              name="phone"
              id="phone"
              className="border border-2 rounded-2"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            {errors.phone && <Alert color="danger">{errors.phone}</Alert>}
          </FormGroup>
        )}

        {/* Password Field */}
        <FormGroup>
          <Label for="password">Password</Label>
          <InputGroup>
            <Input
              type={showPassword ? 'text' : 'password'} // Toggle password visibility
              name="password"
              id="password"
              className="border border-2 rounded-1"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <InputGroupText
              style={{ cursor: 'pointer' }}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />} {/* Toggle eye icon */}
            </InputGroupText>
          </InputGroup>
          {errors.password && <Alert color="danger">{errors.password}</Alert>}
        </FormGroup>

        {/* Confirm Password Field (only for Sign Up) */}
        {isSignUp && (
          <FormGroup>
            <Label for="confirmPassword">Confirm Password</Label>
            <InputGroup>
              <Input
                type={showConfirmPassword ? 'text' : 'password'} // Toggle confirm password visibility
                name="confirmPassword"
                id="confirmPassword"
                className="border border-2 rounded-1"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
              <InputGroupText
                style={{ cursor: 'pointer', }}
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />} {/* Toggle eye icon */}
              </InputGroupText>
            </InputGroup>
            {errors.confirmPassword && (
              <Alert color="danger">{errors.confirmPassword}</Alert>
            )}
          </FormGroup>
        )}

        {/* Submit Button */}
        <Button type="submit" color="primary">
          {isSignUp ? 'Sign Up' : 'Sign In'}
        </Button>
      </Form>

      {/* Toggle Between Sign In and Sign Up */}
      <div className="mt-3">
        <p>
          {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
          <Button
            color="link"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setFormData({
                name: '',
                email: '',
                phone: '',
                password: '',
                confirmPassword: '',
                countryCode: 'US', // Reset country code
              });
              setErrors({});
            }}
          >
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </Button>
        </p>
      </div>
    </div>
  );
};

export default Auth;