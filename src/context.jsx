import React, {useContext, useState} from "react";
import getMovie from "./services/getMovie.js";

//Creates Context object-global box where shared data live
const AppContext = React.createContext();

//Creates Provider component-all childs in <AppProvider>
const AppProvider = ({children}) =>{
    //query-currentSearchTxt, setQuery=when changes> component re-renders
    const [query, setQuery] = useState("matrix");
    //calls getMovie by title(&s=${query}) > loading,error,data is renamed to movies
    const {isLoading, error, data: movies} = getMovie(`&s=${query}`)
    return(
        <AppContext value={{isLoading, error,movies,query, setQuery}}>
            {children}
        </AppContext>
    )
}
//CREATES HOOK - SO DONT HAVE TO IMPORT useContext EVERWHRE
//returns: movies,isLoading,error,query,setQuery
export const useGlobalContext = ()=>{
    return useContext(AppContext)
}

export {AppContext, AppProvider};

//useState let store state-data that can change
//useContext let read data from Context anywhre in the app
//getMovie-fetching movies from the API, returning {isLoading,error,data}
//<AppContxt>{children}</AppContxt> > all child components gain access to context data

//Context = global storage . Provider = puts data into storage . useContext = reads data from storage