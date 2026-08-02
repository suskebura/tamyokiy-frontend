// js/eta.js
// Shared ETA functions for all frontend pages

// ETA_API_URL is defined in js/config.js (loaded in the <head>).
// The fallback below keeps this file functional if config.js is
// not loaded on a particular page.
const ETA_API_URL = window.ETA_API_URL || 'https://tamyokiy-backend.onrender.com/api/eta';

/**
 * Get ETA prediction for coordinates
 */
async function getETAPrediction(originLat, originLng, destLat, destLng, weight = 5, serviceType = 'standard') {
    try {
        const token = localStorage.getItem('token');
        if (!token) {
            console.warn('No token found, ETA prediction requires login');
            return null;
        }

        const response = await fetch(`${ETA_API_URL}/predict`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                originLat,
                originLng,
                destLat,
                destLng,
                weight,
                serviceType
            })
        });

        const data = await response.json();
        if (data.success && data.prediction) {
            return data.prediction;
        }
        return null;
    } catch (error) {
        console.error('❌ ETA prediction error:', error);
        return null;
    }
}

/**
 * Get ETA for a specific shipment
 */
async function getShipmentETA(trackingNumber) {
    try {
        const token = localStorage.getItem('token');
        if (!token) {
            console.warn('No token found, ETA prediction requires login');
            return null;
        }

        const response = await fetch(`${ETA_API_URL}/shipment/${trackingNumber}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const data = await response.json();
        if (data.success && data.hasPrediction) {
            return data.prediction;
        }
        return null;
    } catch (error) {
        console.error('❌ Shipment ETA error:', error);
        return null;
    }
}

/**
 * Format ETA display
 */
function formatETADisplay(prediction) {
    if (!prediction) return null;
    
    const confidenceColor = prediction.confidence >= 80 ? '#4caf50' :
                           prediction.confidence >= 60 ? '#ff9800' : '#ff6b6b';
    
    const riskLevels = {
        'low': '🟢 Low',
        'medium': '🟡 Medium',
        'high': '🟠 High',
        'critical': '🔴 Critical'
    };
    
    return {
        formatted: prediction.formatted || `${prediction.minutes}m`,
        confidence: `${prediction.confidence}%`,
        confidenceColor,
        distance: `${prediction.distance} km`,
        riskLevel: riskLevels[prediction.delayRisk?.level] || '🟢 Low',
        riskColor: prediction.delayRisk?.level === 'critical' ? '#ff0000' :
                  prediction.delayRisk?.level === 'high' ? '#ff6b6b' :
                  prediction.delayRisk?.level === 'medium' ? '#ff9800' : '#4caf50',
        factors: prediction.factors || {},
        eta: prediction.eta ? new Date(prediction.eta).toLocaleString() : 'N/A'
    };
}
