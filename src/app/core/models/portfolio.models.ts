export interface PersonalInfo {
    name: string;
    role: string;
    email: string;
    phone: string;
    linkedin: string;
    /** Profile URL; the header icon is hidden while this is empty */
    github?: string;
    /** One line under the role in the hero */
    tagline?: string;
    /** Where you are based, e.g. "Noida, India"; shown in Contact when set */
    location?: string;
    /** Further profile URLs for Contact; each icon shows only when its URL is set */
    youtube?: string;
    x?: string;
    stackoverflow?: string;
    /**
     * A form service URL that accepts a JSON POST of name, email, subject and
     * message (e.g. a Formspree form endpoint). Without one, the contact form
     * opens the visitor's email app with the message filled in.
     */
    contactFormEndpoint?: string;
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
    /** Id of the matching case study in `projects`; its name then links to /project/:id */
    projectId?: number;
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

/** One card in the Technical Skills section */
export interface SkillGroup {
    title: string;
    description: string;
    /** One of: code, monitor, cloud, database, layers, infinity */
    icon: string;
    items: string[];
}

export interface Project {
    id: number;
    image:string;
    title: string;
    category: string;
    description: string;
    content?: string[];
    /** Short label on the card's picture, e.g. "Enterprise" */
    badge?: string;
    /** Which drawn scene heads the card: market, power, data, thermal, factory or document */
    visual?: string;
    /** Technologies shown as badges on the card */
    tags?: string[];
    /** Filter groups the project belongs to, e.g. ".NET", "Azure", "Data" */
    areas?: string[];
    /** Public repository; the Source code button shows only when this is set */
    repo?: string;

    // Case study page (/project/:id). Overview, Responsibilities, Key Contributions
    // and the Business Impact summary come from `content`; every field below is
    // optional and its section is hidden when left out.

    /** Part of the title shown in gold, e.g. "Query Engine"; also the breadcrumb label */
    titleAccent?: string;
    /** Badges under the hero description, e.g. ["Enterprise", "Backend"] */
    labels?: string[];
    /** The business or technical challenge, one short paragraph */
    problem?: string;
    /** How the system addresses it, one short paragraph */
    solution?: string;
    architecture?: ProjectArchitecture;
    /** Technologies used, shown as tiles; falls back to `tags` */
    stack?: string[];
    /** Outcome cards; only documented outcomes, no invented figures */
    impact?: ImpactItem[];
}

/** Icon names understood by the case study page */
export type CaseIcon =
    | 'laptop' | 'monitor' | 'globe' | 'camera' | 'engine' | 'server' | 'database' | 'storage'
    | 'queue' | 'cloud' | 'zap' | 'pipeline' | 'shield' | 'upload' | 'filter' | 'layers'
    | 'chart' | 'trending' | 'search' | 'users' | 'link' | 'check' | 'refresh' | 'clock';

/** One box in an architecture diagram */
export interface ArchNode {
    title: string;
    /** Second line, e.g. ".NET 7 · OData" */
    detail?: string;
    icon?: CaseIcon;
    /** The system this project is; drawn with a gold border, and integrations hang off it */
    primary?: boolean;
}

/** Request flow left to right, plus services the primary node talks to */
export interface ProjectArchitecture {
    flow: ArchNode[];
    /** Heading over the integrations group, e.g. "AWS Services" */
    integrationsLabel?: string;
    integrations?: ArchNode[];
}

export interface ImpactItem {
    title: string;
    text: string;
    icon?: CaseIcon;
}

export interface Education {
    degree: string;
    institution: string;
    period: string;
    location: string;
    /** Stream or branch, e.g. "Computer Science & Engineering"; shown under the degree when set */
    specialization?: string;
    /** e.g. "CGPA: 7.8 / 10" or "Percentage: 82.4%"; shown as a badge when set */
    score?: string;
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
    /** Short name shown as the card heading, taken from the title */
    name?: string;
    /** The original award text, shown in full as the description */
    title: string;
    /** Who gave the award, shown with its monogram */
    organization?: string;
    /** e.g. "Dec 2025"; its year labels the timeline. Left out when not known */
    date?: string;
    /** One of: trophy, award, star, users */
    icon?: string;
    /** Award photo or screenshot, shown on hover and in the viewer */
    image?: string;
}

export interface NavLink {
    name: string;
    href: string;
}

/** A headline figure in the hero, e.g. 6.5+ Years experience */
export interface Stat {
    value: string;
    label: string;
    /** One of: layers, code, award, users */
    icon: string;
}

export interface PortfolioData {
    personal: PersonalInfo;
    scrollySlides: Slide[];
    experience: Experience[];
    skills: SkillGroup[];
    projects: Project[];
    education: Education[];
    certifications: Certification[];
    awards: Award[];
    links: NavLink[];
    stats?: Stat[];
    /** Items in the hero's Currently building card */
    currentlyBuilding?: string[];
}

