import type { Metadata } from "next";
import { PassportExperience } from "@/features/growth/passport-experience";
import "../growth.css";
export const metadata:Metadata={title:"Growth Passport — InteractUp Universe",description:"Your browser-local development journal: actual actions, saved possibilities, private local reflections and a useful next step. No account or official qualification."};
export default function PassportPage(){return <main id="main-content" tabIndex={-1}><noscript><p className="container">This browser-local journal needs JavaScript to read your stored progress. No personal record is available to the server.</p></noscript><PassportExperience/></main>;}
