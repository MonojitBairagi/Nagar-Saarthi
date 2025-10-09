import { Children, createContext, useContext, useEffect, useState } from "react";
export const AppContext=createContext()
export const AppContextProvider=({children})=>{
    const [theme,setTheme]=useState('light')
    useEffect(()=>{
        setTheme(localStorage.getItem('app-theme') || 'light')
    },[])
    const changeTheme=(newTheme)=>{
        setTheme(newTheme)
        localStorage.setItem("app-theme",newTheme)
    }
    const value={theme,changeTheme}
    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
}

export const UseAppContext=()=>{
    return useContext(AppContext)
}