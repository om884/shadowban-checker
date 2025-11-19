import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ResultCard = ({ score, username, onUnlock }) => {
    const [isProcessing, setIsProcessing] = useState(false);
    const isHighRisk = score > 50;
    const color = isHighRisk ? '#ff0033' : '#00ff41';
    const status = isHighRisk ? 'CRITICAL RISK DETECTED' : 'ACCOUNT SECURE';

    const handleUnlock = () => {
        setIsProcessing(true);
        // Simulate payment processing delay
        setTimeout(() => {
            setIsProcessing(false);
            onUnlock();
        }, 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
                border: `2px solid ${color}`,
                background: 'rgba(0, 0, 0, 0.9)',
                padding: '2rem',
                maxWidth: '500px',
                width: '90%',
                textAlign: 'center',
                boxShadow: `0 0 30px ${color}40`,
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '5px',
                background: color,
                boxShadow: `0 0 10px ${color}`
            }} />

            <h2 style={{ color: color, fontSize: '2rem', margin: '0 0 1rem 0', letterSpacing: '2px' }}>
                {status}
            </h2>

            <div style={{ fontSize: '1.2rem', marginBottom: '2rem', color: '#aaa' }}>
                Target: <span style={{ color: '#fff' }}>@{username}</span>
            </div>

            <div style={{
                fontSize: '5rem',
                fontWeight: 'bold',
                color: color,
                textShadow: `0 0 20px ${color}`
            }}>
                {score}%
            </div>
            <div style={{ color: color, marginBottom: '2rem' }}>SHADOWBAN PROBABILITY</div>

            {isHighRisk && (
                <div style={{
                    border: '1px dashed #ff0033',
                    padding: '1.5rem',
                    background: 'rgba(255, 0, 51, 0.1)'
                }}>
                    <h3 style={{ color: '#ff0033', marginTop: 0 }}>⚠️ ACTION REQUIRED</h3>
                    <p style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>
                        Your engagement metrics show severe algorithmic suppression.
                        Without intervention, your account may be permanently flagged.
                    </p>
                    <button
                        className="cyber-button"
                        onClick={handleUnlock}
                        disabled={isProcessing}
                        style={{ width: '100%', marginTop: '1rem', background: '#ff0033', color: '#fff' }}
                    >
                        {isProcessing ? 'PROCESSING PAYMENT...' : 'UNLOCK FIX GUIDE ($4.99)'}
                    </button>
                    <div style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: '#666' }}>
                        Trusted by 10,000+ Creators
                    </div>
                </div>
            )}

            {!isHighRisk && (
                <div>
                    <p>Your account appears healthy. Keep posting consistent content.</p>
                    <button className="cyber-button" onClick={() => window.location.reload()}>
                        SCAN ANOTHER
                    </button>
                </div>
            )}
        </motion.div>
    );
};

export default ResultCard;
