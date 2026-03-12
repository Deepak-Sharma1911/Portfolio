export interface PersonalInfo {
    name: string;
    role: string;
    email: string;
    phone: string;
    linkedin: string;
    copyrightYear: number;
    quote: string;
}

export interface Slide {
    id: string;
    subtitle: string;
    title?: string;
    title1?: string;
    title2?: string;
}

export interface Experience {
    company: string;
    role: string;
    period: string;
    project: string;
    stack: string;
    points: string[];
}

export interface Skills {
    Languages: string[];
    Frameworks: string[];
    "Cloud & DevOps": string[];
    Databases: string[];
    Tools: string[];
}

export interface Project {
    id: number;
    image:string;
    title: string;
    category: string;
    description: string;
    content?: string[];
}

export interface Education {
    degree: string;
    institution: string;
    period: string;
    location: string;
}

export interface Certification {
    title: string;
    issuer: string;
    date: string;
    color: string;
    border: string;
    text: string;
    bg: string;
}

export interface NavLink {
    name: string;
    href: string;
}

export interface PortfolioData {
    personal: PersonalInfo;
    scrollySlides: Slide[];
    experience: Experience[];
    skills: Skills;
    projects: Project[];
    education: Education[];
    certifications: Certification[];
    awards: string[];
    links: NavLink[];
}

