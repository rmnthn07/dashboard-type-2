"use client";
import { createContext, useContext } from "react";

/** `ready` flips to true the moment the iris reveal has opened the dashboard. */
export const BootContext = createContext<{ ready: boolean }>({ ready: false });
export const useBoot = () => useContext(BootContext);
