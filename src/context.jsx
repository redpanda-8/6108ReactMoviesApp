import React, {useContext, useState} from "react";
import getMovie from "./services/getMovie.js";

const AppContext = React.createContext();
const AppProvider = ({children}) =>{
    const [query, setQuery] = useState("matrix");
    const {isLoading, error, data: movies} = getMovie(`&s=${query}`)
    return(
        <AppContext value={{isLoading, error,movies,query, setQuery}}>
            {children}
        </AppContext>
    )
}

export const useGlobalContext = ()=>{
    return useContext(AppContext)
}

export {AppContext, AppProvider};