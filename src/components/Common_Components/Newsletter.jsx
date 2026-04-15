import React, { useState } from 'react';
import './Newsletter.css';
import { supabase } from '../../utils/helper';

const Newsletter = () => {

    const [email, setEmail] = useState('');
    const [toast, setToast] = useState({ visible: false, message: '', type: '' });
    const [isVibrating, setIsVibrating] = useState(false);

    const showToast = (message, type = 'error') => {
        setToast({ visible: true, message, type });
        
        // Trigger both visual and hardware mobile vibration on error
        if (type === 'error') {
            // Visual Shake / Vibrate
            setIsVibrating(true);
            setTimeout(() => setIsVibrating(false), 500);

            // Hardware Vibrate (Supported mainly on Android)
            if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
                try {
                    window.navigator.vibrate([200, 100, 200]);
                } catch (error) {
                    console.log('Vibration failed', error);
                }
            }
        }

        setTimeout(() => {
            setToast({ visible: false, message: '', type: '' });
        }, 3000);
    };

    const handleSubmit = async () => {

        if (!email) {
            showToast("Please fill in all the fields.", "error");
            return;
        }

        if (!email.includes('@') || !email.includes('.com') ) {
            showToast("Invalid email", "error");
            return;
        }

        // SUPABASE INSERT
        const { data, error } = await supabase
            .from('newsletter_emails')
            .insert([{ email }]);

        if (error) {
            if (error.message.includes("duplicate") || error.code === "23505") {
                showToast("Email already subscribed!", "error");
            } else {
                showToast(error.message, "error");
            }
        } else {
            showToast("Subscribed successfully!", "success");
            setEmail('');
        }
    };

    return (
        <div className='newsletter-section'>
            <div className={`newsletter-toast ${toast.type} ${toast.visible ? 'show' : ''}`}>
                {toast.message}
            </div>
            <h2 className='newsletter-title'>Sign up for our NewsLetter</h2>
            <p className='newsletter-subtitle'>Be the first to know about releases and industry news and insights.</p>
            <div className='newsletter-input'>
                <input 
                    className={isVibrating ? 'error-vibrate' : ''}
                    type='email' 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    placeholder='Enter your email' 
                    required 
                />
                <button onClick={handleSubmit}>SUBSCRIBE</button>
            </div>
        </div>
    );
};

export default Newsletter;
