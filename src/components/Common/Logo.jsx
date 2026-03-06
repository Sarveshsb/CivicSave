import React from 'react';
import { MapPin } from 'lucide-react';

const Logo = ({ className = "" }) => (
    <div className={`flex items-center gap-2 ${className}`}>
        <div className="bg-gov-blue-900 text-white p-2 rounded-lg shadow-sm">
            <MapPin size={24} />
        </div>
        <div className="flex flex-col leading-none">
            <span className="text-xl font-bold tracking-tight text-gov-blue-900">CIVIC<span className="text-gov-blue-600">PORTAL</span></span>
            <span className="text-[10px] font-semibold text-gov-blue-500 tracking-widest uppercase">National Service</span>
        </div>
    </div>
);

export default Logo;
