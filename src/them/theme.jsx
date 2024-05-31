import { useContext, createContext } from "react";
export const Themecontext = createContext({

})

export const Themeprovider = Themecontext.Provider;

export default function useTheme() {
    return useContext(Themecontext)
}