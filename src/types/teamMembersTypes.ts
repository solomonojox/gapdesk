export interface TeamMemberTypes {
    initials: string;
    name: string;
    title: string;
    status: 'online' | 'busy' | 'offline' | 'away';
    email: string;
    phone: string;
    department: string;
    lastActive: string;
    resolved: number;
    skills: {
        primary: string[];
        language: string[];
    };
    rating: number;
    responseTime: string;
}