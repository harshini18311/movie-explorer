import React from 'react';
import { AlertCircle, LoaderCircle } from 'lucide-react';

export function LoadingMessage({ text = 'Finding great movies...' }) {
  return <div className="status-message"><LoaderCircle className="spin" size={30} /><p>{text}</p></div>;
}

export function ErrorMessage({ message, onRetry }) {
  return <div className="error-message"><AlertCircle size={25} /><p>{message}</p>{onRetry && <button className="outline-button" onClick={onRetry}>Try again</button>}</div>;
}