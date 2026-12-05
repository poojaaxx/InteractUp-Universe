import type { Metadata } from "next";
import { PassportExperience } from "@/features/growth/passport-experience";
import "../growth.css";
export const metadata:Metadata={alternates:{canonical:"/passport"},title:"Growth Passport — InteractUp Universe",description:"Your growth journal: saved possibilities, practice, reflections and a useful next step. Keep it on this device or in your account. No official qualification."};
export default function PassportPage(){return <main id="main-content" tabIndex={-1}><noscript><p className="container">This browser-local journal needs JavaScript to read your stored progress. No personal record is available to the server.</p></noscript><PassportExperience/></main>;}
