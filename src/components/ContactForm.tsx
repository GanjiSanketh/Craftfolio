// From Uiverse.io by aadium - https://uiverse.io/aadium/tall-bear-23
// MIT License, Copyright (c) aadium (Aadi Umrani)
import { useState, type FormEvent } from 'react';
import { profile } from '../data/portfolio';
import './UiverseContact.css';
export default function ContactForm(){
 const [draft,setDraft]=useState(false);
 function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  const fields=new FormData(e.currentTarget);
  const body=encodeURIComponent(`Name: ${fields.get('name')}\nEmail: ${fields.get('email')}\n\n${fields.get('message')}`);
  window.location.href=`mailto:${profile.email}?subject=${encodeURIComponent('Portfolio project enquiry')}&body=${body}`;
  setDraft(true);
 }
 return <div className="uiverse-contact-wrap relative z-10 mt-12">
  <h3 className="font-display text-3xl text-bone">Discuss a project</h3>
  <form className="uiverse-contact-form" onSubmit={submit} aria-label="Project enquiry" aria-describedby="email-draft-help">
  <input name="name" aria-label="Name" className="uiverse-contact-input" placeholder="Name" autoComplete="name" required maxLength={100}/>
  <input type="email" name="email" aria-label="Email" className="uiverse-contact-input" placeholder="E-Mail I.D." autoComplete="email" required maxLength={254}/>
  <textarea name="message" aria-label="Message" className="uiverse-contact-textarea" placeholder="Enter message" required maxLength={1200}/>
  <button type="submit" className="uiverse-contact-button">Submit</button>
  </form>
  <p id="email-draft-help" className="text-sm text-mist">Submit opens an email draft. Review and send it in your email app.</p>
  {draft&&<p role="status" className="text-sm text-mist">Draft requested, not sent. You can email {profile.email} directly.</p>}
 </div>;
}
