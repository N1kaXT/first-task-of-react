"use client"

import { useState, useEffect } from "react";

import React from 'react'

export default function useLocalStorage<T>(key: string, initialValue: T) {
    const [value, setValue] = useState<T>(initialValue);
    const [loaded, setLoaded] = useState(false);

useEffect(() => {
    try {
    const saved =localStorage.getItem(key);
    if (saved !== null) setValue(JSON.parse(saved) as T) 
    } catch (error) {
}
setLoaded(true);

}, [key]);


useEffect(() => {
    if(loaded) localStorage.setItem(key, JSON.stringify(value));
}, [key, value, loaded]);

  return [value, setValue] as const;
}
