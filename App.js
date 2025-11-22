import React, { useState } from 'react';
import './App.css';
function RegistrationPage({ onSwitch }) {
const Register = () => {
alert('Registration Successful!');
onSwitch('login');
};
return (
<div className="form-container">
<h2>Registration</h2>
<form onSubmit={Register}>
<input type="text" placeholder="First Name" required /><br/>
<input type="text" placeholder="Last Name" required /><br />
<input type="email" placeholder="Email" required /><br />
<input type="password" placeholder="Password" required /><br />
<button type="submit">Register</button><br />
</form>
</div>
);
}
function LoginPage({ onSwitch }) {
const Login = () => {
alert('Login Successful!');
onSwitch('feedback');
};
return (
<div className="form-container">
<h2>Login</h2>
<form onSubmit={Login}>
<input type="email" placeholder="Email" required/><br/>
<input type="password" placeholder="Password" required /><br />
<button type="submit">Login</button><br />
</form>
</div>
);
}
function FeedbackForm({ onSwitch }) {
const Feedback = () =>{
alert('Feedback submitted. Thank you!');
onSwitch('thankYou');
};
return (
<div className="form-container">
<h2>Feedback Form</h2>
<form onSubmit={Feedback}>
<input type="text" placeholder="Your Name" required /><br />
<input type="email" placeholder="Your Email" required /><br />
<textarea placeholder="Your Feedback" required></textarea><br />
<button type="submit">Submit</button><br />
</form>
</div>
);
}
function ThankYouPage({ onSwitch }) {
return (
<div className="form-container">
<h2>Thank You!</h2>
<p>Your feedback has been received.</p>
</div>
);
}
function App() {
const [page, setPage] = useState('register');
return (
<div className="App">
{page === 'register' && <RegistrationPage onSwitch={setPage} />}
{page === 'login' && <LoginPage onSwitch={setPage} />}
{page === 'feedback' && <FeedbackForm onSwitch={setPage} />}
{page === 'thankYou' && <ThankYouPage onSwitch={setPage} />}
</div>
);
}
export default App;
