import React from 'react';
import { motion } from 'framer-motion';

const FixGuide = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
                background: 'rgba(0, 20, 0, 0.9)',
                border: '1px solid #00ff41',
                padding: '2rem',
                maxWidth: '600px',
                width: '90%',
                color: '#e0e0e0',
                boxShadow: '0 0 30px rgba(0, 255, 65, 0.1)',
                marginTop: '2rem'
            }}
        >
            <h2 style={{ color: '#00ff41', marginTop: 0, borderBottom: '1px solid #00ff41', paddingBottom: '1rem' }}>
                ALGORITHM RECOVERY PROTOCOL
            </h2>

            <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ color: '#fff' }}>STEP 1: THE 48-HOUR RESET</h3>
                <p>Stop all activity for exactly 48 hours. Do not like, comment, or post. This clears the "spam" flag from your session ID.</p>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ color: '#fff' }}>STEP 2: ENGAGEMENT WARM-UP</h3>
                <p>Before your next post, spend 15 minutes replying to comments on other people's posts in your niche. Do not use generic emojis.</p>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ color: '#fff' }}>STEP 3: HASHTAG SANITIZATION</h3>
                <p>Remove all hashtags from your last 5 posts. The algorithm penalizes "stuffed" metadata.</p>
            </div>

            <div style={{
                background: 'rgba(0, 255, 65, 0.1)',
                padding: '1rem',
                borderLeft: '3px solid #00ff41',
                fontSize: '0.9rem'
            }}>
                <strong>PRO TIP:</strong> Post a "Carousel" (multiple images) as your first post back. These have 2x higher retention, signaling quality to the AI.
            </div>
        </motion.div>
    );
};

export default FixGuide;
