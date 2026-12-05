import { ImageResponse } from "next/og";
export const alt = "InteractUp Universe — an independent competition redesign";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ display:"flex",width:"100%",height:"100%",background:"#0b0d10",color:"#f4f2eb",padding:64,flexDirection:"column",justifyContent:"space-between" }}>
    <div style={{display:"flex",fontSize:26}}>INTERACTUP UNIVERSE</div>
    <div style={{display:"flex",flexDirection:"column",fontSize:88,letterSpacing:-5,lineHeight:1.05}}><span>Your potential.</span><span style={{color:"#c6ff19"}}>Beyond limits.</span></div>
    <svg width="380" height="250" viewBox="0 0 380 250" style={{position:"absolute",right:50,top:140}}><path d="M0 180C130 180 40 10 180 80S250 240 380 30" stroke="#7957ff" strokeWidth="36" fill="none"/><path d="M0 230C110 120 180 240 220 120S330 0 380 100" stroke="#c6ff19" strokeWidth="25" fill="none"/></svg>
    <div style={{display:"flex",fontSize:20,color:"#bcc4ce"}}>Independent competition redesign by Poojaa · Not the official InteractUp site</div>
  </div>,size);
}
