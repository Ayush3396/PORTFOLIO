import { useState } from 'react';
import { MdArrowOutward } from "react-icons/md";
import './styles/ContactForm.css';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('All fields are required.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    const mailtoLink = `mailto:realpratapian3396ayush@gmail.com?subject=Message from Portfolio&body=Name: ${encodeURIComponent(formData.name)}%0AEmail: ${encodeURIComponent(formData.email)}%0AMessage: ${encodeURIComponent(formData.message)}`;
    window.location.href = mailtoLink;
    
    // Clear form after submitting
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <form className="cf-container" onSubmit={handleSubmit}>
      <h4 className="cf-title">Send a Message</h4>
      
      <div className="cf-group">
        <input 
          type="text" 
          name="name" 
          placeholder="Your Name" 
          className="cf-input" 
          value={formData.name}
          onChange={handleChange}
        />
      </div>
      
      <div className="cf-group">
        <input 
          type="email" 
          name="email" 
          placeholder="Your Email" 
          className="cf-input" 
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      
      <div className="cf-group">
        <textarea 
          name="message" 
          placeholder="Your Message" 
          className="cf-input cf-textarea" 
          value={formData.message}
          onChange={handleChange}
          rows={5}
        ></textarea>
      </div>

      {error && <p className="cf-error">{error}</p>}
      
      <button type="submit" className="cf-submit" data-cursor="disable">
        Send Message <MdArrowOutward />
      </button>
    </form>
  );
};

export default ContactForm;
