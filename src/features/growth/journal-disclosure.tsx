"use client";
import { useEffect, useRef, type ReactNode } from "react";
export function JournalDisclosure({id,title,note,children,initiallyOpen=false}:{id:string;title:string;note:string;children:ReactNode;initiallyOpen?:boolean}){
  const root=useRef<HTMLDetailsElement>(null);
  useEffect(()=>{
    function reveal(){if(location.hash===`#${id}`&&root.current)root.current.open=true;}
    function openLinkedSection(event:MouseEvent){
      const link=event.target instanceof Element?event.target.closest("a"):null;
      if(!link)return;
      const url=new URL(link.href);
      if(url.origin===location.origin&&url.pathname===location.pathname&&url.hash===`#${id}`&&root.current)root.current.open=true;
    }
    reveal();window.addEventListener("hashchange",reveal);window.addEventListener("popstate",reveal);
    document.addEventListener("click",openLinkedSection,true);
    return()=>{window.removeEventListener("hashchange",reveal);window.removeEventListener("popstate",reveal);document.removeEventListener("click",openLinkedSection,true);};
  },[id]);
  return <details ref={root} id={id} className="journal-disclosure" open={initiallyOpen||undefined} tabIndex={-1}><summary><span>{title}</span><small>{note}</small></summary>{children}</details>;
}
