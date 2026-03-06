import React from 'react';

const Badge = ({ status }) => {
    const styles = {
        'Pending': 'gov-badge-pending',
        'In Progress': 'gov-badge-progress',
        'Resolved': 'gov-badge-resolved',
        'Acknowledged': 'gov-badge-acknowledged',
        'High': 'bg-red-100 text-red-700',
        'Medium': 'bg-gov-gold-100 text-gov-gold-800',
        'Low': 'bg-green-100 text-green-700',
    };

    return (
        <span className={`gov-badge ${styles[status] || 'bg-gray-100 text-gray-700'}`}>
            {status}
        </span>
    );
};

export default Badge;
