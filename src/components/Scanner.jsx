import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const steps = [
    "CONNECTING TO SERVERS...",
    "BYPASSING API LIMITS...",
    "ANALYZING ENGAGEMENT METRICS...",
    "DETECTING SHADOWBAN SIGNATURES...",
    "CALCULATING RISK SCORE...",
    "FINALIZING REPORT..."
];

const Scanner = ({ onComplete }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [log, setLog] = useState([]);

    useEffect(() => {
        if (currentStep < steps.length) {
            const timeout = setTimeout(() => {
                setLog(prev => [...prev, steps[currentStep]]);
                setCurrentStep(prev => prev + 1);
            }, Math.random() * 1000 + 800); // Random delay between 0.8s and 1.8s
            return () => clearTimeout(timeout);
        } else {
            setTimeout(onComplete, 1000);
        }
    }, [currentStep, onComplete]);

    return (
        <div className="scanner-container" style={{ width: '100%', maxWidth: '500px', textAlign: 'center' }}>
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                style={{
                    width: '100px',
                    height: '100px',
                    border: '5px solid rgba(0, 255, 65, 0.2)',
                    borderTop: '5px solid #00ff41',
                    borderRadius: '50%',
                    margin: '0 auto 2rem auto'
                }}
            />

            <div style={{
                background: 'rgba(0, 20, 0, 0.8)',
                border: '1px solid #00ff41',
                padding: '1rem',
                height: '200px',
                overflowY: 'auto',
                fontFamily: 'monospace',
                textAlign: 'left',
                boxShadow: 'inset 0 0 20px rgba(0, 255, 65, 0.1)'
            }}>
                {log.map((line, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        style={{ color: '#00ff41', marginBottom: '0.5rem' }}
                    >
                        {line}
                    </motion.div>
                ))}
                {currentStep < steps.length && (
                    <motion.div
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                        style={{ color: '#00ff41' }}
                    >
                        _
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Scanner;
