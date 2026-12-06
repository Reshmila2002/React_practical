import { useState, type ReactNode } from 'react';
export default function Hi({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(true);
  return visible ? <div className="alert alert-warning alert-dismissible fade show" role="alert">{children}
    <button type="button" className="btn-close" aria-label="Close" onClick={() => {
      window.alert('You clicked the button! Dismissed successfully.'); setVisible(false);
    }} /></div> : <><p>Alert dismissed successfully.</p><button className="btn btn-outline-primary" onClick={() => setVisible(true)}>Show alert again</button></>;
}
