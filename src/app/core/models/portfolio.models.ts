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

/** One project delivered inside a company role */
export interface ExperienceProject {
    name: string;
    /** When this project ran within the company role */
    period?: string;
    stack?: string;
    points: string[];
}

/** One company, with the projects worked on there */
export interface Experience {
    company: string;
    role: string;
    period: string;
    projects?: ExperienceProject[];
    /** Highlights for a role with no named projects */
    points?: string[];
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
    /** Public verification URL, opened in a new tab */
    link?: string;
    /** Badge or certificate image, shown on hover and in the viewer */
    image?: string;
}

export interface Award {
    title: string;
    /** Award photo or screenshot, shown on hover and in the viewer */
    image?: string;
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
    awards: Award[];
    links: NavLink[];
}

